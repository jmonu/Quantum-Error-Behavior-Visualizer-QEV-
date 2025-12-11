from fastapi import APIRouter, HTTPException
from app.models.noise import SimulationRequest, SimulationResult
from app.core.circuit_parser import CircuitParser
from app.core.error_engine import ErrorPropagationEngine

router = APIRouter()

@router.post("/", response_model=SimulationResult)
async def run_simulation(request: SimulationRequest):
    try:
        # Parse circuit
        circuit_metadata = CircuitParser.parse_qasm(request.qasm)
        # We need the actual Qiskit circuit object for simulation
        from qiskit import QuantumCircuit
        circuit = QuantumCircuit.from_qasm_str(request.qasm)
        
        # Run simulation
        result = ErrorPropagationEngine.simulate(circuit, request.noise_config)
        
        return SimulationResult(
            ideal_counts=result["ideal_counts"],
            noisy_counts=result["noisy_counts"],
            error_matrix=result["error_matrix"],
            fidelity=result["fidelity"]
        )
    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Simulation failed: {str(e)}")
