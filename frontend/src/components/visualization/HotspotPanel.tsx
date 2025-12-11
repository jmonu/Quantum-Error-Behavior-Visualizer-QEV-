interface Hotspot {
    gate: string;
    position: number;
    error_contribution: number;
    severity: string;
}

interface HotspotPanelProps {
    hotspots: Hotspot[];
}

const HotspotPanel: React.FC<HotspotPanelProps> = ({ hotspots }) => {
    const getSeverityDisplay = (severity: string | undefined) => {
        const sev = (severity || 'low').toLowerCase();
        switch (sev) {
            case 'critical':
                return { icon: '🔴', color: 'text-error', bg: 'bg-error/10', border: 'border-error/50' };
            case 'high':
                return { icon: '🟠', color: 'text-orange-500', bg: 'bg-orange-500/10', border: 'border-orange-500/50' };
            case 'medium':
                return { icon: '🟡', color: 'text-yellow-500', bg: 'bg-yellow-500/10', border: 'border-yellow-500/50' };
            default:
                return { icon: '🟢', color: 'text-accent', bg: 'bg-accent/10', border: 'border-accent/50' };
        }
    };

    const getTreatment = (gate: string | undefined) => {
        const gateName = (gate || '').toLowerCase();
        if (gateName.includes('cx') || gateName.includes('cnot')) {
            return 'Consider replacing with CZ + single-qubit rotations';
        }
        if (gateName.includes('t')) {
            return 'Decompose T gate or use error mitigation';
        }
        return 'Apply error-suppression techniques';
    };

    return (
        <div className="bg-surface rounded-xl p-6 border border-gray-800">
            <div className="mb-4">
                <h3 className="text-lg font-semibold">Diagnostic Report: Error Hotspots</h3>
                <p className="text-sm text-gray-500">Gates contributing most to fidelity loss</p>
            </div>

            {hotspots && hotspots.length > 0 ? (
                <div className="space-y-3">
                    {hotspots.slice(0, 5).map((hotspot, index) => {
                        const severity = getSeverityDisplay(hotspot?.severity);
                        return (
                            <div
                                key={index}
                                className={`p-4 rounded-lg border ${severity.border} ${severity.bg} hover:scale-102 transition-transform cursor-pointer`}
                            >
                                <div className="flex items-start justify-between mb-2">
                                    <div className="flex items-center gap-3">
                                        <span className="text-2xl">{severity.icon}</span>
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <span className="font-mono font-bold text-white">{hotspot?.gate || 'Unknown'}</span>
                                                <span className="text-xs text-gray-500">@ Step {hotspot?.position || 0}</span>
                                            </div>
                                            <div className={`text-xs font-semibold ${severity.color}`}>
                                                {hotspot?.severity || 'Low'} Severity
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-xs text-gray-500">Error Contrib.</div>
                                        <div className={`text-lg font-bold font-mono ${severity.color}`}>
                                            {((hotspot?.error_contribution || 0) * 100).toFixed(1)}%
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-3 pt-3 border-t border-gray-700/50">
                                    <div className="text-xs text-gray-400">
                                        <span className="font-semibold text-accent">💊 Treatment: </span>
                                        {getTreatment(hotspot?.gate)}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            ) : (
                <div className="text-center py-8 text-gray-500">
                    <div className="text-4xl mb-2">🏥</div>
                    <p>No critical hotspots detected</p>
                    <p className="text-xs">Your circuit is relatively healthy</p>
                </div>
            )}
        </div>
    );
};

export default HotspotPanel;
