import Link from "next/link";
import { Swords, ArrowLeft } from "lucide-react";

export default function ChampionsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col items-center text-center">
      <div className="w-14 h-14 rounded-2xl bg-[#181E26] border border-[#C4A15B]/40 flex items-center justify-center text-[#C4A15B] shadow-[0_0_20px_rgba(196,161,91,0.2)] mb-4">
        <Swords className="w-7 h-7" />
      </div>
      <h1 className="text-3xl font-extrabold tracking-tight text-[#F0E6D2] mb-2">
        Champion Analytics
      </h1>
      <p className="text-sm text-[#A0A8B6] max-w-md mb-8">
        Detailed tier lists, champion win rates, pick/ban frequencies, and matchup counters across all skill tiers are coming in Phase 2.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#181E26] border border-[#232B36] hover:border-[#C4A15B] text-xs font-semibold text-[#F0E6D2] transition-colors"
      >
        <ArrowLeft className="w-4 h-4 text-[#C4A15B]" />
        Back to Player Search
      </Link>
    </div>
  );
}
