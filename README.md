# Mundiapolis — School Documents RAG Assistant

A full-stack **Retrieval-Augmented Generation (RAG)** web application built to help students and staff query university regulations, PFE internship guides, academic calendars, and administrative PDFs with grounded, source-cited answers.

Built with **Next.js 16**, **FastAPI**, **LangChain**, **ChromaDB**, **HuggingFace Sentence Transformers**, and **Groq**.

![Mundiapolis RAG Assistant Demo](docs/demo.gif)

> Full high-resolution recording: [`docs/demo.mov`](docs/demo.mov)

---

## Table of Contents

- [Key Features](#key-features)
- [System Architecture](#system-architecture)
- [RAG Pipeline](#rag-pipeline)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [API Reference](#api-reference)
- [Getting Started](#getting-started)
- [Testing & Verification](#testing--verification)

---

## Key Features

- **Grounded Question Answering**: Retrieves the most relevant PDF chunks from ChromaDB and instructs the LLM to answer strictly from context with inline `[file.pdf]` citations.
- **Split-Pane Portfolio Workspace**: Full-viewport desktop layout with a live indexed-corpus sidebar, editorial welcome prompt cards, Markdown/GFM answer rendering, and responsive mobile navigation.
- **End-to-End Document Management**: Upload new PDF files directly from the UI, inspect corpus metrics (file count, total size, pipeline status), and trigger re-vectorization on demand.
- **Local Embeddings + Fast Cloud Inference**: Uses `sentence-transformers/all-mpnet-base-v2` locally for zero-cost vectorization paired with Groq (`ChatGroq`) for low-latency generation.
- **Conversation Memory**: Persists chat history in `localStorage` and forwards the last 4 turns to maintain multi-turn context.

---

## System Architecture

![System Architecture](docs/diagrams/architecture.png)

> **Draw.io Source**: [`docs/diagrams/architecture.drawio`](docs/diagrams/architecture.drawio) — open in Draw.io Desktop, [app.diagrams.net](https://app.diagrams.net/), or the VS Code Draw.io extension to edit and re-export.

---

## RAG Pipeline

![RAG Pipeline](docs/diagrams/rag-pipeline.png)

> **Draw.io Source**: [`docs/diagrams/rag-pipeline.drawio`](docs/diagrams/rag-pipeline.drawio)

### Pipeline Configuration (`server/src/rag_school/config.py`)

| Parameter | Value | Purpose |
| :--- | :--- | :--- |
| Embedding Model | `sentence-transformers/all-mpnet-base-v2` | Local dense vector embeddings via HuggingFace |
| LLM Provider | `ChatGroq` (`temperature=0`) | Deterministic, grounded answer generation |
| Chunk Size / Overlap | `1000` chars / `150` chars | Balanced semantic continuity across PDF pages |
| Ingestion Batch Size | `50` chunks | Controlled batch writes to ChromaDB |
| Retrieval Depth (`TOP_K`) | `3` chunks | Top-3 most similar passages per query |
| Context Budget | `4000` chars max | Keeps prompts concise and focused |
| Conversation Window | Last `4` messages | Lightweight multi-turn follow-up support |

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, `react-markdown`, `remark-gfm`, Vitest |
| **Backend API** | Python 3.12+, FastAPI, Uvicorn, Pydantic, `uv` |
| **RAG & AI** | LangChain, `PyPDFLoader`, `RecursiveCharacterTextSplitter`, `langchain-huggingface`, `langchain-groq` |
| **Vector Store** | ChromaDB (`langchain-chroma`, persisted locally in `server/chroma_db_huggingface/`) |

---

## Project Structure

```text
chatbot_asistante_school/
├── docs/
│   ├── demo.gif                         # Auto-playing README preview
│   ├── demo.mov                         # Full high-resolution demo recording
│   ├── code-walkthrough.md
│   └── diagrams/
│       ├── architecture.drawio          # Draw.io source: system architecture
│       ├── architecture.png             # Exported high-DPI architecture diagram
│       ├── rag-pipeline.drawio          # Draw.io source: ingestion & query flow
│       └── rag-pipeline.png             # Exported high-DPI RAG pipeline diagram
├── server/
│   ├── pyproject.toml                   # Python dependencies & uv scripts
│   ├── exemple.env                      # Environment variable template
│   ├── pdfs/                            # Source university PDF documents
│   ├── chroma_db_huggingface/           # Persisted ChromaDB vector store (generated)
│   ├── src/rag_school/
│   │   ├── api.py                       # FastAPI routes & CORS setup
│   │   ├── config.py                    # Models, chunking & retrieval config
│   │   └── service/
│   │       ├── get_local_pdfs.py        # Local PDF discovery
│   │       ├── upload_pdf.py            # PDF upload handler
│   │       ├── ingest.py                # PDF loading, chunking & vectorization
│   │       └── ask.py                   # Similarity search & grounded LLM prompt
│   └── test/                            # API smoke tests (docs, ingest, ask)
└── chat-front/
    ├── package.json
    └── app/
        ├── layout.tsx                   # Geist fonts & root document layout
        ├── page.tsx                     # Full-viewport workspace shell & API state
        ├── hooks/useChatMessages.ts     # localStorage-backed chat history
        └── components/
            ├── WorkspaceSidebar.tsx     # Desktop corpus sidebar & navigation
            ├── AppHeader.tsx            # Mobile/tablet compact header
            ├── ChatPanel.tsx            # Welcome cards, chat stream & composer
            ├── IngestPanel.tsx          # Corpus KPIs & document table
            ├── UploadPdfModal.tsx       # Accessible PDF upload dialog
            └── MarkdownMessage.tsx      # Safe GFM Markdown renderer (+ Vitest suite)
```

---

## API Reference

Interactive OpenAPI documentation is available at **`http://127.0.0.1:8000/swagger`** while the backend is running.

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/health` | Health check (`{"status": "ok"}`) |
| `GET` | `/docs` | Lists all available PDF files in `server/pdfs/` with sizes in KB |
| `POST` | `/upload` | Uploads a `.pdf` file (`multipart/form-data`) into `server/pdfs/` |
| `POST` | `/ingest` | Loads, chunks, embeds, and indexes all PDFs into ChromaDB |
| `POST` | `/ask` | Accepts `{ question, history }` and returns `{ answer }` grounded in ChromaDB |

---

## Getting Started

### Prerequisites

- **Python 3.12+** and [uv](https://docs.astral.sh/uv/)
- **Node.js 20+** and `npm`
- A **Groq API key** and model name (e.g. `llama-3.3-70b-versatile` or `openai/gpt-oss-120b`)

### 1. Configure Environment Variables

Create `server/.env` (based on `server/exemple.env`):

```env
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=your_groq_model_name
```

> Never commit `server/.env` or API keys to version control.

### 2. Run the Backend API

```bash
cd server
uv sync
uv run dev
```

The API starts at `http://127.0.0.1:8000` (Swagger UI: `http://127.0.0.1:8000/swagger`).
*Note: The first run downloads the `all-mpnet-base-v2` embedding model from HuggingFace.*

### 3. Run the Frontend Web App

In a second terminal:

```bash
cd chat-front
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).
To point the frontend to a custom backend URL, create `chat-front/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
```

### 4. Index Documents & Start Chatting

1. Open **Vectorisation** in the sidebar (or **Sources** on mobile).
2. Review the PDFs in `server/pdfs/` or upload new ones via **Ajouter un PDF**.
3. Click **Lancer l'indexation** to populate ChromaDB.
4. Switch to **Consultation** and ask questions about the indexed documents.

---

## Testing & Verification

### Backend Smoke Tests

From `server/`:

```bash
uv run python test/test_docs.py
uv run python test/test_ingest.py
uv run python test/test_ask.py
```

### Frontend Quality Checks

From `chat-front/`:

```bash
npm test              # Vitest unit tests (MarkdownMessage)
npm run lint          # ESLint
npx tsc --noEmit      # TypeScript type checking
npm run build         # Production build check
```
