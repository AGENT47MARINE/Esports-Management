import requests

API_BASE = 'http://127.0.0.1:8000'
endpoints = [
    '/tournaments/',
    '/teams/',
    '/matches/',
    '/top-players/',
    '/games/',
    '/stats/players/',
    '/stats/teams/'
]

for ep in endpoints:
    try:
        r = requests.get(API_BASE + ep)
        print(f"{ep}: {r.status_code}, data length: {len(r.json())}")
    except Exception as e:
        print(f"{ep}: FAILED - {e}")
