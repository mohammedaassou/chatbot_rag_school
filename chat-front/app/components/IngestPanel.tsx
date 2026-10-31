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

export function IngestPanel({ documents, loading, ingesting, status, onRefresh, onIngest, onUpload, onOpenChat }: IngestPanelProps) {
  return (
    <div className="space-y-6">
      <section className="bg-white rounded-xl p-6 border border-slate-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-lg font-bold text-slate-900">Vectorisation des Documents</h1>
            <p className="text-sm text-slate-600 mt-1">Indexation des fichiers PDF pour alimenter la base de connaissances documentaire.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button onClick={onUpload} className="px-3 py-2 text-xs font-semibold text-slate-700 border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors">Ajouter un PDF</button>
            <button onClick={onRefresh} disabled={loading || ingesting} className="px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors disabled:opacity-50">
              {loading ? "Actualisation..." : "Actualiser"}
            </button>
            <button onClick={onIngest} disabled={ingesting || documents.length === 0} className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2">
              {ingesting && <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />}
              <span>{ingesting ? "Indexation en cours..." : "Lancer l'indexation"}</span>
            </button>
          </div>
        </div>
        {status && (
          <div className={`mt-4 p-4 rounded-lg text-sm border ${status.type === "success" ? "bg-emerald-50 text-emerald-900 border-emerald-200" : status.type === "error" ? "bg-rose-50 text-rose-900 border-rose-200" : "bg-slate-50 text-slate-800 border-slate-200"}`}>
            <div className="flex items-start justify-between">
              <p className="font-medium">{status.message}</p>
              {status.type === "success" && <button onClick={onOpenChat} className="text-xs font-semibold text-emerald-800 underline hover:no-underline ml-4">Ouvrir la consultation</button>}
            </div>
          </div>
        )}
      </section>

      <section className="bg-white rounded-xl p-6 border border-slate-200">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-700">Documents répertoriés</h2>
          <span className="text-xs font-medium text-slate-500">{documents.length} document{documents.length > 1 ? "s" : ""} au total</span>
        </div>
        {loading ? (
          <div className="py-12 text-center text-slate-500 text-sm flex items-center justify-center gap-2"><span className="w-4 h-4 border-2 border-slate-400 border-t-transparent rounded-full animate-spin" /><span>Chargement des documents...</span></div>
        ) : documents.length === 0 ? (
          <div className="py-12 text-center text-slate-500 text-sm border border-dashed border-slate-200 rounded-lg"><p className="font-medium text-slate-700">Aucun fichier PDF trouvé</p><p className="text-xs text-slate-500 mt-1">Vérifiez le répertoire des documents sur le serveur.</p></div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {documents.map((doc) => (
              <li key={doc.name} className="py-3 px-2 flex items-center justify-between hover:bg-slate-50 rounded-md transition-colors">
                <div className="flex items-center gap-3 min-w-0"><span className="text-xs font-bold font-mono px-2 py-1 rounded bg-slate-100 text-slate-600">PDF</span><div className="min-w-0"><p className="text-sm font-medium text-slate-800 truncate">{doc.name}</p><p className="text-xs text-slate-500">{doc.size_kb} Ko</p></div></div>
                <span className="text-xs text-slate-400">Prêt</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
