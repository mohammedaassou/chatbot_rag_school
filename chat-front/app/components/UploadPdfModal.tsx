import { useEffect, type ChangeEvent } from "react";

interface UploadPdfModalProps {
  open: boolean;
  uploading: boolean;
  error: string | null;
  onClose: () => void;
  onUpload: (event: ChangeEvent<HTMLInputElement>) => void;
}

export function UploadPdfModal({ open, uploading, error, onClose, onUpload }: UploadPdfModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !uploading) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, uploading, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-[1px]"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !uploading) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="upload-title"
        className="relative w-full max-w-md rounded-2xl bg-white border border-slate-200 p-6 shadow-xl"
      >
        <button
          type="button"
          onClick={onClose}
          disabled={uploading}
          aria-label="Fermer la fenêtre"
          className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors disabled:opacity-50"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
          </svg>
        </button>

        <div
          className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-800 border border-slate-200"
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.8">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M5 14.5v3A2.5 2.5 0 0 0 7.5 20h9a2.5 2.5 0 0 0 2.5-2.5v-3"
            />
          </svg>
        </div>

        <h2 id="upload-title" className="text-center text-lg font-semibold text-slate-900">
          Ajouter un document PDF
        </h2>
        <p className="mt-1.5 text-center text-sm text-slate-500 leading-relaxed">
          Le fichier sera enregistré dans les sources disponibles pour la vectorisation.
        </p>

        <label className="mt-5 flex cursor-pointer flex-col items-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-8 text-center hover:border-slate-500 hover:bg-slate-100/70 transition-colors">
          <span className="text-sm font-semibold text-slate-800">
            {uploading ? "Envoi en cours..." : "Sélectionner un fichier PDF"}
          </span>
          <span className="mt-1 text-xs text-slate-500">Format .pdf uniquement</span>
          <input
            type="file"
            accept="application/pdf,.pdf"
            className="sr-only"
            onChange={onUpload}
            disabled={uploading}
          />
        </label>

        {error && (
          <p
            role="alert"
            className="mt-3 rounded-lg bg-rose-50 border border-rose-200 px-3 py-2 text-xs font-medium text-rose-700"
          >
            {error}
          </p>
        )}

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            disabled={uploading}
            className="rounded-lg px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors disabled:opacity-50"
          >
            Annuler
          </button>
        </div>
      </div>
    </div>
  );
}
