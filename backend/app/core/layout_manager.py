from qiskit import QuantumCircuit, transpile
from qiskit.transpiler import CouplingMap
from app.models.noise import NoiseConfig
from app.core.error_engine import ErrorPropagationEngine
from typing import List, Dict, Any

class LayoutManager:
    @staticmethod
    def get_available_layouts() -> List[Dict[str, Any]]:
        return [
            {"id": "linear", "name": "Linear Chain", "description": "Qubits connected in a line (0-1-2...)"},
            {"id": "grid", "name": "2D Grid", "description": "Qubits connected in a square grid"},
            {"id": "fake_toronto", "name": "Fake Toronto (27 qubits)", "description": "IBM Toronto backend topology"},
            {"id": "fake_lagos", "name": "Fake Lagos (7 qubits)", "description": "IBM Lagos backend topology"}
        ]

    @staticmethod
    def get_coupling_map(layout_id: str, num_qubits: int) -> CouplingMap:
        if layout_id == "linear":
            return CouplingMap.from_line(num_qubits)
        elif layout_id == "grid":
            # Simple grid approximation (rows x cols)
            rows = int(num_qubits ** 0.5)
            cols = num_qubits // rows + (1 if num_qubits % rows else 0)
            return CouplingMap.from_grid(rows, cols)
        else:
            # For fake backends, we'd normally load from qiskit_ibm_runtime.fake_provider
            # For hackathon simplicity/dependency minimization, we can hardcode small maps 
            # or return linear as fallback if package missing.
            # Let's return a predefined map for "fake_lagos" (7 qubits)
            # 0-1-2
            #   |
            #   3
            #   |
            # 5-4-6 (This is approximate H-shape of lagos/jakarta)
            if layout_id == "fake_lagos":
                edges = [[0,1], [1,0], [1,2], [2,1], [1,3], [3,1], [3,5], [5,3], [4,5], [5,4], [5,6], [6,5]]
                return CouplingMap(edges)
            elif layout_id == "fake_toronto":
                # Fallback to linear for large ones if map not ready
                return CouplingMap.from_line(num_qubits)
        return CouplingMap.from_line(num_qubits)

    @staticmethod
    def run_layout_simulation(qasm: str, noise_config: NoiseConfig, layout_id: str):
        circuit = QuantumCircuit.from_qasm_str(qasm)
        n = circuit.num_qubits
        
        # 1. Get Coupling Map
        coupling_map = LayoutManager.get_coupling_map(layout_id, n)
        
        # 2. Transpile circuit for this map
        # This will insert SWAPs if connectivity is not satisfied
        t_circuit = transpile(circuit, coupling_map=coupling_map, optimization_level=1)
        
        # 3. Run Simulation on transpiled circuit
        # Note: Transpiled circuit might have MORE gates (SWAPs), increasing error.
        result = ErrorPropagationEngine.simulate(t_circuit, noise_config)
        
        return {
            "layout": layout_id,
            "original_depth": circuit.depth(),
            "transpiled_depth": t_circuit.depth(),
            "fidelity": result["fidelity"],
            "error_matrix": result["error_matrix"]
        }
