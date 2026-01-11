"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TeleprompterView } from "@/components/teleprompter/TeleprompterView";
import { SpeedControl } from "@/components/teleprompter/SpeedControl";
import type { DayContent } from "@/lib/types";

export default function TeleprompterPage() {
  const params = useParams();
  const router = useRouter();
  const seriesId = params.series as string;
  const dayNum = parseInt(params.day as string, 10);

  const [content, setContent] = useState<DayContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [speed, setSpeed] = useState<"slow" | "medium" | "fast">("medium");
  const [isScrolling, setIsScrolling] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(`/api/content/${seriesId}/${dayNum}`);
        if (response.ok) {
          const data = await response.json();
          setContent(data);
        }
      } catch (error) {
        console.error("Failed to fetch content:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [seriesId, dayNum]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        router.back();
      } else if (e.key === " ") {
        e.preventDefault();
        setIsScrolling((prev) => !prev);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (speed === "medium") setSpeed("slow");
        else if (speed === "fast") setSpeed("medium");
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (speed === "slow") setSpeed("medium");
        else if (speed === "medium") setSpeed("fast");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [router, speed]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-zinc-400">Loading...</div>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-zinc-400">Content not found</div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-black flex flex-col overflow-hidden">
      {/* Close button */}
      <div className="absolute top-4 right-4 z-10">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => router.back()}
          className="text-zinc-400 hover:text-white"
        >
          <X className="h-6 w-6" />
        </Button>
      </div>

      {/* Script display */}
      <TeleprompterView
        script={content.script}
        isScrolling={isScrolling}
        speed={speed}
      />

      {/* Controls */}
      <div className="fixed bottom-0 left-0 right-0 bg-black/80 backdrop-blur-sm border-t border-zinc-800 p-4">
        <div className="max-w-2xl mx-auto flex justify-center">
          <SpeedControl
            speed={speed}
            onSpeedChange={setSpeed}
            isScrolling={isScrolling}
            onToggleScroll={() => setIsScrolling(!isScrolling)}
          />
        </div>
      </div>
    </div>
  );
}
