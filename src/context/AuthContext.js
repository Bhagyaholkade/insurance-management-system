import React, { useState, useContext, createContext, useEffect } from 'react';
import { DUMMY_USERS } from '../data/dummyData';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState(DUMMY_USERS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const storedUser = localStorage.getItem('insure_user');
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
      } catch (error) {
        console.error('Error loading user:', error);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    try {
      const foundUser = users[email];
      if (foundUser && foundUser.password === password) {
        const userData = { ...foundUser };
        delete userData.password;
        
        setUser(userData);
        localStorage.setItem('insure_user', JSON.stringify(userData));
        
        return { success: true, user: userData };
      }
      
      return { 
        success: false, 
        error: 'Invalid email or password. Please try again.' 
      };
    } catch (error) {
      return { 
        success: false, 
        error: 'Login failed. Please try again later.' 
      };
    } finally {
      setLoading(false);
    }
  };

  const register = async (name, email, password) => {
    setLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    try {
      if (users[email]) {
        return { 
          success: false, 
          error: 'An account with this email already exists.' 
        };
      }
      
      const newId = Math.max(...Object.values(users).map(u => u.id)) + 1;
      const newUser = {
        id: newId,
        name,
        email,
        password,
        role: 'customer',
        joinDate: new Date().toISOString().split('T')[0]
      };
      
      const updatedUsers = { ...users, [email]: newUser };
      setUsers(updatedUsers);
      
      const userData = { ...newUser };
      delete userData.password;
      
      setUser(userData);
      localStorage.setItem('insure_user', JSON.stringify(userData));
      
      return { success: true, user: userData };
    } catch (error) {
      return { 
        success: false, 
        error: 'Registration failed. Please try again.' 
      };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('insure_user');
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      users, 
      login, 
      logout, 
      register, 
      loading 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};