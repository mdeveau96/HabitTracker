import { useState, useEffect, useContext, createContext } from "react";
import { api } from "../services/api";

const AuthContext = createContext();

// TODO: Implement AuthProvider component
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in on app start
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    // TODO: Implement authentication check
    // const token = localStorage.getItem('token');
    // if (token) {
    //   try {
    //     // Validate token with backend or decode it
    //     const userData = await api.validateToken(token);
    //     setUser(userData);
    //   } catch (error) {
    //     // Token is invalid, remove it
    //     localStorage.removeItem('token');
    //   }
    // }
    // setLoading(false);
  };

  const login = async (email, password) => {
    // TODO: Implement login logic
    // try {
    //   const response = await api.login({ email, password });
    //   const { token, user } = response.data;
    //
    //   localStorage.setItem('token', token);
    //   setUser(user);
    //
    //   return { success: true };
    // } catch (error) {
    //   return { success: false, error: error.response?.data?.message || 'Login failed' };
    // }
  };

  const register = async (email, password, displayName) => {
    // TODO: Implement registration logic
    // try {
    //   const response = await api.register({ email, password, display_name: displayName });
    //   const { token, user } = response.data;
    //
    //   localStorage.setItem('token', token);
    //   setUser(user);
    //
    //   return { success: true };
    // } catch (error) {
    //   return { success: false, error: error.response?.data?.message || 'Registration failed' };
    // }
  };

  const logout = () => {
    // TODO: Implement logout logic
    // localStorage.removeItem('token');
    // setUser(null);
    // // Optional: Call API to invalidate token on server
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// TODO: Implement useAuth hook
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

// IMPLEMENTATION TASKS:
// 1. Uncomment and implement all TODO sections
// 2. Add proper error handling and validation
// 3. Implement token refresh logic
// 4. Add loading states for auth operations
// 5. Add form validation for login/register
// 6. Consider adding remember me functionality
// 7. Add password strength validation
// 8. Implement logout on token expiration
// 9. Add tests for auth functions
