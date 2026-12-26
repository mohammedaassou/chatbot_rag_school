
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from rag_school.config import TOP_K
from rag_school.service.get_local_pdfs import getLocalPDFs
from rag_school.service.ingest import ingest
from rag_school.service.ask import ask
from rag_school.service.upload_pdf import upload_pdf

app = FastAPI(title="RAG School API", version="0.1.0", docs_url="/swagger")

# Enable CORS for frontend consumption (e.g. Next.js on localhost:3000)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatMessage(BaseModel):
    role: str
    content: str


class AskRequest(BaseModel):
    question: str
    history: list[ChatMessage] = Field(default_factory=list)


@app.get("/health")
async def health_check():
    return {"status": "ok"}


@app.get("/docs")
async def get_documents():
    """Return the list of current local PDF documents available for ingestion."""
    pdf_paths = getLocalPDFs()
    return {
        "count": len(pdf_paths),
        "documents": [
            {
                "name": p.name,
                "size_kb": round(p.stat().st_size / 1024, 1),
            }
            for p in pdf_paths
        ],
        "names": [p.name for p in pdf_paths],
    }


app.post("/upload")(upload_pdf)


@app.post("/ingest")
async def ingest_documents():
    pdf_paths = getLocalPDFs()

    ingest(pdf_paths)
    return {
        "message": f"{len(pdf_paths)} documents vectorisés avec succès.",
        "count": len(pdf_paths),
        "files": [p.name for p in pdf_paths],
    }


@app.post("/ask")
async def ask_question(request: AskRequest):
    history = [(message.role, message.content) for message in request.history][-4:]
    result = ask(request.question, TOP_K, history)
    return {
        "answer": result["answer"],
        "sources": result["sources"],
    }
