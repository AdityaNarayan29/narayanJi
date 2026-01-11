import { NextRequest, NextResponse } from "next/server";
import { getSeriesById } from "@/lib/content";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const series = getSeriesById(id);

  if (!series) {
    return NextResponse.json({ error: "Series not found" }, { status: 404 });
  }

  return NextResponse.json(series);
}
