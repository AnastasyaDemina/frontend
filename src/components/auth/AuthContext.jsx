import React, { createContext, useState, useEffect, useContext } from 'react';
import { auth } from '../../utils/authVerify';

const AuthContext = createContext({});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = auth.getUser();
    if (storedUser) {
      // Проверяем токен при загрузке
      auth.verifyToken().then(isValid => {
        if (isValid) {
          setUser(storedUser);
        } else {
          setUser(null);
        }
        setLoading(false);
      });
    } else {
      setLoading(false);
    }
  }, []);

  const login = (token, userData) => {
    auth.setAuthData(token, userData);
    setUser(userData);
  };

  const logout = () => {
    auth.logout();
    setUser(null);
  };

  const updateUser = (userData) => {
    const token = auth.getToken();
    auth.setAuthData(token, userData);
    setUser(userData);
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      loading, 
      login, 
      logout, 
      updateUser,
      isAuthenticated: auth.isAuthenticated
    }}>
      {children}
    </AuthContext.Provider>
  );
};