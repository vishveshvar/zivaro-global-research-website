"use client";
import React, { useEffect, useRef, useState } from "react";
import { useMotionValueEvent, useScroll, motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { ScrollTrigger } from "../../utils/gsap";

export const StickyScroll = ({
  content,
  contentClassName,
}) => {
  const [activeCard, setActiveCard] = useState(0);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(min-width: 1024px)").matches : true
  );
  const containerRef = useRef(null);
  const touchGesture = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => {
      setIsDesktop(mq.matches);
      ScrollTrigger.refresh();
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Track vertical scroll progression strictly for desktop sticky mode
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const cardLength = content.length;

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!isDesktop) return;
    const nextIndex = Math.min(
      cardLength - 1,
      Math.max(0, Math.floor(latest * cardLength))
    );
    setActiveCard(nextIndex);
  });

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

  const handleJumpToCard = (index) => {
    const safeIdx = (index + cardLength) % cardLength;
    setActiveCard(safeIdx);
    if (isDesktop && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const targetScroll =
        scrollTop + rect.top + (safeIdx / cardLength) * Math.max(0, rect.height - window.innerHeight);
      window.scrollTo({ top: targetScroll, behavior: "smooth" });
    }
  };

  const handleTouchStart = ({ touches }) => {
    touchGesture.current = null;
    if (isDesktop || touches.length !== 1) return;

    const { identifier, clientX, clientY } = touches[0];
    touchGesture.current = {
      identifier,
      startX: clientX,
      startY: clientY,
      endX: clientX,
      endY: clientY,
    };
  };

  const handleTouchMove = ({ touches }) => {
    const gesture = touchGesture.current;
    if (!gesture || touches.length !== 1) return;

    gesture.endX = touches[0].clientX;
    gesture.endY = touches[0].clientY;
  };

  const handleTouchEnd = ({ changedTouches }) => {
    const gesture = touchGesture.current;
    touchGesture.current = null;
    if (isDesktop || !gesture) return;

    const touch = Array.from(changedTouches).find(({ identifier }) => identifier === gesture.identifier);
    if (!touch) return;

    gesture.endX = touch.clientX;
    gesture.endY = touch.clientY;
    const deltaX = gesture.endX - gesture.startX;
    const deltaY = gesture.endY - gesture.startY;

    if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
      handleJumpToCard(activeCard + (deltaX < 0 ? 1 : -1));
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full"
      style={isDesktop ? { height: `${Math.max(240, cardLength * 40)}vh` } : undefined}
    >
      <div className={isDesktop ? "sticky top-24 w-full" : "relative w-full"}>
        <motion.div
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={() => { touchGesture.current = null; }}
          animate={{ backgroundColor: currentBg }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
          className="relative w-full max-lg:touch-pan-y rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-12 border border-[#DCE3EC] shadow-[0_20px_50px_-20px_rgba(11,31,58,0.1)] overflow-hidden"
        >
          {/* Top Status & Interactive Navigation Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4 sm:mb-8 border-b border-[#DCE3EC] pb-3.5 sm:pb-4">
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="text-xs sm:text-sm font-mono font-bold tracking-widest text-[#0B1F3A]">
                SERVICE {String(activeCard + 1).padStart(2, "0")} / {String(cardLength).padStart(2, "0")}
              </span>
              <span className="hidden sm:inline-block w-8 h-px bg-[#C8A24D]" />
            </div>

            {/* Interactive Progress Indicators + Mobile Step Buttons */}
            <div className="flex items-center gap-2">
              {!isDesktop && (
                <button
                  type="button"
                  onClick={() => handleJumpToCard(activeCard - 1)}
                  className="w-8 h-8 rounded-full border border-[#DCE3EC] bg-white inline-flex items-center justify-center text-[#0B1F3A] hover:border-[#C8A24D]"
                  aria-label="Previous service"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
              )}

              <div className="flex items-center gap-1.5 sm:gap-2">
                {content.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleJumpToCard(idx)}
                    className={`h-2 transition-[width,background-color] duration-300 rounded-full cursor-pointer ${
                      activeCard === idx
                        ? "w-6 sm:w-9 bg-[#0B1F3A]"
                        : "w-2 bg-[#DCE3EC] hover:bg-[#C8A24D]"
                    }`}
                    aria-label={`Jump to service ${idx + 1}`}
                  />
                ))}
              </div>

              {!isDesktop && (
                <button
                  type="button"
                  onClick={() => handleJumpToCard(activeCard + 1)}
                  className="w-8 h-8 rounded-full border border-[#DCE3EC] bg-white inline-flex items-center justify-center text-[#0B1F3A] hover:border-[#C8A24D]"
                  aria-label="Next service"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Balanced Two-Column Layout (Desktop) / Compact Stacked Layout (Mobile) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-center">
            {/* Text Column */}
            <div className="lg:col-span-6 flex flex-col justify-center order-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`text-${activeCard}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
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
                    <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-1 sm:pt-2">
                      {activeItem.points.map((pt, pIdx) => (
                        <span
                          key={pIdx}
                          className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-white border border-[#DCE3EC] text-xs font-medium text-[#0B1F3A]"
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

            {/* Visual Panel Column */}
            <div className="lg:col-span-6 order-2">
              <div
                className={cn(
                  "relative w-full h-[200px] sm:h-[260px] lg:h-[380px] xl:h-[420px] rounded-xl sm:rounded-2xl overflow-hidden shadow-lg border border-[#DCE3EC] bg-white",
                  contentClassName
                )}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`visual-${activeCard}`}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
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
