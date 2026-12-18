#!/usr/bin/env python3
"""
Generate a Shopify product import CSV from Arch & Thread product data
(supports JSON files or src/data/inventory.js) and validate the output.

Usage:
  # Generate a 3-product test CSV:
  python3 scripts/generate_shopify_csv.py --limit 3 --output products_test.csv

  # Generate the full Shopify import CSV (products.csv):
  python3 scripts/generate_shopify_csv.py
"""

from __future__ import annotations

import argparse
import csv
import html
import json
import os
import re
import subprocess
import sys
from pathlib import Path
from urllib.parse import quote, urlparse

# ============================================================================
# CONFIGURATION CONSTANTS
# ============================================================================
VENDOR = "Arch & Thread"
DEFAULT_STOCK = 10
DEFAULT_WEIGHT_G = 500
DEFAULT_INPUT = "src/data/inventory.js"
DEFAULT_OUTPUT = "products.csv"
CLOUDINARY_MANIFEST = "src/data/cloudinary-assets.json"

# Fallback Cloudinary base URL used only when local relative paths exist and
# CLOUDINARY_CLOUD_NAME is not yet set in .env or cloudinary-assets.json.
FALLBACK_CLOUDINARY_CLOUD_NAME = "YOUR_CLOUD_NAME"

HEADER = [
    "Title",
    "URL handle",
    "Description",
    "Vendor",
    "Type",
    "Tags",
    "Collection",
    "Published on online store",
    "Status",
    "SKU",
    "Price",
    "Compare-at price",
    "Charge tax",
    "Inventory tracker",
    "Inventory quantity",
    "Continue selling when out of stock",
    "Weight value (grams)",
    "Weight unit for display",
    "Requires shipping",
    "Fulfillment service",
    "Product image URL",
    "Image position",
    "Image alt text",
    "SEO title",
    "SEO description",
]


def load_env(env_path: Path) -> dict:
    env = {}
    if not env_path.exists():
        return env
    for line in env_path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        k, v = line.split("=", 1)
        env[k.strip()] = v.strip()
    return env


def load_cloudinary_manifest(manifest_path: Path) -> dict:
    if not manifest_path.exists():
        return {}
    try:
        return json.loads(manifest_path.read_text(encoding="utf-8"))
    except Exception:
        return {}


def _parse_js_products_array(js_text: str) -> list:
    """Pure-Python parser for `export const PRODUCTS = [ ... ];` in inventory.js."""
    match = re.search(r"export\s+const\s+PRODUCTS\s*=\s*(\[[\s\S]*?\n\]);", js_text)
    if not match:
        raise ValueError("Could not find `export const PRODUCTS = [...]` in JS file.")
    arr_src = match.group(1)
    # Strip single-line comments outside strings (only // preceded by whitespace or line start)
    arr_src = re.sub(r'(?m)(^|\s)//[^\n]*', r'\1', arr_src)
    # Quote unquoted JS object keys at line start (never touches strings like f_auto,q_auto:good)
    arr_src = re.sub(r'(?m)^(\s*)([A-Za-z_][A-Za-z0-9_]*)(\s*:)', r'\1"\2"\3', arr_src)
    # Remove trailing commas before } or ]
    arr_src = re.sub(r',(\s*[}\]])', r'\1', arr_src)
    return json.loads(arr_src)


def load_products(input_path: Path) -> list:
    """Load products from a .json file or ES module .js file (e.g. src/data/inventory.js)."""
    raw_text = input_path.read_text(encoding="utf-8")
    if input_path.suffix.lower() == ".json":
        data = json.loads(raw_text)
        if isinstance(data, dict) and "products" in data:
            return data["products"]
        if isinstance(data, list):
            return data
        raise ValueError("JSON input must be a list of products or an object with a 'products' key.")

    # Try pure-Python JS array extraction first (fast & zero subprocess overhead)
    try:
        return _parse_js_products_array(raw_text)
    except Exception:
        pass

    # Fallback: parse ES module JS via Node.js
    try:
        js_url = input_path.resolve().as_uri()
        code = (
            f"import({json.dumps(js_url)}).then(m => {{"
            "console.log(JSON.stringify(m.PRODUCTS || m.default || []));"
            "});"
        )
        proc = subprocess.run(
            ["node", "--input-type=module", "-e", code],
            capture_output=True,
            text=True,
            check=True,
        )
        return json.loads(proc.stdout)
    except Exception as exc:
        raise RuntimeError(
            f"Could not load products from {input_path}. Pass a .json file or ensure Node.js is available. ({exc})"
        )


