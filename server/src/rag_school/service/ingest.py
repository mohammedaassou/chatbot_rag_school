from langchain_chroma import Chroma
from langchain_text_splitters import RecursiveCharacterTextSplitter
from rag_school.config import CHUNK_OVERLAP, CHUNK_SIZE, PERSIST_DIR

from langchain_community.document_loaders import PyPDFLoader

from rag_school.config import embeddings

def ingest(pdf_paths: list[str], batch_size: int = 50):
    splitter = RecursiveCharacterTextSplitter(chunk_size=CHUNK_SIZE, chunk_overlap=CHUNK_OVERLAP)
    db = Chroma(persist_directory=PERSIST_DIR, embedding_function=embeddings)

    for pdf_path in pdf_paths:
        pages = PyPDFLoader(pdf_path).load()
        chunks = splitter.split_documents(pages)

        for i in range(0, len(chunks), batch_size):
            db.add_documents(chunks[i:i + batch_size])

        print(f"Stored {len(chunks)} chunks from {pdf_path}")

