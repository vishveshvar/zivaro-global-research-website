"use client";
import React, { useRef } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

export const StickyScroll = ({
  content,
  contentClassName,
}) => {
  const [activeCard, setActiveCard] = React.useState(0);
  const containerRef = useRef(null);

  // Hook scroll to track page progression through the sticky section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const cardLength = content.length;

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    // Map scroll progress across equal segments for each service
    const nextIndex = Math.min(
      cardLength - 1,
      Math.max(0, Math.floor(latest * cardLength))
    );
    setActiveCard(nextIndex);
  });

  // Light, premium palette consistent with Zivaro's Dark Blue, White & Gold system
  const defaultLightBackgrounds = [
    "#FFFFFF",
    "#F6F8FB",
    "#F9F5EB",
    "#FFFFFF",
    "#F6F8FB",
    "#F9F5EB",
    "#FFFFFF",
    "#F6F8FB",
  ];

  const currentBg =
    content[activeCard]?.background ||
    defaultLightBackgrounds[activeCard % defaultLightBackgrounds.length];

  const activeItem = content[activeCard] || content[0];

  // Helper to jump directly to a card when clicking an indicator
  const handleJumpToCard = (index) => {
    setActiveCard(index);
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const targetScroll =
        scrollTop + rect.top + (index / cardLength) * (rect.height - window.innerHeight);
      window.scrollTo({ top: targetScroll, behavior: "smooth" });
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full"
      style={{ height: `${Math.max(240, cardLength * 40)}vh` }}
    >
      <div className="sticky top-20 sm:top-24 w-full">
        <motion.div
          animate={{ backgroundColor: currentBg }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
          className="relative w-full rounded-3xl p-6 sm:p-8 lg:p-12 border border-[#DCE3EC] shadow-[0_20px_50px_-20px_rgba(11,31,58,0.1)] overflow-hidden"
        >
          {/* Top Status & Interactive Navigation Bar */}
          <div className="flex items-center justify-between gap-4 mb-6 sm:mb-8 border-b border-[#DCE3EC] pb-4">
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="text-xs sm:text-sm font-mono font-bold tracking-widest text-[#0B1F3A]">
                SERVICE {String(activeCard + 1).padStart(2, "0")} / {String(cardLength).padStart(2, "0")}
              </span>
              <span className="hidden sm:inline-block w-8 h-px bg-[#C8A24D]" />
            </div>

            {/* Interactive Progress Indicators (Pills) */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              {content.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleJumpToCard(idx)}
                  className={`h-2 transition-[width,background-color] duration-300 rounded-full cursor-pointer ${
                    activeCard === idx
                      ? "w-7 sm:w-9 bg-[#0B1F3A]"
                      : "w-2 bg-[#DCE3EC] hover:bg-[#C8A24D]"
                  }`}
                  aria-label={`Jump to service ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Balanced Two-Column Layout (Desktop) / Clean Stacked Layout (Mobile) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
            {/* Text Column: ONLY the currently active service text */}
            <div className="lg:col-span-6 flex flex-col justify-center order-1 lg:order-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`text-${activeCard}`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="space-y-3 sm:space-y-4"
                >
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F9F5EB] border border-[#DCE3EC] text-[#8F6F28] text-xs font-semibold tracking-wide shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-[#C8A24D]" />
                    <span>{activeItem.category || "Active Capability"}</span>
                  </div>

                  <h3 className="text-xl sm:text-3xl lg:text-4xl font-bold font-head text-[#0B1F3A] tracking-tight leading-[1.14]">
                    {activeItem.title}
                  </h3>

                  <p className="text-sm sm:text-base font-body text-[#475569] leading-relaxed max-w-xl">
                    {activeItem.description}
                  </p>

                  {activeItem.points && activeItem.points.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-2">
                      {activeItem.points.map((pt, pIdx) => (
                        <span
                          key={pIdx}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#DCE3EC] text-xs font-medium text-[#0B1F3A]"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C8A24D] shrink-0" />
                          <span>{pt}</span>
                        </span>
                      ))}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Visual Panel Column: ONLY the currently active service visual panel */}
            <div className="lg:col-span-6 order-2 lg:order-2">
              <div
                className={cn(
                  "relative w-full h-[190px] sm:h-[260px] lg:h-[380px] xl:h-[420px] rounded-2xl overflow-hidden shadow-lg border border-[#DCE3EC] bg-white",
                  contentClassName
                )}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`visual-${activeCard}`}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                    className="w-full h-full"
                  >
                    {activeItem.content ?? null}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
