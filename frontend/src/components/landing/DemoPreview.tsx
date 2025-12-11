import { useState } from 'react';

const DemoPreview = () => {
    const [activeTab, setActiveTab] = useState<'before' | 'after'>('before');

    return (
        <section id="demo" className="py-24 bg-surface">
            <div className="max-w-7xl mx-auto px-8">
                <div className="text-center mb-12">
                    <h2 className="text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                        See The Invisible
                    </h2>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        Watch quantum errors spread in real-time, just like watching a disease progress through a patient
                    </p>
                </div>

                {/* Before/After Toggle */}
                <div className="flex justify-center mb-8">
                    <div className="inline-flex rounded-xl bg-background p-1 border border-gray-700">
                        <button
                            onClick={() => setActiveTab('before')}
                            className={`px-8 py-3 rounded-lg font-semibold transition-all ${activeTab === 'before'
                                    ? 'bg-primary text-black'
                                    : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            Before: Ideal
                        </button>
                        <button
                            onClick={() => setActiveTab('after')}
                            className={`px-8 py-3 rounded-lg font-semibold transition-all ${activeTab === 'after'
                                    ? 'bg-error text-white'
                                    : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            After: With Noise
                        </button>
                    </div>
                </div>

                {/* Comparison Content */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Visual Representation */}
                    <div className="bg-background rounded-2xl p-8 border border-gray-800">
                        <h3 className="text-2xl font-semibold mb-6">
                            {activeTab === 'before' ? '💚 Perfect Qubit Health' : '🔴 Infection Spread'}
                        </h3>

                        <div className="relative h-64 rounded-xl overflow-hidden">
                            {activeTab === 'before' ? (
                                <div className="h-full flex items-center justify-center bg-gradient-to-br from-accent/20 to-primary/20">
                                    <div className="text-center">
                                        <div className="text-8xl mb-4">✨</div>
                                        <div className="text-xl font-semibold text-accent">100% Fidelity</div>
                                        <div className="text-sm text-gray-400 mt-2">All qubits healthy</div>
                                    </div>
                                </div>
                            ) : (
                                <div className="h-full flex items-center justify-center bg-gradient-to-br from-error/20 to-orange-500/20">
                                    <div className="text-center">
                                        <div className="text-8xl mb-4 animate-pulse">☠️</div>
                                        <div className="text-xl font-semibold text-error">62% Fidelity</div>
                                        <div className="text-sm text-gray-400 mt-2">Multiple critical errors</div>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="mt-6 space-y-3">
                            {activeTab === 'before' ? (
                                <>
                                    <div className="flex items-center gap-3 text-accent">
                                        <span className="text-2xl">✓</span>
                                        <span>No decoherence</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-accent">
                                        <span className="text-2xl">✓</span>
                                        <span>Perfect gate operations</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-accent">
                                        <span className="text-2xl">✓</span>
                                        <span>Zero measurement error</span>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className="flex items-center gap-3 text-error">
                                        <span className="text-2xl">✗</span>
                                        <span>5% depolarizing noise infected</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-error">
                                        <span className="text-2xl">✗</span>
                                        <span>Gate errors propagating</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-error">
                                        <span className="text-2xl">✗</span>
                                        <span>Entanglement spreading errors</span>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Metrics */}
                    <div className="space-y-6">
                        <div className="bg-background rounded-2xl p-6 border border-gray-800">
                            <div className="text-sm text-gray-500 mb-2">Fidelity</div>
                            <div className={`text-5xl font-bold ${activeTab === 'before' ? 'text-accent' : 'text-error'}`}>
                                {activeTab === 'before' ? '100.0%' : '62.3%'}
                            </div>
                            <div className="mt-4 h-2 bg-gray-800 rounded-full overflow-hidden">
                                <div
                                    className={`h-full transition-all duration-500 ${activeTab === 'before' ? 'bg-accent' : 'bg-error'
                                        }`}
                                    style={{ width: activeTab === 'before' ? '100%' : '62%' }}
                                ></div>
                            </div>
                        </div>

                        <div className="bg-background rounded-2xl p-6 border border-gray-800">
                            <div className="text-sm text-gray-500 mb-2">Error Rate</div>
                            <div className={`text-5xl font-bold ${activeTab === 'before' ? 'text-gray-600' : 'text-orange-500'}`}>
                                {activeTab === 'before' ? '0.0%' : '37.7%'}
                            </div>
                            <div className="mt-4 h-2 bg-gray-800 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-orange-500 transition-all duration-500"
                                    style={{ width: activeTab === 'before' ? '0%' : '38%' }}
                                ></div>
                            </div>
                        </div>

                        <div className="bg-background rounded-2xl p-6 border border-gray-800">
                            <div className="text-sm text-gray-500 mb-4">Diagnosis</div>
                            <p className="text-gray-300">
                                {activeTab === 'before'
                                    ? 'Circuit operating at optimal conditions with no detectable errors.'
                                    : 'Critical infection detected at CNOT gates. Immediate intervention recommended.'}
                            </p>
                        </div>
                    </div>
                </div>

                {/* CTA */}
                <div className="text-center mt-12">
                    <a
                        href="#simulator"
                        className="inline-block px-8 py-4 bg-gradient-to-r from-primary to-accent text-black font-bold rounded-xl hover:scale-105 transition-transform"
                    >
                        Try It Yourself →
                    </a>
                </div>
            </div>
        </section>
    );
};

export default DemoPreview;
