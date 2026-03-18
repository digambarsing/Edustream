import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ Load user from session
  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  // ✅ SIGNUP (supports multiple users)
  const signup = ({ name, email, password, userType }) => {
    const existingUsers = JSON.parse(localStorage.getItem('users')) || [];

    const userExists = existingUsers.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );

    if (userExists) {
      throw new Error('User already exists');
    }

    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password,
      userType,
      createdAt: new Date().toISOString(),
    };

    const updatedUsers = [...existingUsers, newUser];

    localStorage.setItem('users', JSON.stringify(updatedUsers));
    localStorage.setItem('currentUser', JSON.stringify(newUser));

    setUser(newUser);
    return newUser;
  };

  // ✅ LOGIN
  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('users')) || [];

    const foundUser = users.find(
      (u) =>
        u.email.toLowerCase() === email.toLowerCase() &&
        u.password === password
    );

    if (!foundUser) {
      throw new Error('Invalid credentials');
    }

    setUser(foundUser);
    localStorage.setItem('currentUser', JSON.stringify(foundUser));

    return foundUser;
  };

  // ✅ LOGOUT (only remove session)
  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

// ✅ Hook
export const useAuth = () => useContext(AuthContext);