import os
import re

from langchain_chroma import Chroma
from langchain_core.prompts import ChatPromptTemplate
from rag_school.config import PERSIST_DIR, embeddings, llm

rewrite_prompt = ChatPromptTemplate.from_messages([
    (
        "system",
        "Rewrite the user's latest question into a standalone search query using "
        "the conversation history. Keep the same language and return only the "
        "rewritten search query.",
    ),
    ("placeholder", "{history}"),
    ("human", "{question}"),
])

prompt_template = ChatPromptTemplate.from_messages([
    (
        "system",
        "Answer using the provided context and facts already established in the "
        "conversation history. You may perform straightforward calculations, unit "
        "conversions, or reformatting based on those grounded facts. If neither the "
        "context nor the conversation history contains the required information, say "
        "you don't know. Write a clean, natural response without inline file "
        "citations or brackets (sources are displayed separately in the interface).",
    ),
    ("placeholder", "{history}"),
    ("human", "Context:\n{context}\n\nQuestion: {question}"),
])

INLINE_CITATION_RE = re.compile(r"\s*(?:\[[^\]]*\.pdf[^\]]*\]|【[^】]*\.pdf[^】]*】)")
UNKNOWN_ANSWER_RE = re.compile(r"^\s*(je ne sais pas|i don't know|désolé, je ne sais pas)\b", re.IGNORECASE)


def clean_answer_text(text: str) -> str:
    cleaned = INLINE_CITATION_RE.sub("", text)
    cleaned = re.sub(r"[ \t]+([.,;:!?])", r"\1", cleaned)
    return cleaned.strip()


def extract_sources(docs: list) -> list[dict]:
    grouped: dict[str, dict] = {}
    for doc in docs:
        source_path = doc.metadata.get("source")
        if not source_path:
            continue
        filename = os.path.basename(source_path)
        page = int(doc.metadata.get("page", 0)) + 1
        excerpt = " ".join(str(doc.page_content).split())[:240]

        if filename not in grouped:
            grouped[filename] = {
                "file": filename,
                "pages": [page],
                "excerpt": excerpt,
            }
        elif page not in grouped[filename]["pages"]:
            grouped[filename]["pages"].append(page)

    sources = list(grouped.values())
    for item in sources:
        item["pages"].sort()
    return sources


def build_search_query(question: str, history: list[tuple[str, str]]) -> str:
    if not history:
        return question

    try:
        messages = rewrite_prompt.format_messages(history=history, question=question)
        rewritten = str(llm.invoke(messages).content).strip()
        return rewritten or question
    except Exception:
        return question


def ask(question: str, k: int = 5, history: list[tuple[str, str]] | None = None) -> dict:
    recent_history = (history or [])[-4:]
    search_query = build_search_query(question, recent_history)

    db = Chroma(persist_directory=PERSIST_DIR, embedding_function=embeddings)
    docs = db.similarity_search(search_query, k=k)

    print(f"Retrieved {len(docs)} documents for query: {search_query}")

    for i, doc in enumerate(docs):
        print(f"Document {i + 1}: {doc.metadata['source']} (page {doc.metadata.get('page', 0) + 1})")

    context = "\n\n".join(
        f"[{os.path.basename(d.metadata['source'])} p.{d.metadata.get('page', 0) + 1}]\n{d.page_content}"
        for d in docs
    )

    context = context[:4000]  # Limit context to 4000 characters

    print(f"Context:\n{context}\n")

    messages = prompt_template.format_messages(
        context=context,
        question=question,
        history=recent_history,
    )
    raw_response = str(llm.invoke(messages).content)
    answer = clean_answer_text(raw_response)
    sources = [] if UNKNOWN_ANSWER_RE.search(answer) else extract_sources(docs)

    # print(f"Answer: {answer}\n")
    return {"answer": answer, "sources": sources}
