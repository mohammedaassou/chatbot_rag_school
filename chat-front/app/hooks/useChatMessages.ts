import { useEffect, useState } from "react";

export interface MessageSource {
  file: string;
  pages: number[];
  excerpt?: string;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  sources?: MessageSource[];
}

const STORAGE_KEY = "mundiapolis-chat-messages";

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    role: "assistant",
    content:
      "Bonjour. Je suis le service d'assistance documentaire de l'Université Mundiapolis. Vous pouvez poser vos questions concernant les règlements des études, les stages PFE, le calendrier académique et la scolarité.",
  },
];

export function useChatMessages() {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [storageReady, setStorageReady] = useState(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);

          if(parsed){
            setMessages(parsed as ChatMessage[]);
          }
         
        }
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      } finally {
        setStorageReady(true);
      }
    }, 0);
    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (!storageReady) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  }, [messages, storageReady]);

  return { messages, setMessages };
}
