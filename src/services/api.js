import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getHistoricalData = async (symbol, start, end) => {
  try {
    const response = await api.get('/historical', {
      params: { symbol, start, end }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching historical data:', error);
    throw error;
  }
};

export const predictStock = async (symbol, days, model) => {
  try {
    const response = await api.post('/predict', {
      symbol,
      days,
      model
    });
    return response.data;
  } catch (error) {
    console.error('Error predicting stock:', error);
    throw error;
  }
};

export const getAvailableModels = async () => {
  try {
    const response = await api.get('/models');
    return response.data;
  } catch (error) {
    console.error('Error fetching models:', error);
    throw error;
  }
};
