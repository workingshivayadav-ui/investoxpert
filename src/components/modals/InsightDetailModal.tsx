"use client";

import { Sparkles } from "lucide-react";
import type { MarketInsight } from "@/types/homepage";

interface InsightDetailModalProps {
  insight: MarketInsight;
  onDiscuss: (subject: string) => void;
}

export function InsightDetailModal({
  insight,
  onDiscuss,
}: InsightDetailModalProps) {
  return (
    <div>
      <span className="inline-block rounded bg-[#E51A4B] px-3 py-1 text-xs font-medium text-white">
        {insight.tag}
      </span>
      <h3 className="mt-3 text-xl font-semibold text-neutral-900">
        {insight.title}
      </h3>
      <p className="mt-1 text-xs text-neutral-500">
        {insight.publicationName} • {insight.readTime}
      </p>
      <img
        src={insight.image}
        alt={insight.title}
        className="mt-4 h-48 w-full rounded-xl object-cover"
      />
      <p className="mt-4 text-sm leading-relaxed text-neutral-700">
        {insight.fullSummary}
      </p>
      <div className="mt-5 flex justify-end">
        <button
          type="button"
          onClick={() => onDiscuss(`Market Briefing: ${insight.title}`)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#E51A4B] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#c91440]"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Discuss With Research Desk
        </button>
      </div>
    </div>
  );
}
