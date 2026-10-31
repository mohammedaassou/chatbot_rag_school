
import os
# from pathlib import Path

from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI, GoogleGenerativeAIEmbeddings
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_groq import ChatGroq

# env_path = Path(__file__).resolve().parents[2] / ".env"
# load_dotenv(env_path)
load_dotenv()

GEN_MODEL = os.getenv("GEN_MODEL", "gemini-2.5-flash")

EMBED_MODEL = os.getenv("EMBED_MODEL", "gemini-embedding-2-preview")


CHUNK_SIZE = 1000

CHUNK_OVERLAP = 150

PERSIST_DIR = "chroma_db_huggingface"

TOP_K = 3


embeddings = GoogleGenerativeAIEmbeddings(
    model=EMBED_MODEL,
    task_type="RETRIEVAL_DOCUMENT",
    output_dimensionality=768,
)


# llm = ChatGoogleGenerativeAI(model=GEN_MODEL, temperature=0)





# embeddings = HuggingFaceEmbeddings(
#     model_name="sentence-transformers/all-mpnet-base-v2"
# )

llm = ChatGroq(
    model=os.environ["GROQ_MODEL"],
    temperature=0,
    api_key=os.environ["GROQ_API_KEY"]
)