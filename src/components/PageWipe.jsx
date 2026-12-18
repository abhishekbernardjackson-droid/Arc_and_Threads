import React from "react";

export default function PageWipe({ active, reducedMotion }) {
  if (reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[130] bg-[#D4B478] transition-transform duration-[850ms] ease-[cubic-bezier(0.77,0,0.175,1)] ${
        active ? "translate-x-0" : "translate-x-full"
      }`}
    />
  );
}
