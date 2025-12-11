import requests
import json

# Test backend simulation API
url = "http://localhost:8000/api/simulate"

payload = {
    "qasm": """OPENQASM 2.0;
include "qelib1.inc";
qreg q[2];
creg c[2];
h q[0];
cx q[0], q[1];
measure q[0] -> c[0];
measure q[1] -> c[1];""",
    "noise_config": {
        "depolarizing_error": 0.05,
        "amplitude_damping": 0.0,
        "phase_damping": 0.0,
        "measurement_error": 0.0
    },
    "shots": 1000
}

print("Testing simulation endpoint...")
try:
    response = requests.post(url, json=payload, timeout=10)
    print(f"Status Code: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
except Exception as e:
    print(f"Error: {e}")
