


import os

from langchain_chroma import Chroma
from langchain_core.prompts import ChatPromptTemplate
from rag_school.config import PERSIST_DIR

from rag_school.config import llm, embeddings

prompt_template = ChatPromptTemplate.from_messages([
    (
        "system",
        "Answer using only the provided context. If the context does not contain "
        "the answer, say you don't know. Cite sources like [file.pdf].",
    ),
    ("placeholder", "{history}"),
    ("human", "Context:\n{context}\n\nQuestion: {question}"),
])

def ask(question: str, k: int = 5, history: list[tuple[str, str]] | None = None) -> str:
    db = Chroma(persist_directory=PERSIST_DIR, embedding_function=embeddings)
    docs = db.similarity_search(question, k=k)

    print(f"Retrieved {len(docs)} documents for question: {question}")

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
        history=history[:4] or [],
    )
    response = llm.invoke(messages).content

    print(f"Answer: {response}\n")
    return response

