export interface DocumentInfo {
  name: string;
  size_kb: number;
}

export interface IngestStatus {
  type: "success" | "error" | "info";
  message: string;
}

interface IngestPanelProps {
  documents: DocumentInfo[];
  loading: boolean;
  ingesting: boolean;
  status: IngestStatus | null;
  onRefresh: () => void;
  onIngest: () => void;
  onUpload: () => void;
  onOpenChat: () => void;
}

function formatTotalSize(documents: DocumentInfo[]): string {
  const totalKb = documents.reduce((sum, doc) => sum + doc.size_kb, 0);
  if (totalKb >= 1024) {
    return `${(totalKb / 1024).toFixed(1)} Mo`;
  }
  return `${Math.round(totalKb)} Ko`;
}

export function IngestPanel({
  documents,
  loading,
  ingesting,
  status,
  onRefresh,
  onIngest,
  onUpload,
  onOpenChat,
}: IngestPanelProps) {
  return (
    <section className="flex-1 min-h-0 flex flex-col bg-slate-50">
      {/* Workspace Top Bar */}
      <div className="h-14 px-4 sm:px-6 bg-white border-b border-slate-200 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <h1 className="text-sm font-semibold text-slate-900 truncate">
            Base documentaire &amp; Vectorisation
          </h1>
          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-slate-100 border border-slate-200 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
            <span className="font-mono tabular-nums">{documents.length}</span>
            <span>fichier{documents.length > 1 ? "s" : ""}</span>
          </span>
        </div>

        <button
          type="button"
          onClick={onOpenChat}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors shrink-0"
        >
          <span>Retour au chat</span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="h-3.5 w-3.5"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
          </svg>
        </button>
      </div>

      {/* Scrollable Content Canvas */}
      <div className="flex-1 min-h-0 overflow-y-auto">
        <div className="max-w-4xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-8 space-y-6">
          {/* Header & Actions */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
                Vectorisation des documents
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Ajoutez des fichiers PDF et lancez l&apos;indexation pour mettre à jour la base RAG.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onUpload}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors shadow-2xs"
              >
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
                    d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M5 14.5v3A2.5 2.5 0 0 0 7.5 20h9a2.5 2.5 0 0 0 2.5-2.5v-3"
                  />
                </svg>
                <span>Ajouter un PDF</span>
              </button>
              <button
                type="button"
                onClick={onRefresh}
                disabled={loading || ingesting}
                className="px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors disabled:opacity-50"
              >
                {loading ? "Actualisation..." : "Actualiser"}
              </button>
              <button
                type="button"
                onClick={onIngest}
                disabled={ingesting || documents.length === 0}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-2xs"
              >
                {ingesting && (
                  <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                )}
                <span>{ingesting ? "Indexation en cours..." : "Lancer l'indexation"}</span>
              </button>
            </div>
          </div>

          {/* Status Feedback Banner */}
          {status && (
            <div
              role="status"
              className={`p-4 rounded-xl text-sm border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                status.type === "success"
                  ? "bg-emerald-50 text-emerald-900 border-emerald-200"
                  : status.type === "error"
                    ? "bg-rose-50 text-rose-900 border-rose-200"
                    : "bg-white text-slate-800 border-slate-200"
              }`}
            >
              <p className="font-medium">{status.message}</p>
              {status.type === "success" && (
                <button
                  type="button"
                  onClick={onOpenChat}
                  className="text-xs font-semibold text-emerald-800 underline hover:no-underline shrink-0 self-start sm:self-auto"
                >
                  Ouvrir la consultation
                </button>
              )}
            </div>
          )}

          {/* Corpus Summary Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Documents PDF
              </p>
              <p className="mt-2 text-2xl font-semibold text-slate-900 font-mono tabular-nums">
                {loading ? "—" : documents.length}
              </p>
              <p className="mt-1 text-xs text-slate-500">Sources détectées sur le serveur</p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Volume du corpus
              </p>
              <p className="mt-2 text-2xl font-semibold text-slate-900 font-mono tabular-nums">
                {loading ? "—" : formatTotalSize(documents)}
              </p>
              <p className="mt-1 text-xs text-slate-500">Taille cumulée des fichiers</p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Statut du pipeline
              </p>
              <div className="mt-2 flex items-center gap-2">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    ingesting
                      ? "bg-slate-600 animate-pulse"
                      : documents.length > 0
                        ? "bg-emerald-600"
                        : "bg-slate-300"
                  }`}
                />
                <p className="text-lg font-semibold text-slate-900">
                  {ingesting ? "Indexation..." : documents.length > 0 ? "Prêt" : "En attente"}
                </p>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                {ingesting
                  ? "Génération des embeddings en cours"
                  : "Vectorisation locale ChromaDB"}
              </p>
            </div>
          </div>

          {/* Documents Table Card */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                Documents répertoriés
              </h3>
              <span className="text-xs font-medium text-slate-500 font-mono tabular-nums">
                {documents.length} document{documents.length > 1 ? "s" : ""}
              </span>
            </div>

            {loading ? (
              <div className="py-14 text-center text-slate-500 text-sm flex items-center justify-center gap-2.5">
                <span className="w-4 h-4 border-2 border-slate-400 border-t-transparent rounded-full animate-spin" />
                <span>Chargement des documents...</span>
              </div>
            ) : documents.length === 0 ? (
              <div className="p-8 sm:p-12 text-center">
                <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M7 3h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"
                    />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 3v5h5" />
                  </svg>
                </div>
                <p className="text-sm font-semibold text-slate-800">Aucun fichier PDF trouvé</p>
                <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                  Importez un document PDF ou vérifiez le répertoire des sources sur le serveur.
                </p>
                <button
                  type="button"
                  onClick={onUpload}
                  className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold transition-colors"
                >
                  Ajouter un PDF
                </button>
              </div>
            ) : (
              <div>
                <div className="hidden sm:grid sm:grid-cols-[1fr_100px_100px] gap-4 px-5 py-2.5 bg-slate-50 border-b border-slate-100 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  <span>Document</span>
                  <span className="text-right">Taille</span>
                  <span className="text-right">Statut</span>
                </div>
                <ul className="divide-y divide-slate-100">
                  {documents.map((doc) => (
                    <li
                      key={doc.name}
                      className="px-5 py-3.5 grid grid-cols-1 sm:grid-cols-[1fr_100px_100px] items-center gap-2 sm:gap-4 hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="shrink-0 text-[10px] font-bold font-mono px-2 py-1 rounded-md bg-slate-100 text-slate-600 border border-slate-200">
                          PDF
                        </span>
                        <p className="text-sm font-medium text-slate-800 truncate" title={doc.name}>
                          {doc.name}
                        </p>
                      </div>
                      <div className="flex sm:block items-center justify-between pl-11 sm:pl-0">
                        <span className="text-xs font-mono tabular-nums text-slate-500 sm:block sm:text-right">
                          {doc.size_kb} Ko
                        </span>
                        <span className="sm:hidden inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-600">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                          Prêt
                        </span>
                      </div>
                      <div className="hidden sm:flex justify-end">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-700">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                          Prêt
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
