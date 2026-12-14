import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  initializeAuth,
  loginUser,
  registerUser,
  logoutUser,
} from '../services/authService';

// AuthContext stores the authentication state
export const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

// AuthProvider manages authentication state and initialization
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // `loading` is reserved for the initial session check. Form submissions
  // keep their routes mounted so errors and entered values remain visible.
  const login = async (data) => {
    const response = await loginUser(data);
    setUser(response.user);
    setIsAuthenticated(true);
    return response.user;
  };

  const register = async (data) => {
    const response = await registerUser(data);
    setUser(response.user);
    setIsAuthenticated(true);
    return response.user;
  };

  const logout = async () => {
    await logoutUser();
    setUser(null);
    setIsAuthenticated(false);
  };

  // Initialize auth on mount
  useEffect(() => {
    const initAuth = async () => {
      try {
        const { user: initializedUser, isAuthenticated: initializedAuth } = await initializeAuth();
        setUser(initializedUser);
        setIsAuthenticated(initializedAuth);
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated,
      loading,
      login,
      register,
      logout,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook that combines useAuth with loading state
export const useAuthStatus = () => {
  const { user, isAuthenticated, loading, login, register, logout } = useAuth();

  return {
    user,
    isAuthenticated,
    loading,
    login,
    register,
    logout,
  };
};
