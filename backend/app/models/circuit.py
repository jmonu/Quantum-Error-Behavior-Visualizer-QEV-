from pydantic import BaseModel
from typing import List, Optional, Dict, Any

class QuantumGate(BaseModel):
    name: str
    qubits: List[int]
    params: List[float] = []

class CircuitMetadata(BaseModel):
    num_qubits: int
    depth: int
    gates: List[QuantumGate]
    qasm: str

class CircuitResponse(BaseModel):
    id: str
    metadata: CircuitMetadata
    message: str = "Circuit parsed successfully"
