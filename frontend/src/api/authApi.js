import api, { setTokens, clearTokens } from './axios';

export const authApi = {
  async register(email, username, password) {
    const response = await api.post('/auth/register', {
      email,
      username,
      password
    });

    const { accessToken, refreshToken, user } = response.data.data;
    setTokens(accessToken, refreshToken);

    return { user, accessToken, refreshToken };
  },

  async login(email, password) {
    const response = await api.post('/auth/login', { email, password });

    const { accessToken, refreshToken, user } = response.data.data;
    setTokens(accessToken, refreshToken);

    return { user, accessToken, refreshToken };
  },

  async logout() {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      // Ignore logout errors
    } finally {
      clearTokens();
    }
  },

  async getMe() {
    const response = await api.get('/auth/me');
    return response.data.data.user;
  },

  async refreshToken(refreshToken) {
    const response = await api.post('/auth/refresh', { refreshToken });
    return response.data.data;
  }
};

export default authApi;
