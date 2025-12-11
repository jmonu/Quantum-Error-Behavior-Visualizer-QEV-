import { useEffect, useRef } from 'react';

interface ErrorHeatmapProps {
    data: number[][];  // [steps][qubits] error matrix
    steps: number;
    qubits: number;
}

const ErrorHeatmap: React.FC<ErrorHeatmapProps> = ({ data, steps, qubits }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        if (!canvasRef.current || !data || data.length === 0) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Set canvas size with high DPI
        const cellSize = 40;
        const width = steps * cellSize;
        const height = qubits * cellSize;

        canvas.width = width;
        canvas.height = height;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;

        // Clear canvas
        ctx.clearRect(0, 0, width, height);

        // Medical color gradient: Healthy → Warning → Critical
        const getColor = (errorValue: number): string => {
            // errorValue ranges from 0 (healthy) to 1 (critical)
            const clamped = Math.max(0, Math.min(1, errorValue));

            if (clamped < 0.33) {
                // Healthy (green) to Early Warning (yellow-green)
                const t = clamped / 0.33;
                const r = Math.floor(0 + t * 200);
                const g = Math.floor(230 - t * 0);
                const b = Math.floor(100 - t * 100);
                return `rgb(${r}, ${g}, ${b})`;
            } else if (clamped < 0.66) {
                // Warning (yellow) phase
                const t = (clamped - 0.33) / 0.33;
                const r = Math.floor(200 + t * 55);
                const g = Math.floor(230 - t * 50);
                const b = 0;
                return `rgb(${r}, ${g}, ${b})`;
            } else {
                // Critical (red) phase
                const t = (clamped - 0.66) / 0.34;
                const r = 255;
                const g = Math.floor(180 - t * 130);
                const b = Math.floor(0 + t * 50);
                return `rgb(${r}, ${g}, ${b})`;
            }
        };

        // Draw cells
        for (let step = 0; step < steps; step++) {
            for (let qubit = 0; qubit < qubits; qubit++) {
                const errorValue = data[step]?.[qubit] || 0;
                const x = step * cellSize;
                const y = qubit * cellSize;

                // Fill cell with medical color
                ctx.fillStyle = getColor(errorValue);
                ctx.fillRect(x, y, cellSize, cellSize);

                // Add border
                ctx.strokeStyle = 'rgba(10, 10, 31, 0.3)';
                ctx.lineWidth = 1;
                ctx.strokeRect(x, y, cellSize, cellSize);

                // Add value text for high errors
                if (errorValue > 0.1) {
                    ctx.fillStyle = errorValue > 0.5 ? '#ffffff' : '#000000';
                    ctx.font = '10px Inter, sans-serif';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillText(
                        (errorValue * 100).toFixed(0) + '%',
                        x + cellSize / 2,
                        y + cellSize / 2
                    );
                }
            }
        }

        // Draw labels
        ctx.fillStyle = '#9ca3af';
        ctx.font = '12px Inter, sans-serif';

        // Qubit labels (Y-axis)
        for (let q = 0; q < qubits; q++) {
            ctx.textAlign = 'right';
            ctx.textBaseline = 'middle';
            ctx.fillText(`Q${q}`, -5, q * cellSize + cellSize / 2);
        }

        // Step labels (X-axis)
        for (let s = 0; s < Math.min(steps, 20); s++) {
            ctx.textAlign = 'center';
            ctx.textBaseline = 'top';
            ctx.fillText(`${s}`, s * cellSize + cellSize / 2, height + 5);
        }

    }, [data, steps, qubits]);

    return (
        <div className="bg-surface rounded-xl p-6 border border-gray-800">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Infection Spread Map</h3>
                <div className="flex gap-4 text-xs">
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded" style={{ backgroundColor: 'rgb(0, 230, 100)' }}></div>
                        <span className="text-gray-400">Healthy</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded" style={{ backgroundColor: 'rgb(255, 200, 0)' }}></div>
                        <span className="text-gray-400">Infected</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded" style={{ backgroundColor: 'rgb(255, 50, 50)' }}></div>
                        <span className="text-gray-400">Critical</span>
                    </div>
                </div>
            </div>

            <div className="overflow-auto">
                <div className="inline-block pl-10 pb-6">
                    <canvas ref={canvasRef} className="rounded-lg" />
                </div>
            </div>

            <div className="mt-4 text-xs text-gray-500 text-center">
                <span className="font-mono">X-axis: Circuit Depth (Gate Steps)</span>
                <span className="mx-4">|</span>
                <span className="font-mono">Y-axis: Qubits</span>
            </div>
        </div>
    );
};

export default ErrorHeatmap;
