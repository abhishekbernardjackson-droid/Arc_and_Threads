import React, { useState } from "react";
import { Plus, Minus, Trash2 } from "lucide-react";
import MagneticButton from "../components/MagneticButton";

export default function CartCheckoutPage({
  cart,
  updateQty,
  removeItem,
  clearCart,
  navigate,
  reducedMotion,
}) {
  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = cart.reduce(
    (s, i) => s + i.discounted_price * i.qty,
    0
  );
  const savings = cart.reduce(
    (s, i) => s + (i.original_price - i.discounted_price) * i.qty,
    0
  );

  const handleCheckout = (e) => {
    e.preventDefault();
    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <p className="text-[11px] uppercase tracking-[0.3em] text-[#D4B478]">
          Order Confirmed
        </p>
        <h1 className="at-serif mt-4 text-5xl font-light text-[#EFE8DA]">
          Thank you for choosing Arch &amp; Thread.
        </h1>
        <p className="mt-4 text-sm text-[#EFE8DA]/75">
          Your atelier pieces are being prepared for white-glove dispatch.
        </p>
        <div className="mt-10">
          <MagneticButton
            reducedMotion={reducedMotion}
            onClick={() => navigate("collections")}
          >
            Continue Exploring
          </MagneticButton>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <p className="text-[10px] uppercase tracking-[0.32em] text-[#9C7A3F]">
        Atelier Bag
      </p>
      <h1 className="at-serif mt-2 text-5xl font-light text-[#D4B478]">
        Cart &amp; Checkout
      </h1>

      {cart.length === 0 ? (
        <div className="mt-12 rounded-[24px] border border-[#9C7A3F]/25 bg-[#181511] p-12 text-center">
          <p className="text-sm text-[#EFE8DA]/70">
            Your Arch &amp; Thread bag is currently empty.
          </p>
          <div className="mt-6">
            <MagneticButton
              reducedMotion={reducedMotion}
              onClick={() => navigate("collections")}
            >
              Browse Collections
            </MagneticButton>
          </div>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Bag Items */}
          <div className="space-y-4 lg:col-span-7">
            {cart.map((item) => (
              <div
                key={`${item.id}-${item.size}`}
                className="flex flex-col gap-5 rounded-[24px] border border-[#9C7A3F]/25 bg-[#181511] p-5 sm:flex-row sm:items-center"
              >
                <img
                  src={item.image_url}
                  alt={item.product_name}
                  className="h-28 w-24 rounded-[16px] object-cover"
                />
                <div className="flex-1">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#9C7A3F]">
                    {item.category} · Size {item.size}
                  </p>
                  <h2 className="at-serif mt-1 text-2xl text-[#EFE8DA]">
                    {item.product_name}
                  </h2>
                  <div className="mt-1 flex items-baseline gap-2.5">
                    <span className="text-lg font-semibold text-[#D4B478]">
                      ₹{item.discounted_price.toLocaleString("en-IN")}
                    </span>
                    <span className="text-xs text-[#EFE8DA]/45 line-through">
                      ₹{item.original_price.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => updateQty(item.id, item.size, -1)}
                    className="rounded-[12px] border border-[#9C7A3F]/40 p-2 text-[#D4B478]"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-6 text-center text-xs">{item.qty}</span>
                  <button
                    onClick={() => updateQty(item.id, item.size, 1)}
                    className="rounded-[12px] border border-[#9C7A3F]/40 p-2 text-[#D4B478]"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => removeItem(item.id, item.size)}
                    className="ml-2 p-2 text-[#EFE8DA]/50 hover:text-[#D4B478]"
                    aria-label="Remove item"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Checkout Form */}
          <form
            onSubmit={handleCheckout}
            className="space-y-5 rounded-[28px] border border-[#9C7A3F]/25 bg-[#181511] p-8 lg:col-span-5"
          >
            <h2 className="at-serif text-3xl text-[#D4B478]">
              Client &amp; Delivery
            </h2>
            <input
              type="text"
              required
              placeholder="Full Name"
              className="w-full rounded-[16px] border border-[#9C7A3F]/35 bg-[#14120F] px-4 py-3 text-sm text-[#EFE8DA] focus:border-[#D4B478] focus:outline-none"
            />
            <input
              type="email"
              required
              placeholder="Email Address"
              className="w-full rounded-[16px] border border-[#9C7A3F]/35 bg-[#14120F] px-4 py-3 text-sm text-[#EFE8DA] focus:border-[#D4B478] focus:outline-none"
            />
            <input
              type="text"
              required
              placeholder="Street Address & City"
              className="w-full rounded-[16px] border border-[#9C7A3F]/35 bg-[#14120F] px-4 py-3 text-sm text-[#EFE8DA] focus:border-[#D4B478] focus:outline-none"
            />

            <div className="space-y-2 border-t border-[#9C7A3F]/20 pt-4 text-xs">
              <div className="flex justify-between text-[#D4B478]">
                <span>Archive Savings</span>
                <span>-₹{savings.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-base font-medium text-[#EFE8DA]">
                <span>Total</span>
                <span>₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <MagneticButton
              type="submit"
              reducedMotion={reducedMotion}
              className="w-full"
            >
              Complete Order
            </MagneticButton>
          </form>
        </div>
      )}
    </section>
  );
}
