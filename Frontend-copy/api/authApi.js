import { api } from './axios';

export const register = async (data) => {
  console.log('Register data:', data)
  const res = await api.post('/auth/register', data);
  return res.data;
};

export const login = async (data) => {
  console.log(data)
  const res = await api.post('/auth/login', data);
  return res.data;
};
