import type { FormEvent, RefObject } from "react";
import type { ChatMessage } from "../hooks/useChatMessages";
import { MarkdownMessage } from "./MarkdownMessage";
import { MessageSources } from "./MessageSources";

const SAMPLE_QUESTIONS = [
  {
    category: "Validation",
    question: "Quelles sont les conditions pour valider un semestre ?",
  },
  {
    category: "Stage PFE",
    question: "Quelle est la durée minimale et maximale du stage PFE ?",
  },
  {
    category: "Examens",
    question: "Quand ont lieu les examens du premier et second semestre ?",
  },
  {
    category: "Mobilité",
    question: "Quelles sont les conditions de mobilité internationale ?",
  },
];

interface ChatPanelProps {
  documentCount: number;
  messages: ChatMessage[];
  asking: boolean;
  question: string;
  error: string | null;
  messagesEndRef: RefObject<HTMLDivElement | null>;
  onReset: () => void;
  onErrorClose: () => void;
  onQuestionChange: (question: string) => void;
  onAsk: (question?: string) => void;
}

export function ChatPanel({
  documentCount,
  messages,
  asking,
  question,
  error,
  messagesEndRef,
  onReset,
  onErrorClose,
  onQuestionChange,
  onAsk,
}: ChatPanelProps) {
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onAsk();
  };

  const isWelcomeState = messages.length === 1 && messages[0].role === "assistant" && !asking;

  return (
    <section className="flex-1 min-h-0 flex flex-col bg-slate-50">
      {/* Workspace Top Bar */}
      <div className="h-14 px-4 sm:px-6 bg-white border-b border-slate-200 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <h1 className="text-sm font-semibold text-slate-900 truncate">
            Consultation documentaire
          </h1>
          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-slate-100 border border-slate-200 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
            <span className="font-mono tabular-nums">{documentCount}</span>
            <span>source{documentCount > 1 ? "s" : ""} active{documentCount > 1 ? "s" : ""}</span>
          </span>
        </div>

        {messages.length > 1 && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors shrink-0"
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
                d="M4 4v5h5M5.6 15A7.5 7.5 0 1 0 6.5 6.5L4 9"
              />
            </svg>
            <span>Nouvelle conversation</span>
          </button>
        )}
      </div>

      {/* Scrollable Conversation Area */}
      <div className="flex-1 min-h-0 overflow-y-auto">
        {isWelcomeState ? (
          <div className="min-h-full flex flex-col justify-center max-w-3xl mx-auto w-full px-4 sm:px-6 py-8 sm:py-12">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-3 py-1 text-[11px] font-medium text-slate-600 shadow-2xs">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                <span>Assistant RAG · Université Mundiapolis</span>
              </div>
              <h2 className="mt-4 text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 leading-tight">
                Interrogez les règlements et guides de la scolarité.
              </h2>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-slate-600">
                {messages[0].content}
              </p>
            </div>

            <div className="mt-8">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-3">
                Questions fréquentes
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SAMPLE_QUESTIONS.map((item) => (
                  <button
                    key={item.question}
                    type="button"
                    disabled={asking}
                    onClick={() => onAsk(item.question)}
                    className="group text-left bg-white hover:bg-slate-100/70 border border-slate-200 hover:border-slate-300 rounded-xl p-4 transition-all shadow-2xs flex flex-col justify-between gap-3 disabled:opacity-50 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-slate-900"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                        {item.category}
                      </span>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        className="h-4 w-4 text-slate-400 group-hover:text-slate-900 group-hover:translate-x-0.5 transition-all"
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
                      </svg>
                    </div>
                    <p className="text-sm font-medium text-slate-800 group-hover:text-slate-900 leading-snug">
                      {item.question}
                    </p>
                  </button>
                ))}
              </div>
            </div>
            <div ref={messagesEndRef} />
          </div>
        ) : (
          <div className="max-w-3xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-8 space-y-6">
            {messages.map((msg, index) => (
              <div
                key={`${index}-${msg.role}`}
                className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start items-start"}`}
              >
                {msg.role === "assistant" && (
                  <div className="w-8 h-8 rounded-lg bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                    M
                  </div>
                )}

                <div
                  className={`min-w-0 ${
                    msg.role === "user"
                      ? "max-w-[85%] sm:max-w-[75%]"
                      : "max-w-[90%] sm:max-w-[82%] flex-1"
                  }`}
                >
                  <p
                    className={`text-[11px] font-medium text-slate-400 mb-1.5 ${
                      msg.role === "user" ? "text-right" : "text-left"
                    }`}
                  >
                    {msg.role === "user" ? "Vous" : "Assistant Mundiapolis"}
                  </p>
                  <div
                    className={`text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-slate-900 text-white rounded-2xl rounded-tr-sm px-4 py-3 whitespace-pre-line shadow-xs"
                        : "bg-white text-slate-800 border border-slate-200 rounded-2xl rounded-tl-sm px-5 py-4 shadow-2xs"
                    }`}
                  >
                    {msg.role === "assistant" ? (
                      <>
                        <MarkdownMessage content={msg.content} />
                        {msg.sources && msg.sources.length > 0 && (
                          <MessageSources sources={msg.sources} />
                        )}
                      </>
                    ) : (
                      msg.content
                    )}
                  </div>
                </div>
              </div>
            ))}

            {asking && (
              <div className="flex gap-3 items-start">
                <div className="w-8 h-8 rounded-lg bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                  M
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-slate-400 mb-1.5">
                    Assistant Mundiapolis
                  </p>
                  <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-3 text-slate-600 border border-slate-200 shadow-2xs inline-flex items-center gap-2.5">
                    <span className="w-3.5 h-3.5 border-2 border-slate-600 border-t-transparent rounded-full animate-spin" />
                    <span className="text-xs font-medium text-slate-600">
                      Recherche dans les documents...
                    </span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Anchored Bottom Composer Dock */}
      <div className="shrink-0 border-t border-slate-200 bg-white px-4 sm:px-6 py-3 sm:py-4">
        <div className="max-w-3xl mx-auto w-full space-y-2.5">
          {error && (
            <div
              role="alert"
              className="px-3.5 py-2.5 bg-rose-50 border border-rose-200 text-rose-800 text-xs rounded-lg flex items-center justify-between gap-3"
            >
              <span>{error}</span>
              <button
                type="button"
                onClick={onErrorClose}
                className="font-semibold text-rose-700 hover:text-rose-900 shrink-0"
              >
                Fermer
              </button>
            </div>
          )}

          {!isWelcomeState && (
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 shrink-0 mr-1">
                Suggestions :
              </span>
              {SAMPLE_QUESTIONS.map((item) => (
                <button
                  key={item.question}
                  type="button"
                  disabled={asking}
                  onClick={() => onAsk(item.question)}
                  className="shrink-0 bg-slate-50 hover:bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-md text-[11px] font-medium text-slate-600 hover:text-slate-900 transition-colors disabled:opacity-50"
                >
                  {item.category}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={submit}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 focus-within:bg-white focus-within:border-slate-900 focus-within:ring-1 focus-within:ring-slate-900 p-1.5 transition-all"
          >
            <input
              type="text"
              value={question}
              onChange={(event) => onQuestionChange(event.target.value)}
              placeholder="Posez votre question sur les règlements, stages PFE, examens..."
              disabled={asking}
              className="flex-1 bg-transparent text-slate-900 placeholder:text-slate-400 focus:outline-hidden px-3 py-2 text-sm min-w-0"
            />
            <button
              type="submit"
              disabled={asking || !question.trim()}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold transition-colors disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
            >
              <span>Envoyer</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-3.5 w-3.5"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </button>
          </form>

          <p className="text-[11px] text-slate-400 text-center">
            Les réponses s&apos;appuient sur les documents PDF indexés dans la base documentaire.
          </p>
        </div>
      </div>
    </section>
  );
}
