import axios from 'axios';

const API_URL = 'http://localhost:5099/api';

// Authentication endpoints handled via AuthContext directly

export const analyzeVegetableType = async (imageFile) => {
  const formData = new FormData();
  formData.append('image', imageFile);
  
  const response = await axios.post(`${API_URL}/analyze/vegetable`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
  return response.data.data;
};

export const analyzeFreshness = async (filename, type) => {
  const response = await axios.post(`${API_URL}/analyze/freshness`, { filename, type });
  return response.data.data;
};

export const analyzeDisease = async (filename, type, freshnessScore, confidence, freshnessStatus) => {
  const response = await axios.post(`${API_URL}/analyze/disease`, { 
    filename, type, freshness_score: freshnessScore, confidence, freshness_status: freshnessStatus 
  });
  return response.data.data;
};

export const getHistory = async () => {
  const response = await axios.get(`${API_URL}/history`);
  return response.data;
};

export const getReport = async (id) => {
  const response = await axios.get(`${API_URL}/report/${id}`);
  return response.data;
};

export const getDashboardStats = async () => {
  const response = await axios.get(`${API_URL}/dashboard/stats`);
  return response.data;
};
