import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
    children: ReactNode;
    fallback?: ReactNode;
}

interface State {
    hasError: boolean;
    error?: Error;
}

class ErrorBoundary extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error };
    }

    componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error('Error Boundary caught:', error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            if (this.props.fallback) {
                return this.props.fallback;
            }

            return (
                <div className="min-h-screen flex items-center justify-center bg-background p-8">
                    <div className="max-w-2xl w-full bg-surface border border-error/50 rounded-2xl p-8 text-center">
                        <div className="text-6xl mb-4">⚠️</div>
                        <h2 className="text-3xl font-bold text-error mb-4">Quantum Circuit Failure</h2>
                        <p className="text-gray-400 mb-6">
                            The simulation encountered a critical error. This could be due to an invalid circuit,
                            unsupported operations, or a backend issue.
                        </p>
                        <div className="bg-background/50 rounded-lg p-4 mb-6 text-left overflow-auto max-h-40">
                            <code className="text-sm text-gray-500">
                                {this.state.error?.message || 'Unknown error'}
                            </code>
                        </div>
                        <button
                            onClick={() => window.location.reload()}
                            className="px-8 py-3 bg-primary text-black font-semibold rounded-xl hover:bg-primary/80 transition-colors"
                        >
                            Restart Application
                        </button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
