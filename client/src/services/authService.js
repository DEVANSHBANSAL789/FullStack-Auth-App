import axios from 'axios';
const API_BASE = '/api/auth';


export const setAuthData = (token, user) => {
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
};

export const getAuthData = () => {
  const token = localStorage.getItem('token');
  const user  = JSON.parse(localStorage.getItem('user') || 'null');
  return { token, user };
};


export const clearAuthData = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

export const isAuthenticated = () => {
  const { token } = getAuthData();
  if (!token) return false;
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    if (payload.exp * 1000 < Date.now()) {
      clearAuthData(); 
      return false;
    }
    return true;
  } catch {
    clearAuthData();
    return false;
  }
};


export const registerUser = async ({ name, dateOfBirth, email, password }) => {
  const res = await axios.post(`${API_BASE}/register`, {
    name,
    dateOfBirth,
    email,
    password,
  });
  return res.data; 
};

export const loginUser = async ({ email, password }) => {
  const res = await axios.post(`${API_BASE}/login`, { email, password });
  return res.data; 
};
