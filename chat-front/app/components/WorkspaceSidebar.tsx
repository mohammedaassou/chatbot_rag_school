import Image from "next/image";
import type { DocumentInfo } from "./IngestPanel";

type Tab = "chat" | "ingest";

interface WorkspaceSidebarProps {
  tab: Tab;
  documents: DocumentInfo[];
  loadingDocs: boolean;
  ingesting: boolean;
  onTabChange: (tab: Tab) => void;
  onOpenIngest: () => void;
  onUpload: () => void;
  onIngest: () => void;
}

function formatDocumentName(name: string): string {
  return name.replace(/\.pdf$/i, "").replace(/_/g, " ");
}

export function WorkspaceSidebar({
  tab,
  documents,
  loadingDocs,
  ingesting,
  onTabChange,
  onOpenIngest,
  onUpload,
  onIngest,
}: WorkspaceSidebarProps) {
  return (
    <aside className="hidden lg:flex lg:w-72 xl:w-80 shrink-0 flex-col bg-white border-r border-slate-200 h-full">
      {/* Brand Lockup */}
      <div className="px-5 py-4 border-b border-slate-200">
        <div className="relative h-10 w-40">
          <Image
            src="/mundia-logo.png"
            alt="Université Mundiapolis"
            fill
            className="object-contain object-left"
            priority
          />
        </div>
        <div className="mt-3 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-900 tracking-tight">
              Portail Documentaire
            </p>
            <p className="text-[11px] text-slate-500">
              Assistant RAG · Scolarité
            </p>
          </div>
          <span
            className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 border border-slate-200 px-2.5 py-0.5 text-[11px] font-medium text-slate-700"
            title="Statut de la base documentaire"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
            Actif
          </span>
        </div>
      </div>

      {/* Primary Workspace Navigation */}
      <div className="px-3 py-4 border-b border-slate-100">
        <p className="px-2.5 mb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
          Espace de travail
        </p>
        <nav aria-label="Navigation principale" className="space-y-1">
          <button
            type="button"
            onClick={() => onTabChange("chat")}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-slate-900 ${
              tab === "chat"
                ? "bg-slate-900 text-white shadow-xs"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-4 w-4 shrink-0"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8 10h8M8 14h5m-9 6 2.7-2.7A2 2 0 0 1 8.1 17H19a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12.6a1.4 1.4 0 0 0 1 1.4Z"
                />
              </svg>
              <span>Consultation</span>
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenIngest}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-slate-900 ${
              tab === "ingest"
                ? "bg-slate-900 text-white shadow-xs"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-4 w-4 shrink-0"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 7v10c0 1.7 3.6 3 8 3s8-1.3 8-3V7M4 7c0 1.7 3.6 3 8 3s8-1.3 8-3M4 7c0-1.7 3.6-3 8-3s8 1.3 8 3m-16 5c0 1.7 3.6 3 8 3s8-1.3 8-3"
                />
              </svg>
              <span>Vectorisation</span>
            </span>
            <span
              className={`font-mono text-[11px] tabular-nums px-1.5 py-0.5 rounded-md ${
                tab === "ingest"
                  ? "bg-slate-800 text-slate-200"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              {documents.length}
            </span>
          </button>
        </nav>
      </div>

      {/* Live Indexed Sources Corpus */}
      <div className="flex-1 min-h-0 flex flex-col px-3 py-4">
        <div className="px-2.5 mb-2.5 flex items-center justify-between">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Sources indexées
          </p>
          <button
            type="button"
            onClick={onUpload}
            className="text-[11px] font-medium text-slate-600 hover:text-slate-900 transition-colors flex items-center gap-1"
            title="Ajouter un fichier PDF"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-3.5 w-3.5"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12h14" />
            </svg>
            Ajouter
          </button>
        </div>

        <div className="flex-1 overflow-y-auto pr-1 space-y-1">
          {loadingDocs ? (
            <div className="px-2.5 py-4 space-y-2.5">
              <div className="h-9 rounded-lg bg-slate-100 animate-pulse" />
              <div className="h-9 rounded-lg bg-slate-100 animate-pulse" />
              <div className="h-9 rounded-lg bg-slate-100 animate-pulse" />
            </div>
          ) : documents.length === 0 ? (
            <div className="mx-1 rounded-lg border border-dashed border-slate-200 bg-slate-50 px-3 py-4 text-center">
              <p className="text-xs font-medium text-slate-700">Aucune source PDF</p>
              <p className="mt-1 text-[11px] text-slate-500">
                Importez un document pour alimenter l&apos;assistant.
              </p>
            </div>
          ) : (
            documents.map((doc) => (
              <button
                key={doc.name}
                type="button"
                onClick={onOpenIngest}
                className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-colors flex items-center gap-2.5 group"
                title={doc.name}
              >
                <span className="shrink-0 font-mono text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
                  PDF
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-slate-700 group-hover:text-slate-900 truncate">
                    {formatDocumentName(doc.name)}
                  </p>
                  <p className="text-[11px] text-slate-400 font-mono tabular-nums">
                    {doc.size_kb} Ko
                  </p>
                </div>
              </button>
            ))
          )}
        </div>

        {documents.length > 0 && (
          <div className="pt-3 mt-2 border-t border-slate-100 px-1">
            <button
              type="button"
              onClick={onIngest}
              disabled={ingesting}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700 hover:text-slate-900 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {ingesting ? (
                <>
                  <span className="w-3 h-3 border-2 border-slate-600 border-t-transparent rounded-full animate-spin" />
                  <span>Indexation en cours...</span>
                </>
              ) : (
                <>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 4v5h5M20 20v-5h-5M5.6 15A7.5 7.5 0 0 0 19 14.5M18.4 9A7.5 7.5 0 0 0 5 9.5"
                    />
                  </svg>
                  <span>Réindexer le corpus</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Institutional Footer */}
      <div className="px-5 py-3 border-t border-slate-200 bg-slate-50/70">
        <p className="text-[11px] font-medium text-slate-600">
          Université Mundiapolis
        </p>
        <p className="text-[10px] text-slate-400">
          Direction des études · RAG Scolarité
        </p>
      </div>
    </aside>
  );
}
