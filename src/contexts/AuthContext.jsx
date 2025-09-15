import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for stored JWT token on app load
    const token = localStorage.getItem('contractsAppToken');
    const userData = localStorage.getItem('contractsAppUser');
    
    if (token && userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (error) {
        console.error('Error parsing stored user data:', error);
        localStorage.removeItem('contractsAppToken');
        localStorage.removeItem('contractsAppUser');
      }
    }
    
    setIsLoading(false);
  }, []);

  const login = async (username, password) => {
    setIsLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock authentication - accept any username with password 'test123'
    if (password === 'test123') {
      const userData = {
        id: '1',
        username,
        email: `${username.toLowerCase().replace(' ', '.')}@example.com`,
        role: 'admin'
      };
      
      // Generate mock JWT token
      const mockToken = `mock-jwt-${Date.now()}-${Math.random().toString(36).substring(7)}`;
      
      // Store in localStorage
      localStorage.setItem('contractsAppToken', mockToken);
      localStorage.setItem('contractsAppUser', JSON.stringify(userData));
      
      setUser(userData);
      setIsLoading(false);
      return { success: true };
    } else {
      setIsLoading(false);
      return { 
        success: false, 
        error: 'Invalid credentials. Please use password: test123' 
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('contractsAppToken');
    localStorage.removeItem('contractsAppUser');
    setUser(null);
  };

  const value = {
    user,
    isLoading,
    login,
    logout,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};