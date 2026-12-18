import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";

export default function Carousel3DStage({
  products,
  onAdd,
  onInspect,
  reducedMotion,
  activeCategory = "All",
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const safeIdx = activeIdx >= products.length ? 0 : activeIdx;

  const prev = () =>
    setActiveIdx((i) => (i - 1 + products.length) % products.length);
  const next = () => setActiveIdx((i) => (i + 1) % products.length);

  if (products.length === 0) {
    return (
      <div className="mx-auto my-12 max-w-2xl rounded-[24px] border border-[#9C7A3F]/25 bg-[#121216] px-8 py-16 text-center">
        <p className="text-[10px] uppercase tracking-[0.32em] text-[#9C7A3F]">
          {activeCategory} · 0 Products
        </p>
        <h3 className="at-serif mt-3 text-4xl font-light text-[#D4B478]">
          Coming Soon
        </h3>
        <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-[#F2EFE9]/65">
          Our {activeCategory.toLowerCase()} archive is currently in preparation.
          Explore our 520 GSM Heavyweight Sweatshirts in the meantime.
        </p>
      </div>
    );
  }

  const activeProduct = products[safeIdx];

  return (
    <div className="relative py-10">
      {/* 3D Perspective Stage */}
      <div
        className="relative mx-auto flex h-[430px] max-w-6xl items-center justify-center overflow-hidden sm:h-[500px]"
        style={{ perspective: "1400px" }}
      >
        {products.map((product, idx) => {
          let offset = idx - safeIdx;
          if (offset > products.length / 2) offset -= products.length;
          if (offset < -products.length / 2) offset += products.length;

          const abs = Math.abs(offset);
          if (abs > 2) return null;

          const isCenter = offset === 0;
          const tx = offset * 270;
          const tz = -abs * 180;
          const ry = reducedMotion ? 0 : -offset * 26;
          const scale = isCenter ? 1 : 0.84 - abs * 0.06;
          const opacity = isCenter ? 1 : 0.6 - abs * 0.18;

          return (
            <div
              key={product.id}
              onClick={() =>
                isCenter ? onInspect(product) : setActiveIdx(idx)
              }
              style={{
                zIndex: 20 - abs,
                opacity,
                transform: `translate3d(${tx}px, 0, ${tz}px) rotateY(${ry}deg) scale(${scale})`,
                transition: reducedMotion
                  ? "none"
                  : "transform 0.75s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s ease",
              }}
              className="absolute w-[250px] cursor-pointer select-none sm:w-[310px]"
            >
              <div className="overflow-hidden border border-[#F2EFE9]/15 bg-[#121216]">
                <img
                  src={product.image_url}
                  alt={product.product_name}
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Active Piece Readout & Controls */}
      <div className="mx-auto mt-4 flex max-w-2xl flex-col items-center justify-between gap-5 px-6 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#D4B478]">
            {String(safeIdx + 1).padStart(2, "0")} /{" "}
            {String(products.length).padStart(2, "0")} ·{" "}
            {activeProduct.category}
          </p>
          <h3 className="at3-serif mt-1 text-3xl text-[#F2EFE9]">
            {activeProduct.product_name}
          </h3>
          <div className="mt-1 flex items-baseline justify-center gap-2.5 sm:justify-start">
            <span className="text-2xl font-semibold text-[#F2EFE9]">
              ₹{activeProduct.discounted_price.toLocaleString("en-IN")}
            </span>
            <span className="text-xs text-[#F2EFE9]/40 line-through">
              ₹{activeProduct.original_price.toLocaleString("en-IN")}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={prev}
            aria-label="Previous piece"
            className="border border-[#F2EFE9]/25 p-3 text-[#F2EFE9] transition hover:border-[#D4B478] hover:text-[#D4B478]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={() => onAdd(activeProduct)}
            className="flex items-center gap-2 bg-[#D4B478] px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-[#070709] transition hover:bg-[#F2EFE9]"
          >
            <Plus className="h-3.5 w-3.5" /> Add to Bag
          </button>
          <button
            onClick={next}
            aria-label="Next piece"
            className="border border-[#F2EFE9]/25 p-3 text-[#F2EFE9] transition hover:border-[#D4B478] hover:text-[#D4B478]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
