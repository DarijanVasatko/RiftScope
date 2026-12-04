import { NextRequest } from "next/server";
import { REGIONS, DEFAULT_ROUTING, riotFetch, riotError } from "@/lib/riot";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const gameName = searchParams.get("gameName");
  const tagLine = searchParams.get("tagLine");
  const region = searchParams.get("region") || DEFAULT_ROUTING;

  if (!gameName || !tagLine) {
    return Response.json({ error: "gameName and tagLine required" }, { status: 400 });
  }

  try {
    const base = REGIONS[region] || REGIONS[DEFAULT_ROUTING] || REGIONS.europe;
    const url = `${base}/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(gameName)}/${encodeURIComponent(tagLine)}`;
    const data = await riotFetch(url);
    return Response.json(data);
  } catch (e) {
    return riotError(e);
  }
}