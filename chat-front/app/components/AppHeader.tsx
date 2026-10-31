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
    <header className="sticky top-0 z-20 bg-white border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative h-11 w-36 sm:w-44">
            <Image src="/mundia-logo.png" alt="Université Mundiapolis" fill className="object-contain object-left" priority />
          </div>
          <div className="hidden sm:block border-l border-slate-200 pl-4">
            <span className="text-sm font-semibold text-slate-800 block leading-tight">Portail Documentaire</span>
            <span className="text-xs text-slate-500">Règlements & Scolarité</span>
          </div>
        </div>
        <nav aria-label="Navigation principale" className="flex items-center bg-slate-100 p-1 rounded-lg">
          <button
            onClick={() => onTabChange("chat")}
            className={`px-4 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-md transition-colors ${tab === "chat" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-900"}`}
          >
            Consultation
          </button>
          <button
            onClick={onOpenIngest}
            className={`px-4 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-md transition-colors flex items-center gap-1.5 ${tab === "ingest" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-900"}`}
          >
            <span>Vectorisation</span>
            {documentCount > 0 && <span className="bg-slate-200 text-slate-700 text-[10px] font-bold px-1.5 py-0.2 rounded-full">{documentCount}</span>}
          </button>
        </nav>
      </div>
    </header>
  );
}

export function AppFooter() {
  return <footer className="text-center py-3 text-xs text-slate-400 border-t border-slate-200 bg-white">Université Mundiapolis · Direction des études</footer>;
}
