from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="CanFishWiki API", version="0.2.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

SPECIES = [
    {"slug": "walleye", "name": "Walleye", "season_peak": "春秋", "habitat": "深水岩礁/水草边缘"},
    {"slug": "northern-pike", "name": "Northern Pike", "season_peak": "春季", "habitat": "浅水水草区"},
    {"slug": "largemouth-bass", "name": "Largemouth Bass", "season_peak": "夏季", "habitat": "暖浅水沉木区"},
]

@app.get("/health")
def health():
    return {"ok": True, "service": "canfishwiki-api"}

@app.get("/api/species")
def species():
    return SPECIES
