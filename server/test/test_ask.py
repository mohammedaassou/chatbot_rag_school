import os
import sys
import json
import time
import requests

API_URL = os.getenv("API_URL", "http://127.0.0.1:8000")

DEFAULT_QUESTION = "Quelles sont les conditions pour valider un semestre ?"

DEFAULT_HISTORY = [
    {
        "role": "user",
        "content": "Bonjour, je suis étudiant à l'école."
    },
    {
        "role": "assistant",
        "content": "Bonjour ! Je suis l'assistant académique de l'école. En quoi puis-je vous aider ?"
    }
]


def test_ask_via_http(question: str, history: list[dict]):
    endpoint = f"{API_URL}/ask"
    payload = {
        "question": question,
        "history": history
    }

    print(f"--> Sending POST request to {endpoint}")
    print(f"--> Question: {question}")
    print(f"--> History ({len(history)} messages):")
    for msg in history:
        print(f"     [{msg['role']}]: {msg['content']}")
    print()

    start = time.time()
    try:
        response = requests.post(endpoint, json=payload, timeout=60)
        elapsed = time.time() - start
        print(f"<-- Status Code: {response.status_code} (took {elapsed:.2f}s)")
        print("<-- Response Body:")
        data = response.json()
        print(json.dumps(data, indent=2, ensure_ascii=False))
        if "answer" in data:
            print(f"\n[Answer]:\n{data['answer']}")
        return response.status_code == 200
    except requests.exceptions.ConnectionError:
        print(f"[!] Could not connect to {API_URL}. Is the server running?")
        print("[!] Trying direct in-process TestClient instead...\n")
        return test_ask_via_testclient(question, history)


def test_ask_via_testclient(question: str, history: list[dict]):
    from fastapi.testclient import TestClient
    from rag_school.api import app

    client = TestClient(app)
    payload = {
        "question": question,
        "history": history
    }

    start = time.time()
    response = client.post("/ask", json=payload)
    elapsed = time.time() - start

    print(f"<-- TestClient Status: {response.status_code} (took {elapsed:.2f}s)")
    print("<-- Response Body:")
    data = response.json()
    print(json.dumps(data, indent=2, ensure_ascii=False))
    if "answer" in data:
        print(f"\n[Answer]:\n{data['answer']}")
    return response.status_code == 200


if __name__ == "__main__":
    # Allow overriding question from CLI: python test_ask.py "Quelle est la date des examens ?"
    question = sys.argv[1] if len(sys.argv) > 1 else DEFAULT_QUESTION
    success = test_ask_via_http(question, DEFAULT_HISTORY)
    sys.exit(0 if success else 1)
