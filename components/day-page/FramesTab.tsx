"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Maximize2, Download } from "lucide-react";
import mermaid from "mermaid";
import { Button } from "@/components/ui/button";
import { MermaidDiagram } from "@/components/shared/MermaidDiagram";
import { FrameNavigator } from "@/components/shared/FrameNavigator";
import type { Frame } from "@/lib/types";

// Convert horizontal flowcharts to vertical for social media format
function convertToVertical(chart: string): string {
  let converted = chart.replace(/graph\s+LR/gi, "graph TD");
  converted = converted.replace(/graph\s+RL/gi, "graph TD");
  converted = converted.replace(/flowchart\s+LR/gi, "flowchart TD");
  converted = converted.replace(/flowchart\s+RL/gi, "flowchart TD");
  return converted;
}

interface FramesTabProps {
  frames: Frame[];
  seriesId: string;
  day: number;
}

export function FramesTab({ frames, seriesId, day }: FramesTabProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [downloading, setDownloading] = useState(false);

  // Download all frames as PNGs
  const handleDownloadAll = useCallback(async () => {
    if (downloading) return;

    setDownloading(true);

    try {
      for (let i = 0; i < frames.length; i++) {
        const frame = frames[i];

        // Convert to vertical and render mermaid to SVG
        const verticalChart = convertToVertical(frame.mermaidCode);
        const id = `download-${Math.random().toString(36).substr(2, 9)}`;
        const { svg } = await mermaid.render(id, verticalChart);

        // Process SVG for better styling
        const processedSvg = svg
          .replace(/rx="0"/g, 'rx="8"')
          .replace(/ry="0"/g, 'ry="8"')
          .replace(/font-size:\s*\d+px/g, "font-size: 24px")
          .replace(/font-weight:\s*normal/g, "font-weight: 600");

        // Create canvas with vertical aspect ratio (9:16)
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        if (!ctx) continue;

        canvas.width = 1080;
        canvas.height = 1920;

        // Fill background
        ctx.fillStyle = "#0a0a0a";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Create image from SVG
        const img = new Image();
        const svgBlob = new Blob([processedSvg], {
          type: "image/svg+xml;charset=utf-8",
        });
        const url = URL.createObjectURL(svgBlob);

        await new Promise<void>((resolve) => {
          img.onload = () => {
            const padding = 80;
            const maxWidth = canvas.width - padding * 2;
            const maxHeight = canvas.height - padding * 2;

            let drawWidth = img.width;
            let drawHeight = img.height;

            const scaleX = maxWidth / drawWidth;
            const scaleY = maxHeight / drawHeight;
            const scale = Math.min(scaleX, scaleY, 2.5);

            drawWidth *= scale;
            drawHeight *= scale;

            const x = (canvas.width - drawWidth) / 2;
            const y = (canvas.height - drawHeight) / 2;

            ctx.drawImage(img, x, y, drawWidth, drawHeight);

            // Download
            const link = document.createElement("a");
            link.download = `${seriesId}-day${day}-frame${i + 1}-${frame.title.replace(/\s+/g, "-")}.png`;
            link.href = canvas.toDataURL("image/png");
            link.click();

            URL.revokeObjectURL(url);
            resolve();
          };
          img.src = url;
        });

        // Small delay between downloads
        await new Promise((r) => setTimeout(r, 300));
      }
    } catch (error) {
      console.error("Download failed:", error);
    } finally {
      setDownloading(false);
    }
  }, [frames, downloading, seriesId, day]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" && currentIndex > 0) {
        setCurrentIndex(currentIndex - 1);
      } else if (e.key === "ArrowRight" && currentIndex < frames.length - 1) {
        setCurrentIndex(currentIndex + 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex, frames.length]);

  if (frames.length === 0) {
    return (
      <div className="text-center py-12 text-zinc-500">
        No frames available
      </div>
    );
  }

  const currentFrame = frames[currentIndex];

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-zinc-400">
          Frame {currentIndex + 1} of {frames.length}: {currentFrame.title}
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={handleDownloadAll}
            disabled={downloading}
          >
            <Download className="h-4 w-4 mr-2" />
            {downloading ? "Downloading..." : "Download All"}
          </Button>
          <Button asChild variant="outline">
            <Link href={`/present/${seriesId}/${day}`}>
              <Maximize2 className="h-4 w-4 mr-2" />
              Fullscreen
            </Link>
          </Button>
        </div>
      </div>

      {/* Diagram */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6 min-h-[400px] flex items-center justify-center">
        <MermaidDiagram chart={currentFrame.mermaidCode} className="w-full" />
      </div>

      {/* Navigation */}
      <FrameNavigator
        frames={frames}
        currentIndex={currentIndex}
        onChange={setCurrentIndex}
        showVoiceover={true}
      />
    </div>
  );
}
