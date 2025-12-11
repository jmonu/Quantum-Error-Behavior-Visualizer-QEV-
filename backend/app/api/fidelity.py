from fastapi import APIRouter, HTTPException
from app.models.noise import SimulationRequest
from app.core.error_engine import ErrorPropagationEngine

router = APIRouter()

@router.post("/")
async def get_fidelity(request: SimulationRequest):
    try:
        from qiskit import QuantumCircuit
        circuit = QuantumCircuit.from_qasm_str(request.qasm)
        result = ErrorPropagationEngine.simulate(circuit, request.noise_config)
        return {"fidelity": result["fidelity"]}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/sweep")
async def get_fidelity_sweep(request: SimulationRequest):
    """
    Sweep depolarizing error from 0.0 to 0.1 in 10 steps.
    """
    try:
        from qiskit import QuantumCircuit
        import numpy as np
        
        circuit = QuantumCircuit.from_qasm_str(request.qasm)
        base_config = request.noise_config
        
        points = []
        # Sweep range: 0.0 to 0.1 (common range for NISQ)
        # IF user provided a specific non-zero noise, we might want to sweep THAT specific parameter.
        # For simplicity: Always sweep depolarizing error for now.
        
        noise_values = np.linspace(0.0, 0.1, 10)
        
        for val in noise_values:
            # Create config copy with modified error
            # Note: Pydantic model copy
            config = base_config.model_copy(update={"depolarizing_error": float(val)})
            
            result = ErrorPropagationEngine.simulate(circuit, config)
            points.append({
                "noise": float(val),
                "fidelity": result["fidelity"]
            })
            
        return points
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
