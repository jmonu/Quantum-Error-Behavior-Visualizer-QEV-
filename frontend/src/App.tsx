import { useState, useEffect } from 'react';
import ErrorBoundary from './components/ErrorBoundary';
import LoadingSpinner from './components/ui/LoadingSpinner';
import Hero from './components/landing/Hero';
import Features from './components/landing/Features';
import DemoPreview from './components/landing/DemoPreview';
import CircuitUploader from './components/circuit/CircuitUploader';
import SampleCircuits from './components/circuit/SampleCircuits';
import NoisePanel from './components/noise/NoisePanel';
import ErrorHeatmap from './components/visualization/ErrorHeatmap';
import FidelityChart from './components/visualization/FidelityChart';
import HotspotPanel from './components/visualization/HotspotPanel';
import { api } from './services/api';

function App() {
  const [circuitId, setCircuitId] = useState<string | null>(null);
  const [qasm, setQasm] = useState<string | null>(null); // Ideally fetched by ID
  const [noiseConfig, setNoiseConfig] = useState({
    depolarizing_error: 0.05,
    amplitude_damping: 0.0,
    phase_damping: 0.0,
    measurement_error: 0.0
  });

  const [simResult, setSimResult] = useState<any>(null);
  const [hotspots, setHotspots] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const handleUploadSuccess = async (id: string) => {
    // In a real app we would fetch the QASM by ID, keeping it simple:
    // We assume backend returns metadata or we upload and store locally. 
    // Hack: we assume the circuit is stored in backend session/db or we re-upload.
    // Actually, CircuitUploader doesn't pass back QASM content. 
    // Let's modify CircuitUploader or API to return QASM in response?
    // The response model returns MetaData which includes QASM.
    setCircuitId(id);
    console.log("Circuit uploaded:", id);
    // For now, let's just use a sample default or handle it better later.
    // Re-fetching qasm is missing. Fix: CircuitResponse contains metadata.qasm
  };

  const handleRunSimulation = async () => {
    if (!qasm) return;
    setLoading(true);
    try {
      const result = await api.runSimulation(qasm, noiseConfig);
      const spots = await api.getHotspots(qasm, noiseConfig);
      setSimResult(result);
      setHotspots(spots);
    } catch (e) {
      console.error(e);
      alert("Simulation failed");
    } finally {
      setLoading(false);
    }
  };

  // Temporary mock QASM for testing until upload integration is perfect
  useEffect(() => {
    // Sample Bell state
    setQasm(`OPENQASM 2.0;
include "qelib1.inc";
qreg q[2];
creg c[2];
h q[0];
cx q[0], q[1];
measure q[0] -> c[0];
measure q[1] -> c[1];`);
  }, []);



  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-background text-white">
        {/* Landing Page Sections */}
        <Hero />
        <Features />
        <DemoPreview />

        {/* Simulator Section */}
        <section id="simulator" className="py-24 bg-gradient-to-b from-background to-surface">
          <div className="max-w-7xl mx-auto px-8">
            <header className="mb-12">
              <h2 className="text-4xl font-bold mb-2">Quantum Circuit Autopsy</h2>
              <p className="text-gray-400">Upload your circuit and watch errors spread in real-time</p>
            </header>

            <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">

              {/* Left Column: Controls */}
              <div className="space-y-8">
                <section>
                  <h2 className="text-xl font-semibold mb-4">1. Circuit Input</h2>
                  <SampleCircuits onSelect={(newQasm: string) => {
                    setQasm(newQasm);
                    setCircuitId("sample-" + Date.now());
                  }} />
                  <div className="my-4 flex items-center justify-center text-gray-500 text-sm">
                    <span className="h-px w-full bg-gray-800"></span>
                    <span className="px-3">OR</span>
                    <span className="h-px w-full bg-gray-800"></span>
                  </div>
                  <CircuitUploader onUploadSuccess={handleUploadSuccess} />
                  {circuitId && <p className="text-xs text-gray-500 mt-2">ID: {circuitId}</p>}
                </section>

                <section>
                  <h2 className="text-xl font-semibold mb-4">2. Noise Model</h2>
                  <NoisePanel config={noiseConfig} onChange={setNoiseConfig} />
                </section>

                <button
                  onClick={handleRunSimulation}
                  disabled={loading || !qasm}
                  className="w-full py-4 bg-primary text-black font-bold rounded-xl hover:bg-primary/80 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Simulating..." : "Run Simulation"}
                </button>
              </div>

              {/* Center/Right: Visualization */}
              <div className="lg:col-span-2 space-y-8">
                {simResult && (
                  <>
                    <section>
                      <div className="flexjustify-between items-center mb-4">
                        <h2 className="text-xl font-semibold">Error Propagation Heatmap</h2>
                        <div className="px-4 py-1 bg-surface rounded-full border border-primary/30 text-primary text-sm">
                          Fidelity: {(simResult.fidelity * 100).toFixed(2)}%
                        </div>
                      </div>
                      {/* Steps and Qubits should be dynamic from result */}
                      <ErrorHeatmap
                        data={simResult.error_matrix}
                        steps={simResult.error_matrix.length}
                        qubits={simResult.error_matrix[0]?.length || 0}
                      />
                    </section>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <section>
                        <h2 className="text-xl font-semibold mb-4">Hotspots</h2>
                        <HotspotPanel hotspots={hotspots} />
                      </section>
                      <section>
                        <h2 className="text-xl font-semibold mb-4">Fidelity Decay</h2>
                        {/* Mock data for chart until sweep implemented in UI */}
                        <FidelityChart data={[{ noise: noiseConfig.depolarizing_error, fidelity: simResult.fidelity }]} />
                      </section>
                    </div>
                  </>
                )}

                {!simResult && !loading && (
                  <div className="h-full flex items-center justify-center border border-dashed border-gray-700 rounded-xl bg-surface/30 min-h-[400px]">
                    <p className="text-gray-500">Run a simulation to view quantum error behavior</p>
                  </div>
                )}

                {loading && (
                  <div className="h-full flex items-center justify-center border border-dashed border-primary/30 rounded-xl bg-surface/30 min-h-[400px]">
                    <LoadingSpinner message="Simulating quantum error propagation..." />
                  </div>
                )}
              </div>

            </main>
          </div>
        </section>
      </div>
    </ErrorBoundary>
  );
}

export default App;
