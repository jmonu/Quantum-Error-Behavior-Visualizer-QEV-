from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator
from qiskit.quantum_info import state_fidelity
from app.models.noise import NoiseConfig
from app.core.noise_models import NoiseModelBuilder
import numpy as np

class ErrorPropagationEngine:
    @staticmethod
    def simulate(circuit: QuantumCircuit, noise_config: NoiseConfig):
        """
        Simplified simulation that avoids complex density matrix tracking.
        Returns basic error matrix and fidelity calculation.
        """
        # 1. Ideal Simulation
        ideal_sim = AerSimulator(method='statevector')
        # Create copy without measurements for statevector
        ideal_circuit = circuit.copy()
        try:
            ideal_circuit.remove_final_measurements()
        except:
            pass  # No measurements to remove
        
        ideal_circuit.save_statevector()
        t_ideal = transpile(ideal_circuit, ideal_sim)
        job_ideal = ideal_sim.run(t_ideal)
        result_ideal = job_ideal.result()
        ideal_statevector = result_ideal.data(0)['statevector']
        
        # Get counts from original circuit with measurements
        t_ideal_counts = transpile(circuit, ideal_sim)
        job_ideal_counts = ideal_sim.run(t_ideal_counts, shots=1000)
        ideal_counts = job_ideal_counts.result().get_counts()
        
        # 2. Noisy Simulation
        noise_model = NoiseModelBuilder.build_noise_model(noise_config)
        noisy_sim = AerSimulator(noise_model=noise_model, method='density_matrix')
        
        # Statevector for fidelity (without measurements)
        noisy_circuit = circuit.copy()
        try:
            noisy_circuit.remove_final_measurements()
        except:
            pass
        
        noisy_circuit.save_density_matrix()
        t_noisy_dm = transpile(noisy_circuit, noisy_sim)
        job_noisy_dm = noisy_sim.run(t_noisy_dm)
        result_noisy_dm = job_noisy_dm.result()
        noisy_density_matrix = result_noisy_dm.data(0)['density_matrix']
        
        # Counts from noisy simulation with measurements
        t_noisy_counts = transpile(circuit, noisy_sim)
        job_noisy_counts = noisy_sim.run(t_noisy_counts, shots=1000)
        noisy_counts = job_noisy_counts.result().get_counts()
        
        # 3. Calculate Fidelity
        fidelity = state_fidelity(ideal_statevector, noisy_density_matrix)
        
        # 4. Create simplified error matrix
        # For visualization: approximate gate-by-gate error contribution
        error_matrix = ErrorPropagationEngine._create_simplified_error_matrix(
            circuit, noise_config
        )
        
        return {
            "ideal_counts": ideal_counts,
            "noisy_counts": noisy_counts,
            "error_matrix": error_matrix,
            "fidelity": float(fidelity)
        }
    
    @staticmethod
    def _create_simplified_error_matrix(circuit: QuantumCircuit, noise_config: NoiseConfig):
        """
        Create a simplified error matrix for visualization.
        Each row = circuit depth step
        Each column = qubit
        Value = accumulated error probability at that step
        """
        n_qubits = circuit.num_qubits
        error_matrix = []
        
        # Base error rates from noise config
        base_depo_error = noise_config.depolarizing_error
        base_amp_damping = noise_config.amplitude_damping
        base_phase_damping = noise_config.phase_damping
        
        # Track accumulated error per qubit
        qubit_errors = [0.0] * n_qubits
        
        for instruction in circuit.data:
            gate_name = instruction.operation.name
            
            # Skip measurements and barriers
            if gate_name in ['measure', 'barrier']:
                continue
            
            # Get qubits this gate acts on
            qubits = [circuit.find_bit(qubit).index for qubit in instruction.qubits]
            
            # Calculate error contribution for this gate
            gate_error = 0.0
            if gate_name in ['cx', 'cnot', 'cz', 'swap']:
                # Two-qubit gates have higher error
                gate_error = base_depo_error * 2.0
            elif gate_name in ['h', 'x', 'y', 'z', 's', 't', 'rx', 'ry', 'rz']:
                # Single-qubit gates
                gate_error = base_depo_error
            else:
                # Unknown gate, assume single-qubit error
                gate_error = base_depo_error
            
            # Add damping errors
            gate_error += base_amp_damping + base_phase_damping
            
            # Update affected qubits
            for q in qubits:
                qubit_errors[q] = min(1.0, qubit_errors[q] + gate_error)
            
            # Save snapshot of current error state
            error_matrix.append(qubit_errors.copy())
        
        # If no gates were found, return at least one row
        if not error_matrix:
            error_matrix = [[0.0] * n_qubits]
        
        return error_matrix
