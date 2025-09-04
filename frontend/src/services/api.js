import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const shortenUrl = async (originalUrl) => {
  try {
    const response = await API.post('/shorten', { originalUrl });
    return response.data;
  } catch (error) {
    console.error('Error shortening URL:', error);
    throw error.response?.data || { error: 'Failed to shorten URL' };
  }
};

export const getUrlStats = async (shortId) => {
  try {
    const response = await API.get(`/url/${shortId}/stats`);
    return response.data;
  } catch (error) {
    console.error('Error getting URL stats:', error);
    throw error.response?.data || { error: 'Failed to get URL stats' };
  }
};
