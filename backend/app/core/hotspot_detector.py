from qiskit import QuantumCircuit
from app.models.noise import NoiseConfig
from app.core.error_engine import ErrorPropagationEngine
from typing import List, Dict

class HotspotDetector:
    @staticmethod
    def detect_hotspots(qasm: str, noise_config: NoiseConfig) -> List[Dict]:
        """
        Identify gates that cause the most fidelity drop.
        Method:
        1. Run baseline noisy simulation -> Get Fidelity F_base
        2. For each gate i:
           - Remove noise ONLY for this gate (or imperfect approx: remove gate?)
           - No, "remove noise for this specific gate" is hard in global noise model.
           - Alternative approach: 'Leave One Out' - What if this gate was ideal?
           - Run simulation -> Get Fidelity F_ideal_i
           - Impact = F_ideal_i - F_base
        
        Since our NoiseModelBuilder applies noise globally based on gate names, 
        making one specific gate instance ideal is tricky without custom transpilation passes.
        
        Simplified Alternative for Hackathon:
        - Use the per-step fidelity drop from ErrorPropagationEngine.
        - The step with the largest drop in state fidelity is the hotspot.
        """
        
        circuit = QuantumCircuit.from_qasm_str(qasm)
        
        # Get stepwise errors to analyze drops
        # We need to run the engine to get density matrices or intermediate fidelities.
        # Start by reusing the engine logic but extracting step fidelities.
        
        # Let's just run the engine once
        result = ErrorPropagationEngine.simulate(circuit, noise_config)
        error_matrix = result["error_matrix"] 
        # error_matrix is [step][qubit_error]
        
        # We need step-wise global fidelity to find the "drop"
        # The engine currently returns final fidelity.
        # Let's modify engine or infer from error matrix average?
        # A good proxy for "Error incurred at this step" is the increase in error from step i-1 to i.
        
        hotspots = []
        
        # Parse gates for mapping
        operations = [op for op in circuit.data if op.operation.name not in ['measure', 'barrier']]
        
        previous_avg_error = 0.0
        
        for i, step_errors in enumerate(error_matrix):
            if i >= len(operations):
                break
                
            current_avg_error = sum(step_errors) / len(step_errors) if step_errors else 0
            error_contribution = max(0, current_avg_error - previous_avg_error)
            
            op = operations[i]
            gate_name = op.operation.name
            qubits = [circuit.find_bit(q).index for q in op.qubits]
            gate_str = f"{gate_name} {qubits}"
            
            hotspots.append({
                "gate": gate_str,
                "error": float(f"{error_contribution:.4f}"),
                "timestep": i
            })
            
            previous_avg_error = current_avg_error
            
        # Sort by error contribution descending
        hotspots.sort(key=lambda x: x["error"], reverse=True)
        
        return hotspots[:5] # Return top 5
