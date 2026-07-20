import axios from './axios';

const login = (body) => {
  const url = '/auth/login';

  return axios.post(url, body).then((response) => {
    console.log('LOGIN RESPONSE:', response);

    // Backend ka pura response save karo
    localStorage.setItem('user', JSON.stringify(response.data));

    console.log('USER SAVED:', localStorage.getItem('user'));

    return response.data;
  });
};

const signup = (body) => {
  const url = '/auth/signup';
  return axios.post(url, body).then((response) => response.data);
};

const logout = () => {
  localStorage.removeItem('user');
};

const getCurrentUser = () => {
  const user = localStorage.getItem('user');

  if (!user || user === 'undefined') {
    return null;
  }

  try {
    return JSON.parse(user);
  } catch (error) {
    console.error('Invalid user data in localStorage:', error);
    localStorage.removeItem('user');
    return null;
  }
};

const AuthService = {
  login,
  signup,
  logout,
  getCurrentUser,
};

export default AuthService;
