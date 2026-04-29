from fastapi.testclient import TestClient
from backend.main import app

endpoints = [
    "/tournaments/",
    "/teams/",
    "/matches/",
    "/top-players/",
    "/games/",
    "/stats/players/",
    "/stats/teams/",
]

def run_checks() -> int:
    client = TestClient(app)
    failures = 0
    for ep in endpoints:
        try:
            response = client.get(ep)
            payload = response.json()
            payload_len = len(payload) if isinstance(payload, list) else 1
            print(f"{ep}: {response.status_code}, data length: {payload_len}")
            if response.status_code != 200:
                failures += 1
        except Exception as e:
            failures += 1
            print(f"{ep}: FAILED - {e}")
    return failures

if __name__ == "__main__":
    raise SystemExit(run_checks())
