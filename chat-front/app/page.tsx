"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

type Tab = "chat" | "ingest";

interface DocumentInfo {
  name: string;
  size_kb: number;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const SAMPLE_QUESTIONS = [
  "Quelles sont les conditions pour valider un semestre ?",
  "Quelle est la durée minimale et maximale du stage PFE ?",
  "Quand ont lieu les examens du premier et second semestre ?",
  "Quelles sont les conditions de mobilité internationale ?",
];

export default function Home() {
  const [tab, setTab] = useState<Tab>("chat");

  // Ingest tab states
  const [documents, setDocuments] = useState<DocumentInfo[]>([]);
  const [loadingDocs, setLoadingDocs] = useState(false);
  const [ingesting, setIngesting] = useState(false);
  const [ingestStatus, setIngestStatus] = useState<{
    type: "success" | "error" | "info";
    message: string;
  } | null>(null);

  // Chat tab states
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Bonjour. Je suis le service d'assistance documentaire de l'Université Mundiapolis. Vous pouvez poser vos questions concernant les règlements des études, les stages PFE, le calendrier académique et la scolarité.",
    },
  ]);
  const [question, setQuestion] = useState("");
  const [asking, setAsking] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, asking]);

  const fetchDocs = async () => {
    setLoadingDocs(true);
    setIngestStatus(null);
    try {
      const res = await fetch(`${API_URL}/docs`);
      if (!res.ok) throw new Error(`Code ${res.status}`);
      const data = await res.json();
      setDocuments(data.documents || []);
    } catch {
      setIngestStatus({
        type: "error",
        message: `Impossible de contacter le serveur à l'adresse ${API_URL}.`,
      });
    } finally {
      setLoadingDocs(false);
    }
  };

  useEffect(() => {
    fetchDocs();
  }, []);

  const handleIngest = async () => {
    setIngesting(true);
    setIngestStatus({
      type: "info",
      message: "Vectorisation des documents en cours. Veuillez patienter...",
    });
    try {
      const res = await fetch(`${API_URL}/ingest`, { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || `Code ${res.status}`);
      setIngestStatus({
        type: "success",
        message: data.message || `${documents.length} document(s) vectorisé(s) avec succès.`,
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Erreur inconnue";
      setIngestStatus({ type: "error", message: `Échec de la vectorisation: ${msg}` });
    } finally {
      setIngesting(false);
    }
  };

  const handleAsk = async (textToSend?: string) => {
    const q = (textToSend || question).trim();
    if (!q || asking) return;

    setChatError(null);
    setQuestion("");

    const updatedMessages: ChatMessage[] = [...messages, { role: "user", content: q }];
    setMessages(updatedMessages);
    setAsking(true);

    try {
      const history = updatedMessages
        .slice(1, -1)
        .slice(-4)
        .map((m) => ({ role: m.role, content: m.content }));

      const res = await fetch(`${API_URL}/ask`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q, history }),
      });

      if (!res.ok) throw new Error(`Code ${res.status}`);

      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.answer || "Aucune réponse formulée." },
      ]);
    } catch {
      setChatError("Une erreur est survenue lors de la communication avec le serveur.");
    } finally {
      setAsking(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative h-11 w-36 sm:w-44">
              <Image
                src="/mundia-logo.png"
                alt="Université Mundiapolis"
                fill
                className="object-contain object-left"
                priority
              />
            </div>
            <div className="hidden sm:block border-l border-slate-200 pl-4">
              <span className="text-sm font-semibold text-slate-800 block leading-tight">
                Portail Documentaire
              </span>
              <span className="text-xs text-slate-500">Règlements & Scolarité</span>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="flex items-center bg-slate-100 p-1 rounded-lg">
            <button
              onClick={() => setTab("chat")}
              className={`px-4 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-md transition-colors ${
                tab === "chat"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              Consultation
            </button>
            <button
              onClick={() => {
                setTab("ingest");
                fetchDocs();
              }}
              className={`px-4 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-md transition-colors flex items-center gap-1.5 ${
                tab === "ingest"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              <span>Vectorisation</span>
              {documents.length > 0 && (
                <span className="bg-slate-200 text-slate-700 text-[10px] font-bold px-1.5 py-0.2 rounded-full">
                  {documents.length}
                </span>
              )}
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto p-4 sm:p-6 flex flex-col">
        {/* TAB 1: INGEST / VECTORISATION */}
        {tab === "ingest" && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 border border-slate-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-lg font-bold text-slate-900">
                    Vectorisation des Documents
                  </h1>
                  <p className="text-sm text-slate-600 mt-1">
                    Indexation des fichiers PDF pour alimenter la base de connaissances documentaire.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={fetchDocs}
                    disabled={loadingDocs || ingesting}
                    className="px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors disabled:opacity-50"
                  >
                    {loadingDocs ? "Actualisation..." : "Actualiser"}
                  </button>
                  <button
                    onClick={handleIngest}
                    disabled={ingesting || documents.length === 0}
                    className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    {ingesting && (
                      <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    )}
                    <span>{ingesting ? "Indexation en cours..." : "Lancer l'indexation"}</span>
                  </button>
                </div>
              </div>

              {/* Status Banner */}
              {ingestStatus && (
                <div
                  className={`mt-4 p-4 rounded-lg text-sm border ${
                    ingestStatus.type === "success"
                      ? "bg-emerald-50 text-emerald-900 border-emerald-200"
                      : ingestStatus.type === "error"
                      ? "bg-rose-50 text-rose-900 border-rose-200"
                      : "bg-slate-50 text-slate-800 border-slate-200"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <p className="font-medium">{ingestStatus.message}</p>
                    {ingestStatus.type === "success" && (
                      <button
                        onClick={() => setTab("chat")}
                        className="text-xs font-semibold text-emerald-800 underline hover:no-underline ml-4"
                      >
                        Ouvrir la consultation
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Documents List */}
            <div className="bg-white rounded-xl p-6 border border-slate-200">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-700">
                  Documents répertoriés
                </h2>
                <span className="text-xs font-medium text-slate-500">
                  {documents.length} document{documents.length > 1 ? "s" : ""} au total
                </span>
              </div>

              {loadingDocs ? (
                <div className="py-12 text-center text-slate-500 text-sm flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-slate-400 border-t-transparent rounded-full animate-spin" />
                  <span>Chargement des documents...</span>
                </div>
              ) : documents.length === 0 ? (
                <div className="py-12 text-center text-slate-500 text-sm border border-dashed border-slate-200 rounded-lg">
                  <p className="font-medium text-slate-700">Aucun fichier PDF trouvé</p>
                  <p className="text-xs text-slate-500 mt-1">
                    Vérifiez le répertoire des documents sur le serveur.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-slate-100">
                  {documents.map((doc, idx) => (
                    <li
                      key={idx}
                      className="py-3 px-2 flex items-center justify-between hover:bg-slate-50 rounded-md transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-xs font-bold font-mono px-2 py-1 rounded bg-slate-100 text-slate-600">
                          PDF
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-slate-800 truncate">{doc.name}</p>
                          <p className="text-xs text-slate-500">{doc.size_kb} Ko</p>
                        </div>
                      </div>
                      <span className="text-xs text-slate-400">Prêt</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: CHAT */}
        {tab === "chat" && (
          <div className="flex-1 flex flex-col bg-white rounded-xl border border-slate-200 overflow-hidden">
            {/* Chat header bar */}
            <div className="px-5 py-3 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-600"></span>
                <span className="text-xs font-medium text-slate-600">
                  Base documentaire active ({documents.length} sources)
                </span>
              </div>
              {messages.length > 1 && (
                <button
                  onClick={() =>
                    setMessages([
                      {
                        role: "assistant",
                        content:
                          "Conversation réinitialisée. Vous pouvez poser une nouvelle question.",
                      },
                    ])
                  }
                  className="text-xs text-slate-500 hover:text-slate-800 transition-colors"
                >
                  Effacer l&apos;historique
                </button>
              )}
            </div>

            {/* Messages Scroll Area */}
            <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 min-h-[350px] max-h-[60vh]">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.role === "assistant" && (
                    <div className="w-7 h-7 rounded-md bg-slate-900 text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                      M
                    </div>
                  )}
                  <div
                    className={`max-w-[85%] sm:max-w-[75%] rounded-lg px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                      msg.role === "user"
                        ? "bg-slate-900 text-white"
                        : "bg-slate-100 text-slate-800 border border-slate-200"
                    }`}
                  >
                    {msg.content}
                  </div>
                  {msg.role === "user" && (
                    <div className="w-7 h-7 rounded-md bg-slate-200 text-slate-700 text-[11px] font-semibold flex items-center justify-center shrink-0">
                      Vous
                    </div>
                  )}
                </div>
              ))}

              {asking && (
                <div className="flex gap-3 items-center text-slate-500 text-xs py-2">
                  <div className="w-7 h-7 rounded-md bg-slate-900 text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                    M
                  </div>
                  <div className="bg-slate-100 rounded-lg px-4 py-2.5 text-slate-600 border border-slate-200 flex items-center gap-2">
                    <span className="w-3 h-3 border-2 border-slate-600 border-t-transparent rounded-full animate-spin" />
                    <span className="text-xs text-slate-600">Recherche dans les documents...</span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Error Message */}
            {chatError && (
              <div className="mx-4 mb-2 p-3 bg-rose-50 border border-rose-200 text-rose-800 text-xs rounded-lg flex items-center justify-between">
                <span>{chatError}</span>
                <button
                  onClick={() => setChatError(null)}
                  className="font-bold ml-2 text-rose-600 hover:text-rose-900"
                >
                  Fermer
                </button>
              </div>
            )}

            {/* Quick Suggestion Chips */}
            <div className="px-4 py-2.5 border-t border-slate-100 bg-slate-50 flex items-center gap-2 overflow-x-auto text-xs">
              <span className="text-slate-400 uppercase font-semibold text-[10px] shrink-0">
                Suggestions :
              </span>
              {SAMPLE_QUESTIONS.map((sq, i) => (
                <button
                  key={i}
                  disabled={asking}
                  onClick={() => handleAsk(sq)}
                  className="shrink-0 bg-white hover:bg-slate-100 border border-slate-200 px-3 py-1 rounded-md transition-colors text-slate-700 disabled:opacity-50"
                >
                  {sq}
                </button>
              ))}
            </div>

            {/* Input Box */}
            <div className="p-3 sm:p-4 border-t border-slate-200 bg-white">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleAsk();
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="Posez votre question sur les règlements, stages, examens..."
                  disabled={asking}
                  className="flex-1 bg-slate-50 focus:bg-white text-slate-900 border border-slate-200 focus:border-slate-800 focus:outline-hidden rounded-lg px-4 py-2.5 text-sm transition-colors"
                />
                <button
                  type="submit"
                  disabled={asking || !question.trim()}
                  className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
                >
                  Envoyer
                </button>
              </form>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="text-center py-3 text-xs text-slate-400 border-t border-slate-200 bg-white">
        Université Mundiapolis · Direction des études
      </footer>
    </div>
  );
}
