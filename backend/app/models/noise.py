from pydantic import BaseModel, Field

class NoiseConfig(BaseModel):
    depolarizing_error: float = Field(0.0, ge=0.0, le=1.0)
    amplitude_damping: float = Field(0.0, ge=0.0, le=1.0)
    phase_damping: float = Field(0.0, ge=0.0, le=1.0)
    measurement_error: float = Field(0.0, ge=0.0, le=1.0)

class SimulationRequest(BaseModel):
    qasm: str
    noise_config: NoiseConfig
    shots: int = 1000

class SimulationResult(BaseModel):
    ideal_counts: dict
    noisy_counts: dict
    error_matrix: list  # [time_step][qubit] -> probability
    fidelity: float
