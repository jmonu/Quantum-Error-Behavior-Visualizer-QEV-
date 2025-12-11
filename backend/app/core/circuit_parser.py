from qiskit import QuantumCircuit
from app.models.circuit import CircuitMetadata, QuantumGate
import io

class CircuitParser:
    @staticmethod
    def parse_qasm(qasm_content: str) -> CircuitMetadata:
        try:
            # Create circuit from QASM string
            circuit = QuantumCircuit.from_qasm_str(qasm_content)
            
            # Extract gates
            gates = []
            for instruction in circuit.data:
                gate_name = instruction.operation.name
                # Get qubit indices
                qubits = [circuit.find_bit(q).index for q in instruction.qubits]
                # Get parameters if any
                params = instruction.operation.params
                
                gates.append(QuantumGate(
                    name=gate_name,
                    qubits=qubits,
                    params=[float(p) for p in params]
                ))
            
            return CircuitMetadata(
                num_qubits=circuit.num_qubits,
                depth=circuit.depth(),
                gates=gates,
                qasm=qasm_content
            )
        except Exception as e:
            raise ValueError(f"Failed to parse QASM: {str(e)}")

    @staticmethod
    def get_circuit_from_file(file_content: bytes) -> CircuitMetadata:
        qasm_str = file_content.decode('utf-8')
        return CircuitParser.parse_qasm(qasm_str)
