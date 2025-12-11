const LoadingSpinner = ({ message = "Simulating quantum errors..." }: { message?: string }) => {
    return (
        <div className="flex flex-col items-center justify-center p-12">
            {/* Quantum Decoherence Wave Animation */}
            <div className="relative w-24 h-24 mb-6">
                <div className="absolute inset-0 border-4 border-primary/30 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                <div className="absolute inset-2 border-4 border-secondary/50 border-t-transparent rounded-full animate-spin" style={{ animationDuration: '1.5s', animationDirection: 'reverse' }}></div>
                <div className="absolute inset-4 border-4 border-accent/70 border-t-transparent rounded-full animate-spin" style={{ animationDuration: '2s' }}></div>
            </div>

            <p className="text-gray-400 animate-pulse">{message}</p>
        </div>
    );
};

export default LoadingSpinner;
