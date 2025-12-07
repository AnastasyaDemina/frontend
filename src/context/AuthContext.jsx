import React, { createContext, useState, useContext, useEffect } from 'react';
import { authAPI } from '../utils/api';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Проверка авторизации при загрузке
  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      try {
        // Проверяем токен на сервере
        verifyToken(token).then(isValid => {
          if (isValid) {
            setUser(JSON.parse(userData));
            setIsAuthenticated(true);
          }
        });
      } catch (error) {
        console.error('Error verifying token:', error);
        logout();
      }
    }
    
    setLoading(false);
  }, []);

  // Функция проверки токена
  const verifyToken = async (token) => {
    try {
      const response = await authAPI.verify(token);
      return response.data.success;
    } catch (error) {
      return false;
    }
  };

  // Вход
  const login = async (email, password) => {
    try {
      const response = await authAPI.login({ email, password });
      
      if (response.data.success) {
        const { token, user } = response.data;
        
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
        
        setUser(user);
        setIsAuthenticated(true);
        
        toast.success('Вход выполнен успешно!');
        return { success: true };
      } else {
        toast.error(response.data.error || 'Ошибка входа');
        return { success: false, error: response.data.error };
      }
    } catch (error) {
      toast.error(error.response?.data?.error || 'Ошибка соединения');
      return { success: false, error: 'Connection error' };
    }
  };

  // Регистрация
  const register = async (username, email, password) => {
    try {
      const response = await authAPI.register({ username, email, password });
      
      if (response.data.success) {
        const { token, user } = response.data;
        
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
        
        setUser(user);
        setIsAuthenticated(true);
        
        toast.success('Регистрация выполнена успешно!');
        return { success: true };
      } else {
        toast.error(response.data.error || 'Ошибка регистрации');
        return { success: false, error: response.data.error };
      }
    } catch (error) {
      toast.error(error.response?.data?.error || 'Ошибка соединения');
      return { success: false, error: 'Connection error' };
    }
  };

  // Выход
  const logout = () => {
    authAPI.logout();
    setUser(null);
    setIsAuthenticated(false);
    toast.success('Вы вышли из системы');
  };

  // Обновление профиля
  const updateProfile = async (profileData) => {
    try {
      // Здесь нужно добавить API вызов для обновления профиля
      // Пока просто обновляем локально
      const updatedUser = { ...user, ...profileData };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      toast.success('Профиль обновлен!');
      return { success: true };
    } catch (error) {
      toast.error('Ошибка обновления профиля');
      return { success: false };
    }
  };

  // Проверка роли
  const isAdmin = () => {
    return user?.role_id === 1;
  };

  const value = {
    user,
    isAuthenticated,
    loading,
    login,
    register,
    logout,
    updateProfile,
    isAdmin
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};