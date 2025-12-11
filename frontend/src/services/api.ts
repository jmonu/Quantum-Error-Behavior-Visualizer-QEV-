import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

const client = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const api = {
    uploadCircuit: async (file: File) => {
        const formData = new FormData();
        formData.append('file', file);
        const response = await client.post('/circuit/upload', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        return response.data;
    },

    parseQasm: async (qasm: string) => {
        const response = await client.post('/circuit/parse', null, { params: { qasm } });
        return response.data;
    },

    runSimulation: async (qasm: string, noiseConfig: any, shots: number = 1000) => {
        const response = await client.post('/simulate', {
            qasm,
            noise_config: noiseConfig,
            shots
        });
        return response.data;
    },

    getHotspots: async (qasm: string, noiseConfig: any) => {
        const response = await client.post('/hotspots', {
            qasm,
            noise_config: noiseConfig
        });
        return response.data;
    },

    getLayouts: async () => {
        const response = await client.get('/layouts/available');
        return response.data;
    },

    runLayoutSimulation: async (qasm: string, noiseConfig: any, layoutId: string) => {
        const response = await client.post('/layouts/run', {
            qasm,
            noise_config: noiseConfig,
            layout_id: layoutId
        });
        return response.data;
    }
};
