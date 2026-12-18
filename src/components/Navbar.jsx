import React, { useState } from "react";
import { X, LayoutGrid, ShoppingBag } from "lucide-react";
import BrandLogo from "./BrandLogo.jsx";

const NAV_ITEMS = [
  { key: "home", label: "Home" },
  { key: "collections", label: "Shop All" },
  { key: "journal", label: "Journal" },
  { key: "bespoke", label: "Bespoke" },
];

export default function Navbar({ currentPage, navigate, cartCount }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleNav = (key) => {
    setDrawerOpen(false);
    navigate(key);
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[#9C7A3F]/25 bg-[#14120F]/90 backdrop-blur-md">
        <div className="flex w-full items-center justify-between px-3 py-3 sm:px-6 sm:py-4">
          <div className="flex items-center">
            <button
              onClick={() => handleNav("home")}
              className="text-left focus:outline-none"
              aria-label="Arch & Thread Home"
            >
              <BrandLogo
                iconColor="#D4B478"
                textColor="#D4B478"
                taglineColor="#9C7A3F"
                fontFamily="'Cormorant Garamond', Georgia, serif"
              />
            </button>
          </div>

          <nav aria-label="Primary Navigation" className="hidden items-center gap-7 lg:flex">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.key}
                onClick={() => handleNav(item.key)}
                className={`text-[11px] uppercase tracking-[0.22em] transition-colors duration-500 ${
                  currentPage === item.key
                    ? "text-[#D4B478]"
                    : "text-[#EFE8DA]/75 hover:text-[#D4B478]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {/* Mobile-only Cart icon button (no text) */}
            <button
              onClick={() => handleNav("cart")}
              className="relative flex h-9 w-9 items-center justify-center rounded-[12px] border border-[#D4B478]/60 bg-white text-[#14120F] transition hover:bg-[#D4B478] sm:hidden"
              aria-label={`Cart with ${cartCount} items`}
            >
              <ShoppingBag className="h-4 w-4" />
              {cartCount > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#D4B478] px-1 text-[9px] font-semibold text-[#14120F] ring-2 ring-[#14120F]">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Categories button: icon-only on mobile, icon + text on sm+ */}
            <button
              onClick={() => setDrawerOpen(true)}
              className="at-btn-fill flex h-9 w-9 items-center justify-center rounded-[12px] border border-[#9C7A3F]/60 text-[#EFE8DA] sm:h-auto sm:w-auto sm:gap-2 sm:rounded-[16px] sm:px-4 sm:py-2 sm:text-[11px] sm:uppercase sm:tracking-[0.2em]"
              aria-label="Open Categories Drawer"
            >
              <LayoutGrid className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
              <span className="hidden sm:inline">Categories</span>
            </button>
          </div>
        </div>
      </header>

      {/* Category Drawer — outside header, highest z-index, smooth right-to-left slide */}
      <div
        className={`fixed inset-0 z-[9999] flex justify-end transition-opacity duration-500 ${
          drawerOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!drawerOpen}
      >
        <div
          onClick={() => setDrawerOpen(false)}
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        />
        <div
          className={`relative z-10 flex h-full w-80 flex-col border-l border-[#9C7A3F]/30 bg-[#14120F] p-7 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            drawerOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-[#9C7A3F]/20 pb-4">
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#D4B478]">
              Categories
            </span>
            <button
              onClick={() => setDrawerOpen(false)}
              aria-label="Close drawer"
              className="p-1 text-[#EFE8DA]/70 hover:text-[#D4B478]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-6 flex flex-col gap-4">
            {["Shoes", "Sweatshirt", "Watch", "Shop All"].map((cat) => (
              <button
                key={cat}
                onClick={() => handleNav("collections")}
                className="at-serif text-left text-2xl font-light text-[#EFE8DA] transition hover:text-[#D4B478]"
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-[#9C7A3F]/20 pt-6">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.key}
                onClick={() => handleNav(item.key)}
                className="text-left text-xs uppercase tracking-[0.22em] text-[#EFE8DA]/70 hover:text-[#D4B478]"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
