import axios from 'axios';
import AuthService from './auth.service';

const api = axios.create({
    baseURL: 'http://localhost:8080/api/v1', // Gateway URL
    headers: {
        'Content-Type': 'application/json',
    },
});

api.interceptors.request.use(
    (config) => {
        const token = AuthService.getCurrentUser()?.token;
        if (token) {
            config.headers['Authorization'] = 'Bearer ' + token;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

api.interceptors.response.use(
    (response) => {
        return response;
    },
    async (error) => {
        const originalConfig = error.config;

        if (originalConfig.url !== "/auth/signin" && error.response) {
            // Access Token was expired
            if (error.response.status === 401 && !originalConfig._retry) {
                originalConfig._retry = true;

                try {
                    const rs = await api.post("/auth/refreshtoken", {
                        refreshToken: AuthService.getCurrentUser().refreshToken,
                    });

                    const { accessToken } = rs.data;

                    // Update Local Storage
                    const user = AuthService.getCurrentUser();
                    user.token = accessToken;
                    localStorage.setItem("user", JSON.stringify(user));

                    return api(originalConfig);
                } catch (_error) {
                    AuthService.logout();
                    window.location.href = "/login";
                    return Promise.reject(_error);
                }
            }
        }

        return Promise.reject(error);
    }
);

export default api;
