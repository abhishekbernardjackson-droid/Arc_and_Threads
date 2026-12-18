import React, { useCallback, useEffect, useState } from "react";
import { ShoppingBag } from "lucide-react";
import "./styles/couture.css";
import { PRODUCTS } from "./data/inventory";
import IntroLoader from "./components/IntroLoader";
import CustomCursor from "./components/CustomCursor";
import PageWipe from "./components/PageWipe";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import CollectionsPage from "./pages/CollectionsPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import AtelierPage from "./pages/AtelierPage";
import JournalPage from "./pages/JournalPage";
import BespokePage from "./pages/BespokePage";
import CartCheckoutPage from "./pages/CartCheckoutPage";
import ContactStoresPage from "./pages/ContactStoresPage";

export default function App() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [loaderDone, setLoaderDone] = useState(false);
  const [page, setPage] = useState("home");
  const [wiping, setWiping] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(PRODUCTS[0]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const handleLoaderComplete = useCallback(() => {
    setLoaderDone(true);
  }, []);

  useEffect(() => {
    const onPopState = () => {
      const parts = window.location.hash.replace("#", "").split("/");
      const sub = parts[0]?.startsWith("UI_design_") ? parts[1] : parts[0];
      setPage(sub || "home");
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // Gold wipe transition on page change
  const navigate = useCallback(
    (targetPage) => {
      if (targetPage === page) return;
      const prefix = window.location.hash.replace("#", "").split("/")[0];
      const base = prefix.startsWith("UI_design_") ? `#${prefix}` : "#";
      const nextHash = targetPage === "home" ? base : `${base}/${targetPage}`;
      window.history.pushState({ page: targetPage }, "", nextHash);

      if (reducedMotion) {
        setPage(targetPage);
        window.scrollTo({ top: 0 });
        return;
      }
      setWiping(true);
      setTimeout(() => {
        setPage(targetPage);
        window.scrollTo({ top: 0 });
      }, 420);
      setTimeout(() => {
        setWiping(false);
      }, 900);
    },
    [page, reducedMotion]
  );

  const openProduct = useCallback(
    (product) => {
      setSelectedProduct(product);
      navigate("product");
    },
    [navigate]
  );

  const addToCart = (product, size) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (i) => i.id === product.id && i.size === size
      );
      if (idx >= 0) {
        return prev.map((item, i) =>
          i === idx ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, size, qty: 1 }];
    });
  };

  const updateQty = (id, size, delta) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.id === id && i.size === size ? { ...i, qty: i.qty + delta } : i
        )
        .filter((i) => i.qty > 0)
    );
  };

  const removeItem = (id, size) => {
    setCart((prev) => prev.filter((i) => !(i.id === id && i.size === size)));
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <div className="at-couture-root min-h-screen bg-[#14120F] text-[#EFE8DA]">
      {!loaderDone && (
        <IntroLoader
          reducedMotion={reducedMotion}
          onComplete={handleLoaderComplete}
        />
      )}

      <CustomCursor reducedMotion={reducedMotion} />
      <PageWipe active={wiping} reducedMotion={reducedMotion} />

      <Navbar
        currentPage={page}
        navigate={navigate}
        cartCount={cartCount}
      />

      <main>
        {page === "home" && (
          <HomePage
            navigate={navigate}
            openProduct={openProduct}
            addToCart={addToCart}
            reducedMotion={reducedMotion}
          />
        )}
        {page === "collections" && (
          <CollectionsPage openProduct={openProduct} />
        )}
        {page === "product" && (
          <ProductDetailPage
            product={selectedProduct}
            navigate={navigate}
            addToCart={addToCart}
            reducedMotion={reducedMotion}
          />
        )}
        {page === "atelier" && (
          <AtelierPage navigate={navigate} reducedMotion={reducedMotion} />
        )}
        {page === "journal" && <JournalPage />}
        {page === "bespoke" && (
          <BespokePage reducedMotion={reducedMotion} />
        )}
        {page === "cart" && (
          <CartCheckoutPage
            cart={cart}
            updateQty={updateQty}
            removeItem={removeItem}
            clearCart={clearCart}
            navigate={navigate}
            reducedMotion={reducedMotion}
          />
        )}
        {page === "contact" && (
          <ContactStoresPage reducedMotion={reducedMotion} />
        )}
      </main>

      <Footer navigate={navigate} reducedMotion={reducedMotion} />

      {/* Global Floating Cart Button (Bottom Right on Desktop) */}
      <button
        onClick={() => navigate("cart")}
        aria-label={`Cart with ${cartCount} items`}
        className="fixed bottom-6 right-6 z-40 hidden items-center gap-2 rounded-full border border-[#D4B478]/60 bg-white px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#14120F] shadow-[0_12px_32px_rgba(0,0,0,0.55)] transition duration-300 hover:scale-105 hover:bg-[#D4B478] sm:flex"
      >
        <ShoppingBag className="h-4 w-4" />
        <span>Cart</span>
        <span className="ml-0.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#14120F] px-1.5 text-[10px] font-semibold text-white">
          {cartCount}
        </span>
      </button>
    </div>
  );
}
