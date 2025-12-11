import React from 'react';

interface NoiseConfig {
    depolarizing_error: number;
    amplitude_damping: number;
    phase_damping: number;
    measurement_error: number;
}

interface NoisePanelProps {
    config: NoiseConfig;
    onChange: (newConfig: NoiseConfig) => void;
}

const NoisePanel: React.FC<NoisePanelProps> = ({ config, onChange }) => {
    const handleChange = (key: keyof NoiseConfig, value: number) => {
        onChange({ ...config, [key]: value });
    };

    return (
        <div className="bg-surface p-6 rounded-xl border border-gray-800">
            <h3 className="text-xl font-semibold mb-6 text-white flex items-center">
                <span className="w-2 h-2 bg-primary rounded-full mr-3 animate-pulse"></span>
                Noise Configuration
            </h3>

            <div className="space-y-6">
                <Slider
                    label="Depolarizing Error"
                    value={config.depolarizing_error}
                    onChange={(v) => handleChange('depolarizing_error', v)}
                    color="accent"
                />
                <Slider
                    label="Amplitude Damping"
                    value={config.amplitude_damping}
                    onChange={(v) => handleChange('amplitude_damping', v)}
                    color="secondary"
                />
                <Slider
                    label="Phase Damping"
                    value={config.phase_damping}
                    onChange={(v) => handleChange('phase_damping', v)}
                    color="primary"
                />
                <Slider
                    label="Measurement Error"
                    value={config.measurement_error}
                    onChange={(v) => handleChange('measurement_error', v)}
                    color="error"
                />
            </div>
        </div>
    );
};

const Slider: React.FC<{ label: string; value: number; onChange: (v: number) => void; color: string }> = ({ label, value, onChange, color }) => (
    <div className="space-y-2">
        <div className="flex justify-between text-sm">
            <span className="text-gray-300">{label}</span>
            <span className="font-mono text-primary">{value.toFixed(3)}</span>
        </div>
        <div className="relative group">
            <div className={`absolute -inset-1 blur opacity-25 group-hover:opacity-50 transition duration-1000 bg-${color}`}></div>
            <input
                type="range"
                min="0"
                max="0.2"
                step="0.001"
                value={value}
                onChange={(e) => onChange(parseFloat(e.target.value))}
                className="relative w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary"
            />
        </div>
    </div>
);

export default NoisePanel;
