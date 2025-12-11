# QEV+ (Quantum Error Visualizer Plus)

The Microscopic Debugger for Quantum Circuits. A cinematic, story-driven visualization tool for understanding quantum error propagation.

## 🚀 Features

- **Cinematic Landing Page**: Immersive "Quantum Crime Scene" aesthetic.
- **Medical Metaphor UI**: Visualize errors as "infections" spreading through qubits.
- **Real-time Simulation**: Adjust noise parameters (depolarizing, damping) and see immediate effects.
- **Interactive Visualizations**:
  - **Infection Heatmap**: Green (Healthy) → Red (Critical) error spread.
  - **Fidelity EKG**: Heartbeat-style monitor for quantum state health.
  - **Hotspot Detection**: Identify exact gates causing decoherence.
- **Sample Circuits**: Built-in support for Bell, GHZ, and Grover search circuits.

## 🛠️ Technology Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v3
- **Backend**: FastAPI, Qiskit, Numpy
- **Visualization**: Chart.js, HTML5 Canvas

## 🏁 Getting Started

### Prerequisites

- Node.js (v18+)
- Python (v3.9+)
- npm

### 1. Backend Setup

Navigate to the backend directory and set up the Python environment:

```bash
cd backend
python -m venv venv

# Windows
.\venv\Scripts\activate

# Mac/Linux
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

Start the backend server:

```bash
python -m uvicorn app.main:app --reload
```

The API will be available at `http://localhost:8000`.

### 2. Frontend Setup

Open a new terminal and navigate to the frontend directory:

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`.

## 🧪 Simulation Guide

1. **Load a Circuit**: Choose a sample (Bell, GHZ, Grover) or upload a QASM file.
2. **Configure Noise**: Use the sliders in the "Noise Configuration" panel to simulate different environments.
3. **Run Simulation**: Click "Run Simulation" to start the physics engine.
4. **Analyze**: View the Heatmap and Fidelity Chart to diagnose your circuit's health.

## 📄 License

MIT License
