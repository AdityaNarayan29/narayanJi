"use client";

import { useEffect, useRef, useCallback } from "react";

interface TeleprompterViewProps {
  script: string;
  isScrolling: boolean;
  speed: "slow" | "medium" | "fast";
}

const SPEED_MAP = {
  slow: 1,
  medium: 2,
  fast: 4,
};

export function TeleprompterView({ script, isScrolling, speed }: TeleprompterViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);

  const scroll = useCallback(() => {
    if (!containerRef.current) return;

    const now = performance.now();
    const delta = now - lastTimeRef.current;

    // Scroll at consistent rate regardless of frame rate
    if (delta >= 16) { // ~60fps
      const scrollSpeed = SPEED_MAP[speed];
      containerRef.current.scrollTop += scrollSpeed;
      lastTimeRef.current = now;
    }

    animationRef.current = requestAnimationFrame(scroll);
  }, [speed]);

  useEffect(() => {
    if (isScrolling) {
      lastTimeRef.current = performance.now();
      animationRef.current = requestAnimationFrame(scroll);
    } else {
      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
    }

    return () => {
      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
    };
  }, [isScrolling, scroll]);

  // Split script into paragraphs
  const paragraphs = script.split("\n\n").filter((p) => p.trim());

  return (
    <div
      ref={containerRef}
      className="flex-1 overflow-y-scroll px-8 pt-16 pb-32"
    >
      <div className="max-w-2xl mx-auto space-y-8">
        {paragraphs.map((paragraph, index) => (
          <p
            key={index}
            className="text-3xl md:text-4xl lg:text-5xl leading-relaxed text-zinc-100 font-medium text-center"
          >
            {paragraph}
          </p>
        ))}
        {/* Extra space at the end */}
        <div className="h-[50vh]" />
      </div>
    </div>
  );
}
