
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  registerUser,
  loginUser,
  getCurrentUser,
  updateUserProfile,
} from "../services/authService";

const AuthContext = createContext(null);

// Custom hook
export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore login session after page refresh
  useEffect(() => {
    const restoreSession = async () => {
      const token = localStorage.getItem("resumax_token");

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await getCurrentUser();
        setUser(response.user);
      } catch (error) {
        localStorage.removeItem("resumax_token");
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    restoreSession();
  }, []);

  // Register
  const signup = async (userData) => {
    const response = await registerUser(userData);

    localStorage.setItem("resumax_token", response.token);
    setUser(response.user);

    return response;
  };

  // Login
  const login = async (credentials) => {
    const response = await loginUser(credentials);

    localStorage.setItem("resumax_token", response.token);
    setUser(response.user);

    return response;
  };

  // Update user profile
  const updateProfile = async (profileData) => {
    const response = await updateUserProfile(profileData);

    // Update global user state after successful API response
    setUser(response.user);

    return response;
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("resumax_token");
    setUser(null);
  };

  const value = {
    user,
    loading,
    isAuthenticated: Boolean(user),
    signup,
    login,
    updateProfile,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
