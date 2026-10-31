import os
import sys
import json
import time
import requests

API_URL = os.getenv("API_URL", "http://127.0.0.1:8000")


def test_ingest_via_http():
    endpoint = f"{API_URL}/ingest"
    print(f"--> Sending POST request to {endpoint} ...")
    start = time.time()
    try:
        response = requests.post(endpoint, timeout=120)
        elapsed = time.time() - start
        print(f"<-- Status Code: {response.status_code} (took {elapsed:.2f}s)")
        print("<-- Response Body:")
        print(json.dumps(response.json(), indent=2, ensure_ascii=False))
        return response.status_code == 200
    except requests.exceptions.ConnectionError:
        print(f"[!] Could not connect to {API_URL}. Is the server running?")
        print("[!] Trying direct in-process TestClient instead...\n")
        return test_ingest_via_testclient()


def test_ingest_via_testclient():
    from fastapi.testclient import TestClient
    from rag_school.api import app

    client = TestClient(app)
    start = time.time()
    response = client.post("/ingest")
    elapsed = time.time() - start

    print(f"<-- TestClient Status: {response.status_code} (took {elapsed:.2f}s)")
    print("<-- Response Body:")
    print(json.dumps(response.json(), indent=2, ensure_ascii=False))
    return response.status_code == 200


if __name__ == "__main__":
    success = test_ingest_via_http()
    sys.exit(0 if success else 1)
