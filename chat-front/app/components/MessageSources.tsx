"use client";

import { useState } from "react";
import type { MessageSource } from "../hooks/useChatMessages";
import { PdfIcon } from "./PdfIcon";

interface MessageSourcesProps {
  sources: MessageSource[];
}

function formatSourceTitle(filename: string): string {
  return filename.replace(/\.pdf$/i, "").replace(/_/g, " ");
}

function formatPages(pages: number[]): string {
  if (pages.length === 0) return "";
  return pages.length === 1 ? `p. ${pages[0]}` : `p. ${pages.join(", ")}`;
}

export function MessageSources({ sources }: MessageSourcesProps) {
  const [selectedFile, setSelectedFile] = useState<string | null>(null);

  if (sources.length === 0) return null;

  const activeSource = sources.find((source) => source.file === selectedFile) ?? null;

  return (
    <div className="mt-4 pt-3 border-t border-slate-100">
      <div className="flex items-center justify-between gap-2 mb-2">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
          Sources consultées ({sources.length})
        </p>
        {activeSource && (
          <button
            type="button"
            onClick={() => setSelectedFile(null)}
            className="text-[11px] font-medium text-slate-400 hover:text-slate-700 transition-colors"
          >
            Masquer l&apos;extrait
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {sources.map((source) => {
          const isSelected = selectedFile === source.file;
          const pageLabel = formatPages(source.pages);
          return (
            <button
              key={source.file}
              type="button"
              onClick={() =>
                setSelectedFile((current) => (current === source.file ? null : source.file))
              }
              title={source.file}
              aria-expanded={isSelected}
              className={`group inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-left text-xs transition-colors max-w-full ${
                isSelected
                  ? "bg-slate-900 border-slate-900 text-white"
                  : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
              }`}
            >
              <PdfIcon className="h-5 w-5 shrink-0" />
              <span className="font-medium truncate max-w-[200px] sm:max-w-[240px]">
                {formatSourceTitle(source.file)}
              </span>
              {pageLabel && (
                <span
                  className={`shrink-0 font-mono text-[11px] tabular-nums ${
                    isSelected ? "text-slate-300" : "text-slate-400"
                  }`}
                >
                  {pageLabel}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {activeSource?.excerpt && (
        <div className="mt-2.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[11px] font-semibold text-slate-700 truncate">
              {activeSource.file}
            </span>
            {activeSource.pages.length > 0 && (
              <span className="text-[11px] font-mono text-slate-500 shrink-0 tabular-nums">
                {formatPages(activeSource.pages)}
              </span>
            )}
          </div>
          <p className="text-xs leading-relaxed text-slate-600">
            &ldquo;{activeSource.excerpt}
            {activeSource.excerpt.length >= 240 ? "…" : ""}&rdquo;
          </p>
        </div>
      )}
    </div>
  );
}
