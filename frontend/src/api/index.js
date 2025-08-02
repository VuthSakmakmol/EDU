import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:4120',
  withCredentials: true
});

export default api;
