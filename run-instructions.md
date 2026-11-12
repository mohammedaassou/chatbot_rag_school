# Run the Project

## Requirements

- Python 3.12 or later and [uv](https://docs.astral.sh/uv/getting-started/installation/)
- Node.js and npm
- A Groq API key and an available Groq model name

Start from the project root, which contains `server/` and `chat-front/`.

## 1. Configure the Server

Create `server/.env` with your Groq settings:

```env
GOOGLE_API_KEY=
EMBED_MODEL=gemini-embedding-2-preview
GEN_MODEL=gemini-2.5-flash

GROQ_MODEL=openai/gpt-oss-120b

GROQ_API_KEY=

HF_TOKEN=hf_your_token_here

```

Replace the placeholders with your own values. Keep your API key private.

## 2. Start the API

In a terminal at the project root:

```bash
cd server
uv sync
uv run dev
```

Keep this terminal open. The API runs at <http://127.0.0.1:8000>.
API documentation: <http://127.0.0.1:8000/swagger>.

The first startup may take longer while the embedding model downloads.

## 3. Start the Web App

Open a second terminal at the project root:

```bash
cd chat-front
npm install
npm run dev
```

Open <http://localhost:3000> in your browser. Keep both terminals running.

The frontend connects to `http://127.0.0.1:8000` by default. If needed, override it in `chat-front/.env.local`:
