import api from './axios';

export const login = async (credentials) => {
    await api.get('/sanctum/csrf-cookie', {
        baseURL: 'http://localhost:8000',
    });

    const response = await api.post(
        '/v1/login',
        credentials
    );

    return response.data;
};

export const getUser = async () => {
    const response = await api.get('/v1/user');

    return response.data;
};

export const logout = async () => {
    const response = await api.post('/v1/logout');

    return response.data;
};