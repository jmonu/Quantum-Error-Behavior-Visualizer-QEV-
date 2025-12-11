import React, { useCallback, useState } from 'react';
import { api } from '../../services/api';

interface CircuitUploaderProps {
    onUploadSuccess: (circuitId: string) => void;
}

const CircuitUploader: React.FC<CircuitUploaderProps> = ({ onUploadSuccess }) => {
    const [dragActive, setDragActive] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleDrag = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    }, []);

    const handleDrop = useCallback(async (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            await handleUpload(e.dataTransfer.files[0]);
        }
    }, []);

    const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            await handleUpload(e.target.files[0]);
        }
    };

    const handleUpload = async (file: File) => {
        if (!file.name.endsWith('.qasm')) {
            setError("Please upload a .qasm file");
            return;
        }

        setLoading(true);
        setError(null);
        try {
            const response = await api.uploadCircuit(file);
            onUploadSuccess(response.id);
        } catch (err: any) {
            setError(err.message || "Upload failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-xl mx-auto p-4">
            <div
                className={`relative border-2 border-dashed rounded-xl p-8 transition-all duration-300 ${dragActive
                        ? "border-primary bg-primary/10 scale-105"
                        : "border-gray-600 hover:border-primary/50 bg-surface"
                    }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
            >
                <input
                    type="file"
                    id="circuit-upload"
                    className="hidden"
                    accept=".qasm"
                    onChange={handleChange}
                />

                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className={`p-4 rounded-full bg-background transition-transform duration-500 ${loading ? "animate-pulse" : ""}`}>
                        <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                    </div>

                    <div>
                        <p className="text-xl font-medium text-white mb-2">
                            {loading ? "Processing Quantum Circuit..." : "Upload QASM File"}
                        </p>
                        <p className="text-gray-400">
                            Drag and drop or <label htmlFor="circuit-upload" className="text-primary hover:text-primary/80 cursor-pointer font-medium">browse</label>
                        </p>
                    </div>

                    {error && (
                        <div className="text-error text-sm bg-error/10 px-4 py-2 rounded-lg animate-bounce">
                            {error}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CircuitUploader;