def slugify(text: str) -> str:
    """Lowercase slug containing only letters, numbers, and dashes."""
    s = text.lower().strip()
    s = re.sub(r"[^a-z0-9]+", "-", s)
    s = re.sub(r"-{2,}", "-", s).strip("-")
    return s or "product"


def make_unique_handle(base_slug: str, used_handles: set) -> str:
    handle = base_slug
    counter = 2
    while handle in used_handles:
        handle = f"{base_slug}-{counter}"
        counter += 1
    used_handles.add(handle)
    return handle


def make_unique_sku(handle: str, used_skus: set) -> str:
    """Generate a unique uppercase short SKU from the handle."""
    parts = [p for p in handle.split("-") if p]
    if len(parts) >= 2:
        code = "-".join(p[:4].upper() for p in parts[:3])
    else:
        code = (parts[0][:8].upper() if parts else "PROD")
    sku = f"AT-{code}"
    counter = 2
    while sku in used_skus:
        sku = f"AT-{code}-{counter}"
        counter += 1
    used_skus.add(sku)
    return sku


def sanitize_tag(tag: str) -> str:
    """Lowercase tag containing only letters, numbers, and hyphens."""
    t = tag.lower().strip()
    t = re.sub(r"[^a-z0-9-]+", "-", t)
    t = re.sub(r"-{2,}", "-", t).strip("-")
    return t


def build_tags(product: dict, category: str) -> str:
    raw_tags = []
    if isinstance(product.get("tags"), list):
        raw_tags.extend(product["tags"])
    elif isinstance(product.get("tags"), str):
        raw_tags.extend(product["tags"].split(","))

    raw_tags.append(category)
    raw_tags.append(VENDOR)
    name = product.get("product_name") or product.get("name") or ""
    for word in re.split(r"\s+", name):
        if len(word) >= 3:
            raw_tags.append(word)

    seen = set()
    clean = []
    for t in raw_tags:
        st = sanitize_tag(str(t))
        if st and st not in seen:
            seen.add(st)
            clean.append(st)
    return ", ".join(clean)


def derive_category(product: dict, image_urls: list) -> str:
    cat = (product.get("category") or product.get("type") or "").strip()
    if cat:
        return cat

    # Derive from Cloudinary URL folder or mockups folder path
    for url in image_urls:
        if not url:
            continue
        parsed = urlparse(url)
        segments = [s for s in parsed.path.split("/") if s]
        # Cloudinary format: /<cloud>/image/upload/<transforms>/<folder>/<file>
        if "upload" in segments:
            idx = segments.index("upload")
            after = [s for s in segments[idx + 1 :] if not re.match(r"^(v\d+|[a-z]_[^/]+)$", s)]
            if len(after) >= 2:
                return after[-2].replace("_", " ").replace("-", " ").title()
        # Local folder format: /Images/Sweatshirt images /file.png
        if len(segments) >= 2:
            folder = segments[-2]
            folder = re.sub(r"\s*images?\s*$", "", folder, flags=re.IGNORECASE).strip()
            if folder:
                return folder.replace("_", " ").replace("-", " ").title()

    return "Uncategorized"


def resolve_image_url(raw_url: str, category: str, cloud_name: str, manifest: dict) -> tuple[str, bool]:
    """
    Ensure every image URL is a direct https:// link.
    Returns (resolved_url, used_placeholder_flag).
    """
    raw_url = (raw_url or "").strip()
    if not raw_url:
        return "", False
    if raw_url.startswith("https://"):
        return raw_url, False
    if raw_url.startswith("http://"):
        return "https://" + raw_url[len("http://") :], False

    # Look up in cloudinary-assets.json manifest by basename
    filename = Path(raw_url).name
    for section_val in manifest.values():
        if isinstance(section_val, dict) and filename in section_val:
            entry = section_val[filename]
            if isinstance(entry, dict) and entry.get("secure_url", "").startswith("https://"):
                return entry["secure_url"], False

    # Build direct Cloudinary HTTPS image URL using folder + slugified public_id
    stem = re.sub(r"[^a-z0-9_-]+", "_", Path(filename).stem.lower()).strip("_")
    ext = Path(filename).suffix.lstrip(".").lower() or "png"
    folder = "Sweatshirts" if "sweat" in category.lower() else category.title()
    cn = cloud_name or FALLBACK_CLOUDINARY_CLOUD_NAME
    used_placeholder = cn == FALLBACK_CLOUDINARY_CLOUD_NAME
    url = f"https://res.cloudinary.com/{quote(cn)}/image/upload/f_auto,q_auto:good/{quote(folder)}/{quote(stem)}.{ext}"
    return url, used_placeholder


