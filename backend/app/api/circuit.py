from fastapi import APIRouter, UploadFile, File, HTTPException
from app.core.circuit_parser import CircuitParser
from app.models.circuit import CircuitResponse
import uuid

router = APIRouter()

@router.post("/upload", response_model=CircuitResponse)
async def upload_circuit(file: UploadFile = File(...)):
    if not file.filename.endswith(('.qasm', '.txt')):
        raise HTTPException(status_code=400, detail="Invalid file format. Please upload a .qasm file")
    
    try:
        content = await file.read()
        metadata = CircuitParser.get_circuit_from_file(content)
        
        return CircuitResponse(
            id=str(uuid.uuid4()),
            metadata=metadata
        )
    except ValueError as e:
        raise HTTPException(status_code=422, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")

@router.post("/parse", response_model=CircuitResponse)
async def parse_raw_qasm(qasm: str):
    try:
        metadata = CircuitParser.parse_qasm(qasm)
        return CircuitResponse(
            id=str(uuid.uuid4()),
            metadata=metadata
        )
    except ValueError as e:
        raise HTTPException(status_code=422, detail=str(e))
