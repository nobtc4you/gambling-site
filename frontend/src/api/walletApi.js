import api from './axios';

export const walletApi = {
  async getBalance() {
    const response = await api.get('/wallet/balance');
    return response.data.data.wallet;
  },

  async deposit(amount, description = 'Deposit') {
    const response = await api.post('/wallet/deposit', { amount, description });
    return response.data.data;
  },

  async withdraw(amount, description = 'Withdrawal') {
    const response = await api.post('/wallet/withdraw', { amount, description });
    return response.data.data;
  },

  async placeBet(amount, gameType, gameRoundId) {
    const response = await api.post('/wallet/bet', {
      amount,
      gameType,
      gameRoundId
    });
    return response.data.data;
  },

  async recordWin(amount, gameType, gameRoundId, multiplier) {
    const response = await api.post('/wallet/win', {
      amount,
      gameType,
      gameRoundId,
      multiplier
    });
    return response.data.data;
  },

  async getTransactions(options = {}) {
    const params = new URLSearchParams();
    if (options.page) params.append('page', options.page);
    if (options.limit) params.append('limit', options.limit);
    if (options.type) params.append('type', options.type);
    if (options.startDate) params.append('startDate', options.startDate);
    if (options.endDate) params.append('endDate', options.endDate);

    const response = await api.get(`/transactions?${params.toString()}`);
    return response.data.data;
  },

  async getTransaction(id) {
    const response = await api.get(`/transactions/${id}`);
    return response.data.data.transaction;
  },

  async getTransactionStats() {
    const response = await api.get('/transactions/stats');
    return response.data.data.stats;
  }
};

export default walletApi;
