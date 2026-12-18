import React, { useState } from "react";
import { ArrowLeft, Check } from "lucide-react";
import MagneticButton from "../components/MagneticButton";

export default function ProductDetailPage({
  product,
  navigate,
  addToCart,
  reducedMotion,
}) {
  const [selectedImage, setSelectedImage] = useState(
    product.gallery?.[0] || product.image_url
  );
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || "");
  const [added, setAdded] = useState(false);

  const isSoldOut = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock <= 3;

  const handleAdd = () => {
    if (isSoldOut) return;
    addToCart(product, selectedSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <section className="mx-auto max-w-7xl px-6 py-14">
      <button
        onClick={() => navigate("collections")}
        className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#9C7A3F] transition hover:text-[#D4B478]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Collections
      </button>

      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Image Gallery */}
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-[28px] border border-[#9C7A3F]/30 bg-[#181511]">
            <img
              src={selectedImage}
              alt={product.product_name}
              className="at-img-luxury aspect-[4/5] w-full object-cover"
            />
          </div>

          {product.gallery && product.gallery.length > 1 && (
            <div className="mt-4 flex gap-4">
              {product.gallery.map((imgUrl, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(imgUrl)}
                  className={`overflow-hidden rounded-[16px] border transition ${
                    selectedImage === imgUrl
                      ? "border-[#D4B478]"
                      : "border-[#9C7A3F]/25 opacity-60 hover:opacity-100"
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`${product.product_name} view ${idx + 1}`}
                    className="h-20 w-20 object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col justify-center lg:col-span-5">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#9C7A3F]">
            {product.category} · {product.id}
          </p>
          <h1 className="at-serif mt-3 text-5xl font-light text-[#D4B478]">
            {product.product_name}
          </h1>

          <div className="mt-5 flex items-baseline gap-4">
            <span className="text-3xl font-semibold text-[#EFE8DA]">
              ₹{product.discounted_price.toLocaleString("en-IN")}
            </span>
            <span className="text-base text-[#EFE8DA]/45 line-through">
              ₹{product.original_price.toLocaleString("en-IN")}
            </span>
            <span className="rounded-[10px] border border-[#9C7A3F]/40 px-2.5 py-0.5 text-[10px] uppercase tracking-widest text-[#D4B478]">
              Save {product.discount_percent}
            </span>
          </div>

          {/* Stock Status */}
          <div className="mt-4">
            {isSoldOut ? (
              <span className="inline-block rounded-[12px] border border-[#EFE8DA]/20 px-3 py-1 text-xs uppercase tracking-widest text-[#EFE8DA]/60">
                Sold out
              </span>
            ) : isLowStock ? (
              <span className="inline-block rounded-[12px] border border-[#D4B478]/50 bg-[#D4B478]/10 px-3 py-1 text-xs uppercase tracking-widest text-[#D4B478]">
                Only a few left ({product.stock} remaining)
              </span>
            ) : (
              <span className="text-xs uppercase tracking-widest text-[#9C7A3F]">
                In Stock · Ready to Dispatch
              </span>
            )}
          </div>

          {product.tagline && (
            <p className="at-serif mt-6 text-xl italic text-[#D4B478]">
              {product.tagline}
            </p>
          )}

          <p className="mt-3 text-sm leading-relaxed text-[#EFE8DA]/80">
            {product.description}
          </p>

          {product.highlights?.length > 0 && (
            <ul className="mt-5 space-y-2.5 border-t border-[#9C7A3F]/20 pt-5">
              {product.highlights.map((item) => (
                <li
                  key={item.label}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-[#EFE8DA]/75"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#D4B478]" />
                  <span>
                    <strong className="font-medium text-[#EFE8DA]">
                      {item.label}:
                    </strong>{" "}
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          )}

          {/* Size Selector */}
          <div className="mt-8">
            <p className="text-[10px] uppercase tracking-[0.25em] text-[#9C7A3F]">
              Select Size
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  disabled={isSoldOut}
                  onClick={() => setSelectedSize(s)}
                  className={`rounded-[14px] border px-4 py-2.5 text-xs uppercase tracking-wider transition ${
                    selectedSize === s
                      ? "border-[#D4B478] bg-[#D4B478] text-[#14120F] font-medium"
                      : "border-[#9C7A3F]/35 text-[#EFE8DA]/80 hover:border-[#D4B478]"
                  } ${isSoldOut ? "cursor-not-allowed opacity-40" : ""}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Add to Bag */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton
              reducedMotion={reducedMotion}
              disabled={isSoldOut}
              onClick={handleAdd}
              className={isSoldOut ? "cursor-not-allowed opacity-40" : ""}
            >
              {isSoldOut ? (
                "Sold Out"
              ) : added ? (
                <span className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4" /> Added to Bag
                </span>
              ) : (
                "Add to Bag"
              )}
            </MagneticButton>

            <button
              onClick={() => navigate("cart")}
              className="text-xs uppercase tracking-[0.22em] text-[#D4B478] underline underline-offset-8"
            >
              View Bag
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
