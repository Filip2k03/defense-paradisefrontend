import axios from 'axios';

// IMPORTANT: For Android emulators, localhost is 10.0.2.2
// For iOS emulators or web, 127.0.0.1 or localhost works.
// For physical devices, use your computer's local Wi-Fi IP address (e.g., 192.168.1.X)
const BASE_URL = 'http://127.0.0.1:8000/api/';

export const api = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Interceptor to attach JWT token to every request automatically
export const setAuthToken = (token: string | null) => {
    if (token) {
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
        delete api.defaults.headers.common['Authorization'];
    }
};