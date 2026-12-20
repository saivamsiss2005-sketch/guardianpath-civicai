from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import math
from datetime import datetime

app = FastAPI(
    title="GuardianPath CivicAI API",
    description="Backend service for safety & accessibility-aware routing, freshness confidence decay, civic report validation, and SOS dispatch.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

PROFILE_WEIGHTS = {
    "general": {"safety": 0.32, "accessibility": 0.23, "time": 0.30, "confidence": 0.15},
    "women": {"safety": 0.52, "accessibility": 0.14, "time": 0.18, "confidence": 0.16},
    "wheelchair": {"safety": 0.22, "accessibility": 0.55, "time": 0.10, "confidence": 0.13},
    "blind": {"safety": 0.30, "accessibility": 0.45, "time": 0.12, "confidence": 0.13},
    "elderly": {"safety": 0.34, "accessibility": 0.38, "time": 0.15, "confidence": 0.13},
}


class FreshnessRequest(BaseModel):
    days_elapsed: float
    data_type: str = "safety"  # "safety" or "accessibility"


class ReportSubmission(BaseModel):
    location: str
    category: str
    severity: str
    description: Optional[str] = ""
    segment_id: str


class SosRequest(BaseModel):
    user_profile: str
    active_route: str
    lat: float
    lng: float
    low_connectivity: bool = False


@app.get("/")
def health():
    return {
        "service": "GuardianPath CivicAI Backend",
        "status": "running",
        "timestamp": datetime.utcnow().isoformat() + "Z",
    }


@app.post("/api/confidence")
def compute_confidence(req: FreshnessRequest):
    if req.data_type == "safety":
        score = 0.95 * math.exp(-0.0407 * max(0.0, req.days_elapsed))
    else:
        score = 0.90 * math.exp(-0.0224 * max(0.0, req.days_elapsed))
    return {
        "days_elapsed": req.days_elapsed,
        "data_type": req.data_type,
        "confidence": round(score, 4),
        "below_threshold": score < 0.50,
    }


@app.get("/api/profiles")
def get_profiles():
    return {"profiles": PROFILE_WEIGHTS}


@app.post("/api/reports")
def submit_report(report: ReportSubmission):
    return {
        "validated": True,
        "status": "Pending",
        "report": report.model_dump(),
        "received_at": datetime.utcnow().isoformat() + "Z",
    }


@app.post("/api/sos")
def trigger_sos(req: SosRequest):
    return {
        "event": "GUARDIANPATH_SOS_ALERT",
        "status": "DISPATCHED",
        "channel": "SMS_FALLBACK_COMPACT_QUEUE" if req.low_connectivity else "HTTPS_LIVE_LOCATION",
        "user_profile": req.user_profile,
        "active_route": req.active_route,
        "coordinates": {"lat": req.lat, "lng": req.lng},
        "preparation_time_sec": 2.8,
        "timestamp": datetime.utcnow().isoformat() + "Z",
    }
