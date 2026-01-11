"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { Navbar } from "@/components/shared/Navbar";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CopyButton } from "@/components/shared/CopyButton";
import { StatusDropdown } from "@/components/day-page/StatusDropdown";
import { ScriptTab } from "@/components/day-page/ScriptTab";
import { FramesTab } from "@/components/day-page/FramesTab";
import { SocialTab } from "@/components/day-page/SocialTab";
import { RevisionTab } from "@/components/day-page/RevisionTab";
import { TimingTable } from "@/components/day-page/TimingTable";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import type { DayContent, Series, Status } from "@/lib/types";

export default function DayPage() {
  const params = useParams();
  const seriesId = params.series as string;
  const dayNum = parseInt(params.day as string, 10);

  const [content, setContent] = useState<DayContent | null>(null);
  const [series, setSeries] = useState<Series | null>(null);
  const [loading, setLoading] = useState(true);

  // Status persistence
  const storageKey = `status-${seriesId}-${dayNum}`;
  const [localStatus, setLocalStatus] = useLocalStorage<Status | null>(storageKey, null);

  useEffect(() => {
    async function fetchData() {
      try {
        const [contentRes, seriesRes] = await Promise.all([
          fetch(`/api/content/${seriesId}/${dayNum}`),
          fetch(`/api/series/${seriesId}`),
        ]);

        if (contentRes.ok) {
          const contentData = await contentRes.json();
          setContent(contentData);
        }

        if (seriesRes.ok) {
          const seriesData = await seriesRes.json();
          setSeries(seriesData);
        }
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [seriesId, dayNum]);

  const handleStatusChange = (newStatus: Status) => {
    setLocalStatus(newStatus);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="text-zinc-400">Loading...</div>
      </div>
    );
  }

  if (!content || !series) {
    return (
      <div className="min-h-screen bg-zinc-950">
        <Navbar showBack title={`Day ${dayNum}`} />
        <div className="container mx-auto px-4 py-12 text-center">
          <h1 className="text-2xl font-bold text-zinc-100 mb-4">Content Not Found</h1>
          <p className="text-zinc-400 mb-6">This day hasn&apos;t been written yet.</p>
          <Button asChild>
            <Link href="/">Back to Dashboard</Link>
          </Button>
        </div>
      </div>
    );
  }

  const currentStatus = localStatus || content.frontmatter.status;
  const hasPrevDay = dayNum > 1;
  const hasNextDay = dayNum < series.totalDays;

  return (
    <div className="min-h-screen bg-zinc-950">
      <Navbar showBack title={`${series.title} Day ${dayNum}`} />

      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <h1 className="text-xl font-bold text-zinc-100">{content.frontmatter.title}</h1>
          <div className="flex items-center gap-2">
            <StatusDropdown currentStatus={currentStatus} onChange={handleStatusChange} />
            <Button asChild variant="default" className="bg-amber-500 hover:bg-amber-600 text-black">
              <Link href={`/present/${seriesId}/${dayNum}`}>
                <Play className="h-4 w-4 mr-2" />
                Present
              </Link>
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="script" className="w-full">
          <TabsList className="bg-zinc-900 border border-zinc-800">
            <TabsTrigger value="script">Script</TabsTrigger>
            <TabsTrigger value="frames">Frames</TabsTrigger>
            <TabsTrigger value="social">Social</TabsTrigger>
            <TabsTrigger value="revision">Revision</TabsTrigger>
          </TabsList>

          <TabsContent value="script" className="mt-6">
            <ScriptTab script={content.script} seriesId={seriesId} day={dayNum} />
          </TabsContent>

          <TabsContent value="frames" className="mt-6">
            <FramesTab frames={content.frames} seriesId={seriesId} day={dayNum} />
          </TabsContent>

          <TabsContent value="social" className="mt-6">
            <SocialTab social={content.social} />
          </TabsContent>

          <TabsContent value="revision" className="mt-6">
            <RevisionTab revision={content.revision} title={content.frontmatter.title} />
          </TabsContent>
        </Tabs>

        {/* Meta Info */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-zinc-400">Thumbnail</span>
            <div className="flex items-center gap-2">
              <span className="text-zinc-100">{content.frontmatter.thumbnailText}</span>
              <CopyButton text={content.frontmatter.thumbnailText} />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-zinc-400">Duration</span>
            <span className="text-zinc-100">{content.frontmatter.duration}</span>
          </div>
        </div>

        {/* Timing Table */}
        {content.timing && (
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-zinc-400">Timing</h3>
            <TimingTable timing={content.timing} />
          </div>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between pt-4 border-t border-zinc-800">
          {hasPrevDay ? (
            <Button asChild variant="ghost">
              <Link href={`/${seriesId}/${dayNum - 1}`}>
                <ChevronLeft className="h-4 w-4 mr-2" />
                Day {dayNum - 1}
              </Link>
            </Button>
          ) : (
            <div />
          )}

          {hasNextDay && (
            <Button asChild variant="ghost">
              <Link href={`/${seriesId}/${dayNum + 1}`}>
                Day {dayNum + 1}
                <ChevronRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          )}
        </div>
      </main>
    </div>
  );
}
