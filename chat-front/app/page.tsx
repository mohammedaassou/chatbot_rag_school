"use client";

import { useCallback, useEffect, useRef, useState, type ChangeEvent } from "react";
import { AppHeader } from "./components/AppHeader";
import { ChatPanel } from "./components/ChatPanel";
import { IngestPanel, type DocumentInfo, type IngestStatus } from "./components/IngestPanel";
import { UploadPdfModal } from "./components/UploadPdfModal";
import { WorkspaceSidebar } from "./components/WorkspaceSidebar";
import { useChatMessages } from "./hooks/useChatMessages";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";
type Tab = "chat" | "ingest";

export default function Home() {
  const [tab, setTab] = useState<Tab>("chat");
  const [documents, setDocuments] = useState<DocumentInfo[]>([]);
  const [loadingDocs, setLoadingDocs] = useState(true);
  const [ingesting, setIngesting] = useState(false);
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [ingestStatus, setIngestStatus] = useState<IngestStatus | null>(null);
  const { messages, setMessages } = useChatMessages();
  const [question, setQuestion] = useState("");
  const [asking, setAsking] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, asking]);

  const fetchDocs = useCallback(async () => {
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
  }, []);

  useEffect(() => {
    const timeout = window.setTimeout(() => void fetchDocs(), 0);
    return () => window.clearTimeout(timeout);
  }, [fetchDocs]);

  const openIngest = () => {
    setTab("ingest");
    setLoadingDocs(true);
    setIngestStatus(null);
    void fetchDocs();
  };

  const openUploadModal = () => {
    setUploadError(null);
    setUploadModalOpen(true);
  };

  const refreshDocs = () => {
    setLoadingDocs(true);
    setIngestStatus(null);
    void fetchDocs();
  };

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
      const message = err instanceof Error ? err.message : "Erreur inconnue";
      setIngestStatus({ type: "error", message: `Échec de la vectorisation: ${message}` });
    } finally {
      setIngesting(false);
    }
  };

  const handleUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadError(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch(`${API_URL}/upload`, { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || `Code ${res.status}`);
      await fetchDocs();
      setUploadModalOpen(false);
      setIngestStatus({ type: "success", message: data.message || "PDF ajouté avec succès." });
    } catch (err: unknown) {
      setUploadError(err instanceof Error ? err.message : "Échec de l'envoi du fichier.");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  };

  const handleAsk = async (textToSend?: string) => {
    const currentQuestion = (textToSend || question).trim();
    if (!currentQuestion || asking) return;

    setChatError(null);
    setQuestion("");
    const updatedMessages = [...messages, { role: "user" as const, content: currentQuestion }];
    setMessages(updatedMessages);
    setAsking(true);

    try {
      const history = updatedMessages
        .slice(1, -1)
        .slice(-4)
        .map(({ role, content }) => ({ role, content }));
      const res = await fetch(`${API_URL}/ask`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: currentQuestion, history }),
      });
      if (!res.ok) throw new Error(`Code ${res.status}`);
      const data = await res.json();
      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: data.answer || "Aucune réponse formulée.",
          sources: Array.isArray(data.sources) ? data.sources : [],
        },
      ]);
    } catch {
      setChatError("Une erreur est survenue lors de la communication avec le serveur.");
    } finally {
      setAsking(false);
    }
  };

  const resetChat = () => {
    setMessages([
      {
        role: "assistant",
        content:
          "Conversation réinitialisée. Vous pouvez poser une nouvelle question sur les règlements, les stages PFE ou le calendrier académique.",
      },
    ]);
  };

  return (
    <div className="h-dvh overflow-hidden flex flex-col lg:flex-row bg-slate-50 text-slate-900 font-sans">
      <AppHeader
        tab={tab}
        documentCount={documents.length}
        onTabChange={setTab}
        onOpenIngest={openIngest}
      />

      <WorkspaceSidebar
        tab={tab}
        documents={documents}
        loadingDocs={loadingDocs}
        ingesting={ingesting}
        onTabChange={setTab}
        onOpenIngest={openIngest}
        onUpload={openUploadModal}
        onIngest={handleIngest}
      />

      <main className="flex-1 min-w-0 min-h-0 flex flex-col overflow-hidden">
        {tab === "ingest" ? (
          <IngestPanel
            documents={documents}
            loading={loadingDocs}
            ingesting={ingesting}
            status={ingestStatus}
            onRefresh={refreshDocs}
            onIngest={handleIngest}
            onUpload={openUploadModal}
            onOpenChat={() => setTab("chat")}
          />
        ) : (
          <ChatPanel
            documentCount={documents.length}
            messages={messages}
            asking={asking}
            question={question}
            error={chatError}
            messagesEndRef={messagesEndRef}
            onReset={resetChat}
            onErrorClose={() => setChatError(null)}
            onQuestionChange={setQuestion}
            onAsk={handleAsk}
          />
        )}
      </main>

      <UploadPdfModal
        open={uploadModalOpen}
        uploading={uploading}
        error={uploadError}
        onClose={() => setUploadModalOpen(false)}
        onUpload={handleUpload}
      />
    </div>
  );
}
