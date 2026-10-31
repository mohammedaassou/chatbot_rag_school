# School Documents Chatbot

## Overview

This project is a chatbot for asking questions about school documents. It uses a **RAG** approach: it searches the project’s PDF files and uses an AI model to prepare an answer with information from those files.

The project has two parts:

- `server/` contains the Python API. It reads PDF files, prepares them for search, and answers questions.
- `chat-front/` contains the web interface, where you can upload PDFs, prepare documents, and chat.

## What you need

- Python 3.12 or later
- [uv](https://docs.astral.sh/uv/) to install and run the Python server
- Node.js and npm to run the web app
- A Groq API key and a Groq model name

## Run the project

### 1. Open the project folder

Open a terminal in the main project folder. It contains the `server/` and `chat-front/` folders.

### 2. Add the server settings

Create a file named `server/.env`. Add your Groq settings:

```env
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=your_groq_model_name
```

Replace both example values with real values from your Groq account. Keep this file private and do not share your API key.

### 3. Install the server packages

In the terminal, run:

```bash
cd server
uv sync
```

### 4. Start the server

Keep this terminal open and run:

```bash
uv run dev
```

The API runs at `http://127.0.0.1:8000`. You can open `http://127.0.0.1:8000/swagger` to view its API page.

### 5. Install the web app packages

Open a second terminal in the main project folder, then run:

```bash
cd chat-front
npm i
```

The web app uses `http://127.0.0.1:8000` for the API by default. If your server uses a different address, create `chat-front/.env.local` and set `NEXT_PUBLIC_API_URL` to that address.

### 6. Start the web app

In the same terminal, run:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 7. Prepare the documents and ask a question

The project includes PDF files in `server/pdfs/`. In the web app, open the document section and choose the option to prepare or ingest the documents. When the process finishes, open the chat and ask a question about them.

You can also upload a PDF from the web app, then prepare the documents again so the new file can be searched.

## Stop the project

In each terminal, press `Ctrl+C` to stop the server and the web app.
