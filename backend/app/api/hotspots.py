from fastapi import APIRouter, HTTPException
from app.models.noise import SimulationRequest
from app.core.hotspot_detector import HotspotDetector

router = APIRouter()

@router.post("/")
async def get_hotspots(request: SimulationRequest):
    try:
        hotspots = HotspotDetector.detect_hotspots(request.qasm, request.noise_config)
        return hotspots
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
