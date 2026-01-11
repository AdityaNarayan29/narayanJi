"use client";

import { useEffect, useRef } from "react";

interface TeleprompterViewProps {
  script: string;
  isScrolling: boolean;
  speed: "slow" | "medium" | "fast";
}

const SPEED_MAP = {
  slow: 0.5,
  medium: 1,
  fast: 2,
};

export function TeleprompterView({ script, isScrolling, speed }: TeleprompterViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!isScrolling || !containerRef.current) {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      return;
    }

    const scrollSpeed = SPEED_MAP[speed];

    const scroll = () => {
      if (containerRef.current) {
        containerRef.current.scrollTop += scrollSpeed;
        animationRef.current = requestAnimationFrame(scroll);
      }
    };

    animationRef.current = requestAnimationFrame(scroll);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isScrolling, speed]);

  // Split script into paragraphs
  const paragraphs = script.split("\n\n").filter((p) => p.trim());

  return (
    <div
      ref={containerRef}
      className="flex-1 overflow-y-auto px-8 py-16 scroll-smooth"
      style={{ scrollBehavior: isScrolling ? "auto" : "smooth" }}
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
