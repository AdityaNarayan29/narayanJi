import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { DayContent, DayFrontmatter, Frame, Series, SeriesData, Config } from "./types";

const contentDirectory = path.join(process.cwd(), "content");

export function getSeriesData(): SeriesData {
  const filePath = path.join(contentDirectory, "series.json");
  const fileContents = fs.readFileSync(filePath, "utf8");
  return JSON.parse(fileContents) as SeriesData;
}

export function getConfig(): Config {
  const filePath = path.join(contentDirectory, "config.json");
  const fileContents = fs.readFileSync(filePath, "utf8");
  return JSON.parse(fileContents) as Config;
}

export function getAllSeries(): Series[] {
  return getSeriesData().series.sort((a, b) => a.order - b.order);
}

export function getSeriesById(id: string): Series | undefined {
  return getAllSeries().find((s) => s.id === id);
}

export function getDayContent(seriesId: string, day: number): DayContent | null {
  const filePath = path.join(contentDirectory, seriesId, `day-${day}.mdx`);

  if (!fs.existsSync(filePath)) {
    return null;
  }

  const fileContents = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(fileContents);
  const frontmatter = data as DayFrontmatter;

  // Parse script
  const scriptMatch = content.match(/<Script>([\s\S]*?)<\/Script>/);
  const script = scriptMatch ? scriptMatch[1].trim() : "";

  // Parse frames
  const framesMatch = content.match(/<Frames>([\s\S]*?)<\/Frames>/);
  const frames: Frame[] = [];

  if (framesMatch) {
    const framesContent = framesMatch[1];
    const frameRegex = /<Frame title="([^"]*)" voiceover="([^"]*)">\s*```mermaid\s*([\s\S]*?)```\s*<\/Frame>/g;
    let match;

    while ((match = frameRegex.exec(framesContent)) !== null) {
      frames.push({
        title: match[1],
        voiceover: match[2],
        mermaidCode: match[3].trim(),
      });
    }
  }

  // Parse social
  const reelMatch = content.match(/<Reel>([\s\S]*?)<\/Reel>/);
  const youtubeTitleMatch = content.match(/<YouTubeTitle>([\s\S]*?)<\/YouTubeTitle>/);
  const youtubeDescMatch = content.match(/<YouTubeDescription>([\s\S]*?)<\/YouTubeDescription>/);

  const social = {
    reel: reelMatch ? reelMatch[1].trim() : "",
    youtubeTitle: youtubeTitleMatch ? youtubeTitleMatch[1].trim() : "",
    youtubeDescription: youtubeDescMatch ? youtubeDescMatch[1].trim() : "",
  };

  // Parse revision
  const revisionMatch = content.match(/<Revision>([\s\S]*?)<\/Revision>/);
  const revision = revisionMatch ? revisionMatch[1].trim() : "";

  // Parse timing
  const timingMatch = content.match(/<Timing>([\s\S]*?)<\/Timing>/);
  const timing = timingMatch ? timingMatch[1].trim() : "";

  return {
    frontmatter,
    script,
    frames,
    social,
    revision,
    timing,
    rawContent: content,
  };
}

export function getAllDaysForSeries(seriesId: string): DayContent[] {
  const series = getSeriesById(seriesId);
  if (!series) return [];

  const days: DayContent[] = [];
  for (let i = 1; i <= series.totalDays; i++) {
    const day = getDayContent(seriesId, i);
    if (day) {
      days.push(day);
    }
  }
  return days;
}

export function getDayStatuses(seriesId: string, totalDays: number): (DayFrontmatter | null)[] {
  const statuses: (DayFrontmatter | null)[] = [];
  for (let i = 1; i <= totalDays; i++) {
    const day = getDayContent(seriesId, i);
    statuses.push(day ? day.frontmatter : null);
  }
  return statuses;
}

export function getTodaysVideo(): { series: Series; day: number; content: DayContent } | null {
  const allSeries = getAllSeries();

  for (const series of allSeries) {
    for (let i = 1; i <= series.totalDays; i++) {
      const day = getDayContent(series.id, i);
      if (day && day.frontmatter.status !== "posted") {
        return { series, day: i, content: day };
      }
    }
  }

  return null;
}

export function getStreak(): number {
  const allSeries = getAllSeries();
  let streak = 0;
  const today = new Date();

  // Collect all posted videos with dates
  const postedVideos: Date[] = [];

  for (const series of allSeries) {
    for (let i = 1; i <= series.totalDays; i++) {
      const day = getDayContent(series.id, i);
      if (day && day.frontmatter.status === "posted" && day.frontmatter.publishedDate) {
        postedVideos.push(new Date(day.frontmatter.publishedDate));
      }
    }
  }

  // Sort by date descending
  postedVideos.sort((a, b) => b.getTime() - a.getTime());

  // Calculate streak
  if (postedVideos.length === 0) return 0;

  let currentDate = today;
  for (const postDate of postedVideos) {
    const diffDays = Math.floor((currentDate.getTime() - postDate.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays <= 1) {
      streak++;
      currentDate = postDate;
    } else {
      break;
    }
  }

  return streak;
}
