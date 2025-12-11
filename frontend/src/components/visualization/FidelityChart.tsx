import React, { useEffect, useRef } from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

interface FidelityChartProps {
    data: { noise: number; fidelity: number }[];
}

const FidelityChart: React.FC<FidelityChartProps> = ({ data }) => {
    const chartData = {
        labels: data.map((d, i) => `Step ${i}`),
        datasets: [
            {
                label: 'Fidelity',
                data: data.map(d => d.fidelity * 100),
                borderColor: 'rgb(0, 240, 255)',
                backgroundColor: 'rgba(0, 240, 255, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.1,
                pointBackgroundColor: 'rgb(0, 240, 255)',
                pointBorderColor: '#0a0a1f',
                pointHoverRadius: 6,
                pointRadius: 4
            }
        ]
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            },
            tooltip: {
                backgroundColor: 'rgba(18, 18, 43, 0.95)',
                titleColor: '#00f0ff',
                bodyColor: '#e6e6ff',
                borderColor: '#00f0ff',
                borderWidth: 1,
                padding: 12,
                displayColors: false,
                callbacks: {
                    label: (context: any) => `Fidelity: ${context.parsed.y.toFixed(2)}%`
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                max: 100,
                grid: {
                    color: 'rgba(0, 240, 255, 0.1)',
                    lineWidth: 1
                },
                ticks: {
                    color: '#9ca3af',
                    callback: (value: any) => value + '%'
                },
                title: {
                    display: true,
                    text: 'Quantum State Health (%)',
                    color: '#9ca3af',
                    font: {
                        size: 12
                    }
                }
            },
            x: {
                grid: {
                    color: 'rgba(0, 240, 255, 0.05)'
                },
                ticks: {
                    color: '#9ca3af'
                }
            }
        }
    };

    // Determine health status based on fidelity
    const currentFidelity = data[data.length - 1]?.fidelity * 100 || 0;
    const getHealthStatus = () => {
        if (currentFidelity > 80) return { text: 'Healthy', color: 'text-accent', icon: '💚' };
        if (currentFidelity > 50) return { text: 'Degraded', color: 'text-yellow-500', icon: '💛' };
        if (currentFidelity > 20) return { text: 'Critical', color: 'text-error', icon: '🧡' };
        return { text: 'Flatline', color: 'text-gray-500', icon: '💀' };
    };

    const status = getHealthStatus();

    return (
        <div className="bg-surface rounded-xl p-6 border border-gray-800">
            <div className="flex justify-between items-center mb-4">
                <div>
                    <h3 className="text-lg font-semibold">Fidelity Life Support</h3>
                    <p className="text-sm text-gray-500">Quantum state vital signs</p>
                </div>
                <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-background border border-primary/30">
                    <span className="text-2xl">{status.icon}</span>
                    <div>
                        <div className="text-xs text-gray-500">Status</div>
                        <div className={`text-sm font-bold ${status.color}`}>{status.text}</div>
                    </div>
                    <div className="ml-4">
                        <div className="text-xs text-gray-500">Fidelity</div>
                        <div className="text-2xl font-bold text-primary font-mono">{currentFidelity.toFixed(1)}%</div>
                    </div>
                </div>
            </div>

            <div className="h-64">
                <Line data={chartData} options={options} />
            </div>

            <div className="mt-4 text-center text-xs text-gray-500">
                <span className="font-mono">EKG-style quantum state monitor</span>
            </div>
        </div>
    );
};

export default FidelityChart;
