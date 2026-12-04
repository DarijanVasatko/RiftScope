import Link from "next/link";
import { Activity, ArrowLeft } from "lucide-react";

export default function LiveMatchPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col items-center text-center">
      <div className="w-14 h-14 rounded-2xl bg-[#181E26] border border-[#4B99C2]/40 flex items-center justify-center text-[#4B99C2] shadow-[0_0_20px_rgba(75,153,194,0.2)] mb-4">
        <Activity className="w-7 h-7" />
      </div>
      <h1 className="text-3xl font-extrabold tracking-tight text-[#F0E6D2] mb-2">
        Live Match Spectator
      </h1>
      <p className="text-sm text-[#A0A8B6] max-w-md mb-8">
        Search for an active summoner in the top bar to inspect live game runepages, enemy win rates, and current match telemetry.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#181E26] border border-[#232B36] hover:border-[#4B99C2] text-xs font-semibold text-[#F0E6D2] transition-colors"
      >
        <ArrowLeft className="w-4 h-4 text-[#4B99C2]" />
        Back to Player Search
      </Link>
    </div>
  );
}
