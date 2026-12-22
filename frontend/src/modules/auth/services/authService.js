import api, { initializeCsrf } from "../../../api/axios";

const authService = {
    async login(credentials) {
        await initializeCsrf();

        const response = await api.post("/v1/login", {
            email: credentials.email,
            password: credentials.password,
            remember: credentials.remember,
        });

        return response.data;
    },

    async getUser() {
        const response = await api.get("/v1/user");

        return response.data;
    },

    async logout() {
        const response = await api.post("/v1/logout");

        return response.data;
    },
};

export default authService;