from qiskit_aer.noise import (
    NoiseModel,
    depolarizing_error,
    amplitude_damping_error,
    phase_damping_error,
    ReadoutError
)
from app.models.noise import NoiseConfig

class NoiseModelBuilder:
    @staticmethod
    def build_noise_model(config: NoiseConfig) -> NoiseModel:
        noise_model = NoiseModel()
        
        # 1. Depolarizing Error (applied to all gates)
        if config.depolarizing_error > 0:
            # 1-qubit gate error
            error_1q = depolarizing_error(config.depolarizing_error, 1)
            noise_model.add_all_qubit_quantum_error(error_1q, ['u1', 'u2', 'u3', 'rz', 'sx', 'x', 'h', 'id'])
            
            # 2-qubit gate error (assumed slightly higher or same)
            error_2q = depolarizing_error(config.depolarizing_error, 2)
            noise_model.add_all_qubit_quantum_error(error_2q, ['cx', 'cz', 'swap'])

        # 2. Amplitude Damping
        if config.amplitude_damping > 0:
            error_ad = amplitude_damping_error(config.amplitude_damping)
            noise_model.add_all_qubit_quantum_error(error_ad, ['u1', 'u2', 'u3', 'rz', 'sx', 'x', 'h', 'id'])
            # For 2-qubit, apply tensor product approx
            error_ad_2q = error_ad.tensor(error_ad)
            noise_model.add_all_qubit_quantum_error(error_ad_2q, ['cx', 'cz'])

        # 3. Phase Damping
        if config.phase_damping > 0:
            error_pd = phase_damping_error(config.phase_damping)
            noise_model.add_all_qubit_quantum_error(error_pd, ['u1', 'u2', 'u3', 'rz', 'sx', 'x', 'h', 'id'])
            error_pd_2q = error_pd.tensor(error_pd)
            noise_model.add_all_qubit_quantum_error(error_pd_2q, ['cx', 'cz'])

        # 4. Measurement Error
        if config.measurement_error > 0:
            # Simple symmetric readout error
            p = config.measurement_error
            readout_error = ReadoutError([[1 - p, p], [p, 1 - p]])
            noise_model.add_all_qubit_readout_error(readout_error)

        return noise_model
