import os
from dotenv import load_dotenv
from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_chroma import Chroma
from langchain_google_genai import GoogleGenerativeAIEmbeddings, ChatGoogleGenerativeAI

load_dotenv()

GEN_MODEL = os.getenv("GEN_MODEL")

EMBED_MODEL = os.getenv("EMBED_MODEL")


CHUNK_SIZE = 1000

CHUNK_OVERLAP = 150


embeddings = GoogleGenerativeAIEmbeddings(
    model=EMBED_MODEL,
    task_type="RETRIEVAL_DOCUMENT",
    output_dimensionality=768,
)


llm = ChatGoogleGenerativeAI(model=GEN_MODEL, temperature=0)

PERSIST_DIR = "chroma_db"

def ingest(pdf_paths: list[str], batch_size: int = 50):
    splitter = RecursiveCharacterTextSplitter(chunk_size=CHUNK_SIZE, chunk_overlap=CHUNK_OVERLAP)
    db = Chroma(persist_directory=PERSIST_DIR, embedding_function=embeddings)

    for pdf_path in pdf_paths:
        pages = PyPDFLoader(pdf_path).load()
        chunks = splitter.split_documents(pages)

        for i in range(0, len(chunks), batch_size):
            db.add_documents(chunks[i:i + batch_size])

        print(f"Stored {len(chunks)} chunks from {pdf_path}")



def ask(question: str, k: int = 5) -> str:
    db = Chroma(persist_directory=PERSIST_DIR, embedding_function=embeddings)
    docs = db.similarity_search(question, k=k)
    context = "\n\n".join(
        f"[{os.path.basename(d.metadata['source'])} p.{d.metadata.get('page', 0) + 1}]\n{d.page_content}"
        for d in docs
    )
    prompt = (
        "Answer using ONLY the context below. If the answer is not there, say you don't know. "
        "Cite sources like [file.pdf].\n\n"
        f"Context:\n{context}\n\nQuestion: {question}"
    )
    response = llm.invoke(prompt).content

    print(f"Answer: {response}\n")
    return response



listpaths = [
    "./pdfs/01_Reglement_des_etudes_2026-2027.pdf",
    "./pdfs/02_Guide_stages_PFE_2026.pdf",
]
ingest(listpaths)


ask("What is the minimum grade required to pass the course?")


