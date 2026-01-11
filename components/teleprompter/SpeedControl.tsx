"use client";

import { Button } from "@/components/ui/button";

interface SpeedControlProps {
  speed: "slow" | "medium" | "fast";
  onSpeedChange: (speed: "slow" | "medium" | "fast") => void;
  isScrolling: boolean;
  onToggleScroll: () => void;
}

export function SpeedControl({
  speed,
  onSpeedChange,
  isScrolling,
  onToggleScroll,
}: SpeedControlProps) {
  const speeds: Array<"slow" | "medium" | "fast"> = ["slow", "medium", "fast"];

  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-1">
        <span className="text-sm text-zinc-400 mr-2">Speed:</span>
        {speeds.map((s) => (
          <Button
            key={s}
            variant={speed === s ? "default" : "ghost"}
            size="sm"
            onClick={() => onSpeedChange(s)}
            className={speed === s ? "bg-amber-500 hover:bg-amber-600 text-black" : ""}
          >
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </Button>
        ))}
      </div>

      <Button
        onClick={onToggleScroll}
        className={isScrolling ? "bg-red-500 hover:bg-red-600" : "bg-green-500 hover:bg-green-600"}
      >
        {isScrolling ? "Stop" : "Auto-scroll"}
      </Button>
    </div>
  );
}
