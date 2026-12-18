import React, { useMemo, useState } from "react";
import {
  CATEGORIES,
  COMING_SOON_CATEGORIES,
  PRODUCTS,
} from "../data/inventory";

const PRICE_RANGES = [
  { key: "all", label: "All Prices" },
  { key: "under1500", label: "Under ₹1,500" },
  { key: "1500to3000", label: "₹1,500 – ₹3,000" },
  { key: "above3000", label: "Above ₹3,000" },
];

export default function CollectionsPage({ openProduct }) {
  const [category, setCategory] = useState("All");
  const [size, setSize] = useState("All");
  const [priceRange, setPriceRange] = useState("all");

  const availableSizes = useMemo(() => {
    const set = new Set();
    PRODUCTS.forEach((p) => {
      if (category === "All" || p.category === category) {
        p.sizes.forEach((s) => set.add(s));
      }
    });
    return ["All", ...Array.from(set)];
  }, [category]);

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (size !== "All" && !p.sizes.includes(size)) return false;
      if (priceRange === "under1500" && p.discounted_price >= 1500) return false;
      if (
        priceRange === "1500to3000" &&
        (p.discounted_price < 1500 || p.discounted_price > 3000)
      )
        return false;
      if (priceRange === "above3000" && p.discounted_price <= 3000) return false;
      return true;
    });
  }, [category, size, priceRange]);

  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="border-b border-[#9C7A3F]/25 pb-8">
        <p className="text-[10px] uppercase tracking-[0.32em] text-[#9C7A3F]">
          Archive Catalog
        </p>
        <h1 className="at-serif mt-2 text-5xl font-light text-[#D4B478] sm:text-6xl">
          Collections
        </h1>
      </div>

      {/* Filters: Category, Size, Price */}
      <div className="mt-8 grid grid-cols-1 gap-6 rounded-[24px] border border-[#9C7A3F]/20 bg-[#181511] p-6 lg:grid-cols-3">
        <div>
          <p className="text-[10px] uppercase tracking-[0.25em] text-[#9C7A3F]">
            Category
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setCategory(cat);
                  setSize("All");
                }}
                className={`rounded-[14px] border px-3.5 py-1.5 text-[11px] uppercase tracking-wider transition ${
                  category === cat
                    ? "border-[#D4B478] bg-[#D4B478] text-[#14120F] font-medium"
                    : "border-[#9C7A3F]/30 text-[#EFE8DA]/75 hover:border-[#D4B478]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-[0.25em] text-[#9C7A3F]">
            Size
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {availableSizes.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`rounded-[14px] border px-3 py-1.5 text-[11px] uppercase transition ${
                  size === s
                    ? "border-[#D4B478] bg-[#D4B478] text-[#14120F] font-medium"
                    : "border-[#9C7A3F]/30 text-[#EFE8DA]/75 hover:border-[#D4B478]"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-[0.25em] text-[#9C7A3F]">
            Price
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {PRICE_RANGES.map((r) => (
              <button
                key={r.key}
                onClick={() => setPriceRange(r.key)}
                className={`rounded-[14px] border px-3 py-1.5 text-[11px] uppercase transition ${
                  priceRange === r.key
                    ? "border-[#D4B478] bg-[#D4B478] text-[#14120F] font-medium"
                    : "border-[#9C7A3F]/30 text-[#EFE8DA]/75 hover:border-[#D4B478]"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        COMING_SOON_CATEGORIES.includes(category) ? (
          <div className="my-12 rounded-[24px] border border-[#9C7A3F]/25 bg-[#181511] px-8 py-20 text-center">
            <p className="text-[10px] uppercase tracking-[0.32em] text-[#9C7A3F]">
              {category === "Watch" ? "Watches" : category} · 0 Products
            </p>
            <h2 className="at-serif mt-3 text-4xl font-light text-[#D4B478] sm:text-5xl">
              Coming Soon
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#EFE8DA]/65">
              Our {category === "Watch" ? "watches" : category.toLowerCase()}{" "}
              collection is arriving soon. Browse our available 520 GSM
              Sweatshirts while we finalize the drop.
            </p>
            <button
              onClick={() => {
                setCategory("Sweatshirt");
                setSize("All");
                setPriceRange("all");
              }}
              className="mt-7 rounded-[14px] border border-[#D4B478] px-6 py-2.5 text-xs uppercase tracking-[0.22em] text-[#D4B478] transition hover:bg-[#D4B478] hover:text-[#14120F]"
            >
              View Sweatshirts
            </button>
          </div>
        ) : (
          <div className="py-20 text-center text-sm text-[#EFE8DA]/60">
            No pieces match the selected filters.
          </div>
        )
      ) : (
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <button
              key={product.id}
              onClick={() => openProduct(product)}
              className="group flex flex-col overflow-hidden rounded-[24px] border border-[#9C7A3F]/20 bg-[#181511] text-left transition duration-700 hover:border-[#D4B478]/60"
            >
              <div className="aspect-[4/5] w-full overflow-hidden bg-[#1D1914]">
                <img
                  src={product.image_url}
                  alt={product.product_name}
                  className="at-img-luxury h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[10px] uppercase tracking-[0.25em] text-[#9C7A3F]">
                      {product.category}
                    </p>
                    <span className="text-[10px] uppercase tracking-[0.18em] text-[#D4B478]">
                      -{product.discount_percent}
                    </span>
                  </div>
                  <h2 className="at-serif mt-1.5 text-2xl font-light text-[#EFE8DA] transition-colors group-hover:text-[#D4B478]">
                    {product.product_name}
                  </h2>
                </div>

                <div className="mt-4 flex items-baseline justify-between gap-3 border-t border-[#9C7A3F]/15 pt-4">
                  <div className="flex items-baseline gap-3">
                    <span className="text-xl font-semibold text-[#D4B478]">
                      ₹{product.discounted_price.toLocaleString("en-IN")}
                    </span>
                    <span className="text-xs text-[#EFE8DA]/45 line-through">
                      ₹{product.original_price.toLocaleString("en-IN")}
                    </span>
                  </div>
                  {product.stock === 0 && (
                    <span className="text-[10px] uppercase tracking-[0.16em] text-[#EFE8DA]/60">
                      Sold out
                    </span>
                  )}
                  {product.stock > 0 && product.stock <= 3 && (
                    <span className="text-[10px] uppercase tracking-[0.14em] text-[#D4B478]">
                      Only a few left
                    </span>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