def build_plain_description(product: dict) -> str:
    parts = []
    tagline = (product.get("tagline") or "").strip()
    desc = (product.get("description") or "").strip()
    if tagline:
        parts.append(tagline)
    if desc:
        parts.append(desc)
    highlights = product.get("highlights") or []
    if highlights:
        bullet_parts = []
        for h in highlights:
            if isinstance(h, dict):
                label = (h.get("label") or "").strip()
                text = (h.get("text") or "").strip()
                bullet_parts.append(f"{label}: {text}" if label else text)
            elif isinstance(h, str):
                bullet_parts.append(h.strip())
        if bullet_parts:
            parts.append(" | ".join(bullet_parts))
    return " ".join(parts).strip()


def format_numeric_price(value) -> str:
    if value is None or value == "":
        return ""
    cleaned = re.sub(r"[^0-9.]", "", str(value))
    if not cleaned:
        return ""
    num = float(cleaned)
    return str(int(num)) if num.is_integer() else f"{num:.2f}"


def generate_csv(
    products: list,
    output_path: Path,
    cloud_name: str,
    manifest: dict,
    limit: int | None = None,
) -> tuple[int, int, bool]:
    if limit is not None:
        products = products[:limit]

    used_handles = set()
    used_skus = set()
    rows = []
    used_placeholder_url = False

    for product in products:
        title = (product.get("product_name") or product.get("name") or "").strip()
        handle = make_unique_handle(slugify(title), used_handles)
        sku = make_unique_sku(handle, used_skus)

        # Collect image URLs (primary + gallery deduplicated)
        raw_images = []
        primary = product.get("image_url") or product.get("image") or ""
        if primary:
            raw_images.append(primary)
        for img in product.get("gallery") or product.get("images") or []:
            if img and img not in raw_images:
                raw_images.append(img)

        category = derive_category(product, raw_images)

        resolved_images = []
        for raw_img in raw_images:
            url, is_ph = resolve_image_url(raw_img, category, cloud_name, manifest)
            if url:
                resolved_images.append(url)
                if is_ph:
                    used_placeholder_url = True

        plain_desc = build_plain_description(product)
        html_desc = f"<p>{html.escape(plain_desc)}</p>" if plain_desc else "<p></p>"

        price = format_numeric_price(
            product.get("discounted_price")
            if product.get("discounted_price") is not None
            else product.get("price")
        )
        compare_at = format_numeric_price(
            product.get("original_price")
            if product.get("original_price") is not None
            else product.get("compare_at_price")
        )
        if compare_at and price and float(compare_at) <= float(price):
            compare_at = ""

        tags = build_tags(product, category)
        seo_title = title[:70]
        seo_desc = plain_desc[:320]

        first_image = resolved_images[0] if resolved_images else ""
        main_row = [
            title,                      # Title
            handle,                     # URL handle
            html_desc,                  # Description
            VENDOR,                     # Vendor
            category,                   # Type
            tags,                       # Tags
            category,                   # Collection
            "true",                     # Published on online store
            "active",                   # Status
            sku,                        # SKU
            price,                      # Price
            compare_at,                 # Compare-at price
            "true",                     # Charge tax
            "shopify",                  # Inventory tracker
            str(DEFAULT_STOCK),         # Inventory quantity
            "deny",                     # Continue selling when out of stock
            str(DEFAULT_WEIGHT_G),      # Weight value (grams)
            "g",                        # Weight unit for display
            "true",                     # Requires shipping
            "manual",                   # Fulfillment service
            first_image,                # Product image URL
            "1" if first_image else "", # Image position
            title,                      # Image alt text
            seo_title,                  # SEO title
            seo_desc,                   # SEO description
        ]
        rows.append(main_row)

        # Extra rows for additional images: ONLY URL handle, Product image URL, Image position
        for pos, extra_img in enumerate(resolved_images[1:], start=2):
            extra_row = [""] * len(HEADER)
            extra_row[1] = handle
            extra_row[20] = extra_img
            extra_row[21] = str(pos)
            rows.append(extra_row)

    with output_path.open("w", encoding="utf-8", newline="") as f:
        writer = csv.writer(f, quoting=csv.QUOTE_MINIMAL, lineterminator="\n")
        writer.writerow(HEADER)
        writer.writerows(rows)

    return len(products), len(rows), used_placeholder_url


