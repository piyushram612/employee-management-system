import api from './api';

const AuthService = {
    login: async (username, password) => {
        const response = await api.post('/auth/signin', {
            username,
            password,
        });
        if (response.data.token) {
            localStorage.setItem('user', JSON.stringify(response.data));
        }
        return response.data;
    },

    logout: () => {
        // Optionally call server to invalidate refresh token
        // api.post('/auth/signout');
        localStorage.removeItem('user');
    },

    getCurrentUser: () => {
        return JSON.parse(localStorage.getItem('user'));
    },

    register: (username, email, password) => {
        return api.post('/auth/signup', {
            username,
            email,
            password
        });
    }
};

export default AuthService;
