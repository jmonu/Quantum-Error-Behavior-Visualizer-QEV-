from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.models.noise import NoiseConfig
from app.core.layout_manager import LayoutManager

router = APIRouter()

class LayoutRequest(BaseModel):
    qasm: str
    noise_config: NoiseConfig
    layout_id: str

@router.get("/available")
async def get_layouts():
    return LayoutManager.get_available_layouts()

@router.post("/run")
async def run_layout(request: LayoutRequest):
    try:
        result = LayoutManager.run_layout_simulation(
            request.qasm, 
            request.noise_config, 
            request.layout_id
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
