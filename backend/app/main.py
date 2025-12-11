from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import circuit, simulate, fidelity, hotspots, layouts

app = FastAPI(
    title="Quantum Error Behavior Visualizer (QEV+)",
    description="Backend API for visualizing quantum error propagation and fidelity.",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # Vite default port
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers (commented out until modules are created)
app.include_router(circuit.router, prefix="/api/circuit", tags=["Circuit"])
app.include_router(simulate.router, prefix="/api/simulate", tags=["Simulation"])
# app.include_router(noise.router, prefix="/api/noise", tags=["Noise"])
app.include_router(fidelity.router, prefix="/api/fidelity", tags=["Fidelity"])
app.include_router(hotspots.router, prefix="/api/hotspots", tags=["Hotspots"])
app.include_router(layouts.router, prefix="/api/layouts", tags=["Layouts"])

@app.get("/")
async def root():
    return {"message": "Welcome to QEV+ API"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}
