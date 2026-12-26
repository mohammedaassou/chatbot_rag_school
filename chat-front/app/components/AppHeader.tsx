import Image from "next/image";

type Tab = "chat" | "ingest";

interface AppHeaderProps {
  tab: Tab;
  documentCount: number;
  onTabChange: (tab: Tab) => void;
  onOpenIngest: () => void;
}

export function AppHeader({ tab, documentCount, onTabChange, onOpenIngest }: AppHeaderProps) {
  return (
    <header className="lg:hidden sticky top-0 z-20 bg-white border-b border-slate-200 shrink-0">
      <div className="px-4 py-2.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="relative h-9 w-32 sm:w-36 shrink-0">
            <Image
              src="/mundia-logo.png"
              alt="Université Mundiapolis"
              fill
              className="object-contain object-left"
              priority
            />
          </div>
          <div className="hidden sm:block border-l border-slate-200 pl-3 min-w-0">
            <span className="text-xs font-semibold text-slate-800 block leading-tight truncate">
              Portail Documentaire
            </span>
            <span className="text-[11px] text-slate-500 block truncate">
              Règlements &amp; Scolarité
            </span>
          </div>
        </div>
        <nav aria-label="Navigation mobile" className="flex items-center bg-slate-100 p-1 rounded-lg shrink-0">
          <button
            type="button"
            onClick={() => onTabChange("chat")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
              tab === "chat"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            Consultation
          </button>
          <button
            type="button"
            onClick={onOpenIngest}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors flex items-center gap-1.5 ${
              tab === "ingest"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <span>Sources</span>
            {documentCount > 0 && (
              <span className="bg-slate-200 text-slate-700 font-mono text-[10px] font-bold px-1.5 py-0.5 rounded-full tabular-nums">
                {documentCount}
              </span>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
