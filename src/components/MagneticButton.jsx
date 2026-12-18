import React, { useRef, useState } from "react";

export default function MagneticButton({
  children,
  onClick,
  className = "",
  reducedMotion = false,
  type = "button",
  disabled = false,
}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (reducedMotion || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    setOffset({ x: dx, y: dy });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? "transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)"
            : "transform 0.15s ease-out",
      }}
      className={`at-btn-fill rounded-[18px] border border-[#9C7A3F] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[#EFE8DA] ${className}`}
    >
      {children}
    </button>
  );
}
