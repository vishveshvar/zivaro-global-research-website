import { cn } from "@/lib/utils";
import React, { useEffect, useState, useRef } from "react";

export const InfiniteMovingCards = ({
  items,
  direction = "right",
  speed = "slow",
  pauseOnHover = true,
  className,
}) => {
  const containerRef = useRef(null);
  const scrollerRef = useRef(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    addAnimation();
  }, []);

  function addAnimation() {
    if (containerRef.current && scrollerRef.current) {
      if (!scrollerRef.current.dataset.cloned) {
        const scrollerContent = Array.from(scrollerRef.current.children);

        // Duplicate cards to enable infinite seamless scrolling (marked aria-hidden for accessibility)
        scrollerContent.forEach((item) => {
          const duplicatedItem = item.cloneNode(true);
          duplicatedItem.setAttribute("aria-hidden", "true");
          if (scrollerRef.current) {
            scrollerRef.current.appendChild(duplicatedItem);
          }
        });
        scrollerRef.current.dataset.cloned = "true";
      }

      getDirection();
      getSpeed();
      setStart(true);
    }
  }

  const getDirection = () => {
    if (containerRef.current) {
      if (direction === "left") {
        containerRef.current.style.setProperty("--animation-direction", "forwards");
      } else {
        containerRef.current.style.setProperty("--animation-direction", "reverse");
      }
    }
  };

  const getSpeed = () => {
    if (containerRef.current) {
      if (speed === "fast") {
        containerRef.current.style.setProperty("--animation-duration", "25s");
      } else if (speed === "normal") {
        containerRef.current.style.setProperty("--animation-duration", "38s");
      } else {
        // Slow speed: ~52s for calm, readable traversal of the sequence
        containerRef.current.style.setProperty("--animation-duration", "52s");
      }
    }
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "scroller relative z-20 w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_8%,white_92%,transparent)]",
        className
      )}
    >
      <ul
        ref={scrollerRef}
        className={cn(
          "flex w-max min-w-full shrink-0 flex-nowrap gap-6 sm:gap-8 py-4",
          start && "infinite-marquee-scroll",
          pauseOnHover && "hover:[animation-play-state:paused]"
        )}
      >
        {items.map((item, idx) => (
          <li
            key={item.name + idx}
            className="zivaro-hairline-card hover:-translate-y-1 relative w-[340px] sm:w-[420px] md:w-[460px] shrink-0 rounded-2xl bg-gradient-to-br from-[#F8FAFD] to-[#F9F4E8] p-7 sm:p-8 shadow-[0_12px_32px_-12px_rgba(11,31,58,0.08)] flex flex-col justify-between"
          >
            <div>
              {/* Restrained quotation-mark graphic & accent indicator */}
              <div className="flex items-center justify-between mb-4">
                <svg
                  className="w-7 h-7 text-[#C8A24D]"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <div className="w-2 h-2 rounded-full bg-[#C8A24D]" />
              </div>

              {/* Readable quote typography */}
              <p className="font-body text-[15px] sm:text-base leading-relaxed text-[#0B1F3A]">
                "{item.quote.replace(/^["']|["']$/g, "")}"
              </p>
            </div>

            {/* Thin divider and author details */}
            <div className="mt-6 pt-5 border-t border-[#DCE3EC] flex items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-[#F9F5EB] border border-[#DCE3EC] flex items-center justify-center text-[#8F6F28] font-bold font-head text-sm tracking-wide shrink-0 shadow-sm">
                {item.initials || item.name.split(" ").map(n => n[0]).join("")}
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-head font-bold text-sm sm:text-base text-[#0B1F3A] truncate">
                  {item.name}
                </span>
                <span className="font-body text-xs sm:text-sm text-[#475569] truncate">
                  {item.title}
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
