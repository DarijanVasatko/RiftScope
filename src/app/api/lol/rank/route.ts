import { NextRequest } from "next/server";
import { PLATFORMS, DEFAULT_REGION, riotFetch, riotError } from "@/lib/riot";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const summonerId = searchParams.get("summonerId");
  const platform = searchParams.get("platform") || DEFAULT_REGION;

  if (!summonerId) return Response.json({ error: "summonerId required" }, { status: 400 });

  try {
    const base = PLATFORMS[platform] || PLATFORMS[DEFAULT_REGION] || PLATFORMS.eun1;
    const data = await riotFetch(`${base}/lol/league/v4/entries/by-summoner/${summonerId}`);
    return Response.json(data);
  } catch (e) {
    return riotError(e);
  }
}