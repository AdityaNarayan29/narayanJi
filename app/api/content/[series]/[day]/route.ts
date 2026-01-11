import { NextRequest, NextResponse } from "next/server";
import { getDayContent } from "@/lib/content";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ series: string; day: string }> }
) {
  const { series, day } = await params;
  const dayNum = parseInt(day, 10);

  const content = getDayContent(series, dayNum);

  if (!content) {
    return NextResponse.json({ error: "Content not found" }, { status: 404 });
  }

  return NextResponse.json(content);
}
