import os
import sys
import json
import requests

API_URL = os.getenv("API_URL", "http://127.0.0.1:8000")


def test_docs_via_http():
    endpoint = f"{API_URL}/docs"
    print(f"--> Sending GET request to {endpoint} ...")
    try:
        response = requests.get(endpoint, timeout=10)
        print(f"<-- Status Code: {response.status_code}")
        print("<-- Response Body:")
        print(json.dumps(response.json(), indent=2, ensure_ascii=False))
        return response.status_code == 200
    except requests.exceptions.ConnectionError:
        print(f"[!] Could not connect to {API_URL}. Trying in-process TestClient...\n")
        return test_docs_via_testclient()


def test_docs_via_testclient():
    from fastapi.testclient import TestClient
    from rag_school.api import app

    client = TestClient(app)
    response = client.get("/docs")
    print(f"<-- TestClient Status: {response.status_code}")
    print("<-- Response Body:")
    print(json.dumps(response.json(), indent=2, ensure_ascii=False))
    return response.status_code == 200


if __name__ == "__main__":
    success = test_docs_via_http()
    sys.exit(0 if success else 1)

