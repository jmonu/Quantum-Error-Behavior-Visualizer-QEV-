import { useEffect, useState } from 'react';

const Hero = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    return (
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-background via-background to-surface">
            {/* Animated Background */}
            <div className="absolute inset-0 opacity-20">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary rounded-full filter blur-3xl animate-pulse-slow"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary rounded-full filter blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
            </div>

            {/* Main Content */}
            <div className={`relative z-10 text-center px-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                {/* Sup titletitle */}
                <div className="inline-block px-6 py-2 mb-6 border border-primary/30 rounded-full bg-surface/50 backdrop-blur-sm">
                    <span className="text-primary font-semibold tracking-wider text-sm uppercase">
                        The Microscopic Debugger for Quantum Circuits
                    </span>
                </div>

                {/* Main Title */}
                <h1 className="text-7xl md:text-8xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-secondary animate-float">
                    QEV+
                </h1>

                {/* Subtitle with Typewriter Effect */}
                <p className="text-2xl md:text-3xl text-gray-300 mb-4 font-light">
                    Watch Your <span className="text-error font-semibold">Quantum Errors</span> Spread
                </p>
                <p className="text-xl text-gray-400 mb-12 max-w-3xl mx-auto">
                    The first surgical microscope for quantum noise. See errors propagate in real-time,
                    diagnose fidelity collapse, and save your quantum circuits before they die.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                    <a
                        href="#simulator"
                        className="group relative px-8 py-4 bg-primary text-black font-bold rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-primary/50"
                    >
                        <span className="relative z-10">Start Autopsy</span>
                        <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </a>

                    <a
                        href="#demo"
                        className="px-8 py-4 border-2 border-primary/50 text-primary font-semibold rounded-xl hover:bg-primary/10 hover:border-primary transition-all duration-300"
                    >
                        Watch Demo →
                    </a>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce">
                    <div className="flex flex-col items-center gap-2">
                        <span className="text-sm text-gray-500 uppercase tracking-wider">Explore</span>
                        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                </div>
            </div>

            {/* Floating Circuit Animation (Decorative) */}
            <div className="absolute top-20 right-10 opacity-10">
                <svg width="200" height="200" viewBox="0 0 200 200" className="animate-spin-slow">
                    <circle cx="100" cy="100" r="80" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary" />
                    <circle cx="100" cy="50" r="10" fill="currentColor" className="text-accent" />
                    <circle cx="100" cy="150" r="10" fill="currentColor" className="text-secondary" />
                    <line x1="100" y1="60" x2="100" y2="140" stroke="currentColor" strokeWidth="2" className="text-primary" />
                </svg>
            </div>
        </div>
    );
};

export default Hero;
