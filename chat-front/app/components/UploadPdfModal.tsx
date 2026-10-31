import type { ChangeEvent } from "react";

interface UploadPdfModalProps {
  open: boolean;
  uploading: boolean;
  error: string | null;
  onClose: () => void;
  onUpload: (event: ChangeEvent<HTMLInputElement>) => void;
}

export function UploadPdfModal({ open, uploading, error, onClose, onUpload }: UploadPdfModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/40 p-4"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !uploading) onClose();
      }}
    >
      <div role="dialog" aria-modal="true" aria-labelledby="upload-title" className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-800" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.8">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M5 14.5v3A2.5 2.5 0 007.5 20h9a2.5 2.5 0 002.5-2.5v-3" />
          </svg>
        </div>
        <h2 id="upload-title" className="text-center text-lg font-bold text-slate-900">Ajouter un document PDF</h2>
        <p className="mt-1 text-center text-sm text-slate-500">Le fichier sera enregistré dans les documents disponibles pour la vectorisation.</p>
        <label className="mt-5 flex cursor-pointer flex-col items-center rounded-xl border border-dashed border-slate-300 px-5 py-7 text-center hover:border-slate-500 hover:bg-slate-50">
          <span className="text-sm font-semibold text-slate-800">{uploading ? "Envoi en cours..." : "Choisir un fichier PDF"}</span>
          <span className="mt-1 text-xs text-slate-500">Format PDF uniquement</span>
          <input type="file" accept="application/pdf,.pdf" className="sr-only" onChange={onUpload} disabled={uploading} />
        </label>
        {error && <p role="alert" className="mt-3 text-sm text-rose-700">{error}</p>}
        <div className="mt-5 flex justify-end">
          <button onClick={onClose} disabled={uploading} className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 disabled:opacity-50">Annuler</button>
        </div>
      </div>
    </div>
  );
}
