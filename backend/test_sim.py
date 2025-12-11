from app.core.error_engine import ErrorPropagationEngine
from qiskit import QuantumCircuit
from app.models.noise import NoiseConfig

# Test Bell State
qasm = """OPENQASM 2.0;
include "qelib1.inc";
qreg q[2];
creg c[2];
h q[0];
cx q[0], q[1];
measure q[0] -> c[0];
measure q[1] -> c[1];"""

print("Creating circuit from QASM...")
circuit = QuantumCircuit.from_qasm_str(qasm)
print(f"Circuit created: {circuit.num_qubits} qubits, {len(circuit.data)} gates")

print("\nCreating noise config...")
noise_config = NoiseConfig(depolarizing_error=0.05)
print(f"Noise config: {noise_config}")

print("\nRunning simulation...")
try:
    result = ErrorPropagationEngine.simulate(circuit, noise_config)
    print(f"\nSUCCESS!")
    print(f"Keys in result: {result.keys()}")
    print(f"Fidelity: {result['fidelity']}")
    print(f"Error matrix shape: {len(result['error_matrix'])} steps")
    if result['error_matrix']:
        print(f"  Each step has {len(result['error_matrix'][0])} qubit errors")
except Exception as e:
    print(f"\nFAILURE!")
    print(f"Error: {str(e)}")
    import traceback
    traceback.print_exc()
