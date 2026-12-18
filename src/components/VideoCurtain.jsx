import React, { useState } from "react";

const HERO_VIDEOS = [
  {
    id: "HERO-001",
    num: "01",
    label: "Fleece",
    category: "Sweatshirt",
    video_url:
      "https://res.cloudinary.com/gg4v5ywy/video/upload/f_auto,q_auto:good,w_1280,c_limit/Sweatshirts/model_wearing_sweatshirt_in_video_1095a5f5_1080p.mp4",
  },
  {
    id: "HERO-002",
    num: "02",
    label: "Heavyweight",
    category: "Sweatshirt",
    video_url:
      "https://res.cloudinary.com/gg4v5ywy/video/upload/f_auto,q_auto:good,w_1280,c_limit/Sweatshirts/4c17dfcca8776063b21372af37ae4c80_720w_f092b673_1080p.mp4",
  },
];

export default function VideoCurtain({ reducedMotion, noTopPadding = false }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  return (
    <section
      className={`bg-[#070709] ${noTopPadding ? "" : "pt-[50px] sm:pt-[54px]"}`}
    >
      {/* Mobile (< md): 70vh single portrait video (no full-screen landscape crop) */}
      <div className="h-[70vh] w-full overflow-hidden bg-[#0E0E12] md:hidden">
        <video
          src="https://res.cloudinary.com/gg4v5ywy/video/upload/f_auto,q_auto:good,w_1080,c_limit/Sweatshirts/4c17dfcca8776063b21372af37ae4c80_720w_f092b673_1080p.mp4"
          autoPlay={!reducedMotion}
          muted
          loop={!reducedMotion}
          playsInline
          webkit-playsinline="true"
          preload="auto"
          disablePictureInPicture
          className="h-full w-full object-cover"
        />
      </div>

      {/* Desktop (md+): 3-Panel Full-Height Runway Triptych */}
      <div className="hidden h-[82vh] w-full gap-px bg-[#070709] md:flex">
        {HERO_VIDEOS.map((vid, idx) => {
          const isHovered = hoveredIdx === idx;
          const anyHovered = hoveredIdx !== null;
          const flexGrow = reducedMotion
            ? 1
            : isHovered
            ? 1.6
            : anyHovered
            ? 0.8
            : 1;

          return (
            <div
              key={vid.id}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              style={{
                flexGrow,
                transition: reducedMotion
                  ? "none"
                  : "flex-grow 0.8s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className="relative h-full w-0 flex-1 overflow-hidden bg-[#0E0E12]"
            >
              <video
                src={vid.video_url}
                autoPlay={!reducedMotion}
                muted
                loop={!reducedMotion}
                playsInline
                webkit-playsinline="true"
                preload="auto"
                disablePictureInPicture
                className="h-full w-full object-cover"
              />
            </div>
          );
        })}
      </div>

      {/* Minimalist Quiet Anchor Bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between border-b border-[#F2EFE9]/10 px-4 py-4 text-[10px] uppercase tracking-[0.2em] text-[#F2EFE9]/60 sm:px-6 sm:py-5 sm:text-[11px] sm:tracking-[0.26em]">
        <span>Shoes · Sweatshirts · Watches</span>
        <a
          href="#new-arrivals"
          className="text-[#F2EFE9] underline underline-offset-8 transition hover:text-[#D4B478]"
        >
          Shop Collection
        </a>
      </div>
    </section>
  );
}
