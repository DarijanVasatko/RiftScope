import { NextRequest } from "next/server";
import { REGIONS, DEFAULT_ROUTING, riotFetch, riotError } from "@/lib/riot";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const matchId = searchParams.get("matchId");
  const region = searchParams.get("region") || DEFAULT_ROUTING;

  if (!matchId) return Response.json({ error: "matchId required" }, { status: 400 });

  try {
    const base = REGIONS[region] || REGIONS[DEFAULT_ROUTING] || REGIONS.europe;
    const data = await riotFetch(`${base}/lol/match/v5/matches/${matchId}`);
    return Response.json(data);
  } catch (e) {
    return riotError(e);
  }
}