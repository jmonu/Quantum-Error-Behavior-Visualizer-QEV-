import React from 'react';

interface SampleCircuitsProps {
    onSelect: (qasm: string) => void;
}

const samples = [
    {
        name: "Bell State",
        description: "2-qubit entangled state",
        qasm: `OPENQASM 2.0;
include "qelib1.inc";
qreg q[2];
creg c[2];
h q[0];
cx q[0], q[1];
measure q[0] -> c[0];
measure q[1] -> c[1];`
    },
    {
        name: "GHZ State",
        description: "3-qubit maximal entanglement",
        qasm: `OPENQASM 2.0;
include "qelib1.inc";
qreg q[3];
creg c[3];
h q[0];
cx q[0], q[1];
cx q[1], q[2];
measure q[0] -> c[0];
measure q[1] -> c[1];
measure q[2] -> c[2];`
    },
    {
        name: "Grover Search",
        description: "2-qubit search algorithm",
        qasm: `OPENQASM 2.0;
include "qelib1.inc";
qreg q[2];
creg c[2];
h q[0];
h q[1];
cz q[0], q[1];
h q[0];
h q[1];
z q[0];
z q[1];
cz q[0], q[1];
h q[0];
h q[1];
measure q[0] -> c[0];
measure q[1] -> c[1];`
    }
];

const SampleCircuits: React.FC<SampleCircuitsProps> = ({ onSelect }) => {
    const [selected, setSelected] = React.useState<string | null>(null);

    const handleSelect = (s: typeof samples[0]) => {
        setSelected(s.name);
        onSelect(s.qasm);
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {samples.map((s) => (
                <button
                    key={s.name}
                    onClick={() => handleSelect(s)}
                    className={`p-4 rounded-xl border text-left transition-all group ${selected === s.name
                            ? 'border-primary bg-primary/10 shadow-[0_0_15px_rgba(0,240,255,0.2)]'
                            : 'border-gray-700 hover:border-primary bg-surface/50 hover:bg-surface'
                        }`}
                >
                    <div className="flex justify-between items-center mb-1">
                        <h3 className="font-semibold text-white group-hover:text-primary transition-colors">{s.name}</h3>
                        <span className="text-secondary opacity-0 group-hover:opacity-100 transition-opacity">Load →</span>
                    </div>
                    <p className="text-sm text-gray-400">{s.description}</p>
                </button>
            ))}
        </div>
    );
};

export default SampleCircuits;
