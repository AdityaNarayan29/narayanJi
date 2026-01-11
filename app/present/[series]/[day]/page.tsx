"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState, useCallback } from "react";
import mermaid from "mermaid";
import { FullscreenFrame } from "@/components/presentation/FullscreenFrame";
import { FrameControls } from "@/components/presentation/FrameControls";
import type { DayContent } from "@/lib/types";

// Convert horizontal flowcharts to vertical for social media format
function convertToVertical(chart: string): string {
  let converted = chart.replace(/graph\s+LR/gi, "graph TD");
  converted = converted.replace(/graph\s+RL/gi, "graph TD");
  converted = converted.replace(/flowchart\s+LR/gi, "flowchart TD");
  converted = converted.replace(/flowchart\s+RL/gi, "flowchart TD");
  return converted;
}

export default function PresentationPage() {
  const params = useParams();
  const router = useRouter();
  const seriesId = params.series as string;
  const dayNum = parseInt(params.day as string, 10);

  const [content, setContent] = useState<DayContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [downloading, setDownloading] = useState(false);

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

  const goToNext = useCallback(() => {
    if (content && currentIndex < content.frames.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  }, [content, currentIndex]);

  const goToPrev = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  }, [currentIndex]);

  const handleClose = useCallback(() => {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    }
    router.back();
  }, [router]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  }, []);

  // Download all frames as PNGs
  const handleDownloadAll = useCallback(async () => {
    if (!content || downloading) return;

    setDownloading(true);

    try {
      for (let i = 0; i < content.frames.length; i++) {
        const frame = content.frames[i];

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
            link.download = `${seriesId}-day${dayNum}-frame${i + 1}-${frame.title.replace(/\s+/g, "-")}.png`;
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
  }, [content, downloading, seriesId, dayNum]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowRight":
        case " ":
          e.preventDefault();
          goToNext();
          break;
        case "ArrowLeft":
          e.preventDefault();
          goToPrev();
          break;
        case "Escape":
          handleClose();
          break;
        case "f":
          toggleFullscreen();
          break;
        case "d":
          handleDownloadAll();
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goToNext, goToPrev, handleClose, toggleFullscreen, handleDownloadAll]);

  // Touch/swipe support
  useEffect(() => {
    let touchStartX = 0;

    const handleTouchStart = (e: TouchEvent) => {
      touchStartX = e.touches[0].clientX;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      const touchEndX = e.changedTouches[0].clientX;
      const diff = touchStartX - touchEndX;

      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          goToNext();
        } else {
          goToPrev();
        }
      }
    };

    window.addEventListener("touchstart", handleTouchStart);
    window.addEventListener("touchend", handleTouchEnd);

    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [goToNext, goToPrev]);

  // Auto-hide controls
  useEffect(() => {
    let timeout: NodeJS.Timeout;

    const handleMouseMove = () => {
      setControlsVisible(true);
      clearTimeout(timeout);
      timeout = setTimeout(() => setControlsVisible(false), 3000);
    };

    const handleClick = () => {
      setControlsVisible((prev) => !prev);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("click", handleClick);

    // Initial hide
    timeout = setTimeout(() => setControlsVisible(false), 3000);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("click", handleClick);
      clearTimeout(timeout);
    };
  }, []);

  // Fullscreen change listener
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-zinc-400">Loading...</div>
      </div>
    );
  }

  if (!content || content.frames.length === 0) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-zinc-400">No frames available</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black flex flex-col cursor-none">
      {/* Current Frame */}
      <FullscreenFrame frame={content.frames[currentIndex]} />

      {/* Controls */}
      <FrameControls
        currentIndex={currentIndex}
        totalFrames={content.frames.length}
        onPrev={goToPrev}
        onNext={goToNext}
        onClose={handleClose}
        onDownloadAll={handleDownloadAll}
        visible={controlsVisible}
      />

      {/* Fullscreen hint */}
      {controlsVisible && !isFullscreen && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 text-zinc-500 text-sm">
          Press F for fullscreen, D to download all
        </div>
      )}

      {/* Download progress */}
      {downloading && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black/80 px-6 py-4 rounded-lg">
          <div className="text-white">Downloading frames...</div>
        </div>
      )}
    </div>
  );
}