def validate_csv(csv_path: Path) -> list[str]:
    errors = []
    expected_cols = len(HEADER)
    seen_handles = set()
    main_row_count = 0
    extra_image_rows = 0

    with csv_path.open("r", encoding="utf-8", newline="") as f:
        reader = csv.reader(f)
        try:
            header = next(reader)
        except StopIteration:
            return ["CSV file is empty."]

        if header != HEADER:
            errors.append(f"Header mismatch: expected {len(HEADER)} exact columns.")

        for line_num, row in enumerate(reader, start=2):
            if len(row) != expected_cols:
                errors.append(
                    f"Row {line_num}: expected {expected_cols} columns, got {len(row)}."
                )
                continue

            title = row[0].strip()
            handle = row[1].strip()
            price = row[10].strip()
            img_url = row[20].strip()
            img_pos = row[21].strip()

            # Determine if extra image row (only handle, image URL, image position filled)
            is_extra_img_row = (
                not title
                and bool(handle)
                and bool(img_url)
                and bool(img_pos)
                and img_pos != "1"
            )

            if is_extra_img_row:
                extra_image_rows += 1
                if handle not in seen_handles:
                    errors.append(
                        f"Row {line_num}: extra image row references unknown handle '{handle}'."
                    )
                if not img_url.startswith("https://"):
                    errors.append(
                        f"Row {line_num}: image URL must start with https:// (got '{img_url}')."
                    )
                # Ensure no other columns are populated on extra image rows
                for col_idx, val in enumerate(row):
                    if col_idx not in (1, 20, 21) and val != "":
                        errors.append(
                            f"Row {line_num}: extra image row has unexpected data in column '{HEADER[col_idx]}'."
                        )
            else:
                main_row_count += 1
                if not title:
                    errors.append(f"Row {line_num}: empty Title.")
                if not handle:
                    errors.append(f"Row {line_num}: empty URL handle.")
                elif handle in seen_handles:
                    errors.append(f"Row {line_num}: duplicate URL handle '{handle}'.")
                else:
                    seen_handles.add(handle)

                if not re.fullmatch(r"\d+(\.\d+)?", price):
                    errors.append(f"Row {line_num}: non-numeric Price '{price}'.")

                if not img_url.startswith("https://"):
                    errors.append(
                        f"Row {line_num}: image URL must start with https:// (got '{img_url}')."
                    )

    print("\n=== Validation Summary ===")
    print(f"File:               {csv_path}")
    print(f"Columns per row:    {expected_cols}")
    print(f"Main product rows:  {main_row_count}")
    print(f"Extra image rows:   {extra_image_rows}")
    print(f"Total data rows:    {main_row_count + extra_image_rows}")
    print(f"Validation errors:  {len(errors)}")
    for err in errors:
        print(f"  [ERROR] {err}")

    return errors


def main():
    parser = argparse.ArgumentParser(description="Generate Shopify product import CSV.")
    parser.add_argument(
        "--input",
        default=DEFAULT_INPUT,
        help="Path to product data file (.js or .json)",
    )
    parser.add_argument(
        "--output",
        default=DEFAULT_OUTPUT,
        help="Output CSV path (default: products.csv)",
    )
    parser.add_argument(
        "--limit",
        type=int,
        default=None,
        help="Limit number of products (e.g. --limit 3 for test file)",
    )
    args = parser.parse_args()

    root = Path.cwd()
    env = load_env(root / ".env")
    cloud_name = (
        os.environ.get("CLOUDINARY_CLOUD_NAME")
        or env.get("CLOUDINARY_CLOUD_NAME")
        or env.get("VITE_CLOUDINARY_CLOUD_NAME")
        or ""
    )
    manifest = load_cloudinary_manifest(root / CLOUDINARY_MANIFEST)

    products = load_products(Path(args.input))
    output_path = Path(args.output)

    prod_count, row_count, used_placeholder = generate_csv(
        products,
        output_path,
        cloud_name=cloud_name,
        manifest=manifest,
        limit=args.limit,
    )

    print(f"Generated {output_path} ({prod_count} products, {row_count} total rows).")
    if used_placeholder:
        print(
            "[NOTE] CLOUDINARY_CLOUD_NAME is not set in .env yet; placeholder "
            f"https://res.cloudinary.com/{FALLBACK_CLOUDINARY_CLOUD_NAME}/... URLs were used. "
            "Set CLOUDINARY_CLOUD_NAME in .env and run scripts/upload-cloudinary.mjs before importing to Shopify."
        )

    errors = validate_csv(output_path)
    if errors:
        sys.exit(1)


if __name__ == "__main__":
    main()
