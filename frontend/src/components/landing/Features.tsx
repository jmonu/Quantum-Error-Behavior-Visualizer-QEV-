const Features = () => {
    const features = [
        {
            icon: "🔬",
            title: "Error Microscope",
            description: "Watch errors spread gate-by-gate like a disease through your quantum circuit"
        },
        {
            icon: "💔",
            title: "Fidelity Life Support",
            description: "Medical-grade EKG showing your quantum state's health in real-time"
        },
        {
            icon: "🔥",
            title: "Hotspot Detector",
            description: "Identify the exact gates killing your fidelity with forensic precision"
        },
        {
            icon: "🗺️",
            title: "Layout Immunity",
            description: "Test different architectures to find the most resilient configuration"
        },
        {
            icon: "🎬",
            title: "Cinema Mode",
            description: "Play, pause, rewind—control error propagation like a movie"
        },
        {
            icon: "🛠️",
            title: "Circuit Surgery",
            description: "Fix failing gates interactively and watch fidelity recover"
        }
    ];

    return (
        <section id="features" className="py-24 bg-background">
            <div className="max-w-7xl mx-auto px-8">
                <div className="text-center mb-16">
                    <h2 className="text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                        The Diagnostic Toolkit
                    </h2>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        From black-box guessing to visual storytelling—see the invisible, diagnose the complex
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="group p-8 rounded-2xl border border-gray-800 bg-surface/30 hover:bg-surface hover:border-primary/50 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-primary/20"
                        >
                            <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                                {feature.icon}
                            </div>
                            <h3 className="text-2xl font-semibold mb-3 text-white group-hover:text-primary transition-colors">
                                {feature.title}
                            </h3>
                            <p className="text-gray-400 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
