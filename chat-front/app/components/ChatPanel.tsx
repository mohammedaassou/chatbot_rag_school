import type { FormEvent, RefObject } from "react";
import type { ChatMessage } from "../hooks/useChatMessages";
import { MarkdownMessage } from "./MarkdownMessage";

const SAMPLE_QUESTIONS = [
  "Quelles sont les conditions pour valider un semestre ?",
  "Quelle est la durée minimale et maximale du stage PFE ?",
  "Quand ont lieu les examens du premier et second semestre ?",
  "Quelles sont les conditions de mobilité internationale ?",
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

export function ChatPanel({ documentCount, messages, asking, question, error, messagesEndRef, onReset, onErrorClose, onQuestionChange, onAsk }: ChatPanelProps) {
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onAsk();
  };

  return (
    <section className="flex-1 flex flex-col bg-white rounded-xl border border-slate-200 overflow-hidden">
      <div className="px-5 py-3 border-b border-slate-100 flex items-center justify-between bg-slate-50">
        <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-emerald-600" /><span className="text-xs font-medium text-slate-600">Base documentaire active ({documentCount} sources)</span></div>
        {messages.length > 1 && <button onClick={onReset} className="text-xs text-slate-500 hover:text-slate-800 transition-colors">Effacer l&apos;historique</button>}
      </div>

      <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 min-h-[350px] max-h-[60vh]">
        {messages.map((msg, index) => (
          <div key={`${index}-${msg.role}`} className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
            {msg.role === "assistant" && <div className="w-7 h-7 rounded-md bg-slate-900 text-white text-[11px] font-bold flex items-center justify-center shrink-0">M</div>}
            <div className={`min-w-0 max-w-[85%] sm:max-w-[75%] rounded-lg px-4 py-3 text-sm leading-relaxed ${msg.role === "user" ? "bg-slate-900 text-white whitespace-pre-line" : "bg-slate-100 text-slate-800 border border-slate-200"}`}>
              {msg.role === "assistant" ? <MarkdownMessage content={msg.content} /> : msg.content}
            </div>
            {msg.role === "user" && <div className="w-7 h-7 rounded-md bg-slate-200 text-slate-700 text-[11px] font-semibold flex items-center justify-center shrink-0">Vous</div>}
          </div>
        ))}
        {asking && <div className="flex gap-3 items-center text-slate-500 text-xs py-2"><div className="w-7 h-7 rounded-md bg-slate-900 text-white text-[11px] font-bold flex items-center justify-center shrink-0">M</div><div className="bg-slate-100 rounded-lg px-4 py-2.5 text-slate-600 border border-slate-200 flex items-center gap-2"><span className="w-3 h-3 border-2 border-slate-600 border-t-transparent rounded-full animate-spin" /><span className="text-xs text-slate-600">Recherche dans les documents...</span></div></div>}
        <div ref={messagesEndRef} />
      </div>

      {error && <div className="mx-4 mb-2 p-3 bg-rose-50 border border-rose-200 text-rose-800 text-xs rounded-lg flex items-center justify-between"><span>{error}</span><button onClick={onErrorClose} className="font-bold ml-2 text-rose-600 hover:text-rose-900">Fermer</button></div>}

      <div className="px-4 py-2.5 border-t border-slate-100 bg-slate-50 flex items-center gap-2 overflow-x-auto text-xs">
        <span className="text-slate-400 uppercase font-semibold text-[10px] shrink-0">Suggestions :</span>
        {SAMPLE_QUESTIONS.map((sample) => <button key={sample} disabled={asking} onClick={() => onAsk(sample)} className="shrink-0 bg-white hover:bg-slate-100 border border-slate-200 px-3 py-1 rounded-md transition-colors text-slate-700 disabled:opacity-50">{sample}</button>)}
      </div>

      <div className="p-3 sm:p-4 border-t border-slate-200 bg-white">
        <form onSubmit={submit} className="flex items-center gap-2">
          <input type="text" value={question} onChange={(event) => onQuestionChange(event.target.value)} placeholder="Posez votre question sur les règlements, stages, examens..." disabled={asking} className="flex-1 bg-slate-50 focus:bg-white text-slate-900 border border-slate-200 focus:border-slate-800 focus:outline-hidden rounded-lg px-4 py-2.5 text-sm transition-colors" />
          <button type="submit" disabled={asking || !question.trim()} className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors disabled:opacity-40 disabled:cursor-not-allowed shrink-0">Envoyer</button>
        </form>
      </div>
    </section>
  );
}
