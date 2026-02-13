

// import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
// import { authService } from '../services/authService';

// const AuthContext = createContext();

// export const useAuth = () => useContext(AuthContext);

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [isAdmin, setIsAdmin] = useState(false);
//   const [error, setError] = useState(null);
//   const [success, setSuccess] = useState(null);

//   // Clear messages after timeout
//   useEffect(() => {
//     if (error || success) {
//       const timer = setTimeout(() => {
//         setError(null);
//         setSuccess(null);
//       }, 5000);
//       return () => clearTimeout(timer);
//     }
//   }, [error, success]);

//   // In your AuthContext.js, add this:
// useEffect(() => {
//   console.log('Auth Context State Updated:', {
//     user,
//     loading,
//     isAdmin,
//     isAuthenticated: !!user,
//     token: localStorage.getItem('token')
//   });
// }, [user, loading, isAdmin]);
//   // Clear messages manually
//   const clearMessages = () => {
//     setError(null);
//     setSuccess(null);
//   };



  
//   // Initialize authentication
//   const initAuth = useCallback(async () => {
//     try {
//       const token = localStorage.getItem('token');
//       const userType = localStorage.getItem('userType');
      
//       if (token && userType) {
//         if (userType === 'admin') {
//           const response = await authService.getCurrentAdmin();
//           const adminData = response.data?.data || response.data || response;
//           setUser(adminData);
//           setIsAdmin(true);
//         } else {
//           const response = await authService.getUserProfile();
//           const userData = response.data?.data || response.data || response;
//           setUser(userData);
//           setIsAdmin(false);
//         }
//       }
//     } catch (error) {
//       console.error('Auth initialization error:', error);
//       clearAuth();
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     initAuth();
//   }, [initAuth]);

//   // Clear authentication data
//   const clearAuth = () => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('userType');
//     localStorage.removeItem('user');
//     setUser(null);
//     setIsAdmin(false);
//     setError(null);
//     setSuccess(null);
//   };

//   // Helper to set token and user data
//   const setAuthData = (token, userData, userType) => {
//     localStorage.setItem('token', token);
//     localStorage.setItem('userType', userType);
//     localStorage.setItem('user', JSON.stringify(userData));
//     setUser(userData);
//     setIsAdmin(userType === 'admin');
//   };

//   // User login
//   const login = async (email, password) => {
//     try {
//       clearMessages();
//       const response = await authService.loginUser(email, password);
//       const { token, user: userData } = response.data?.data || response.data || response;
      
//       if (token) {
//         setAuthData(token, userData, 'user');
//         setSuccess('Login successful!');
//       }
//       return response;
//     } catch (error) {
//       const errorMsg = error.response?.data?.message || error.message || 'Login failed';
//       setError(errorMsg);
//       throw error;
//     }
//   };

//   // Admin login
//   const loginAsAdmin = async (email, password) => {
//     try {
//       clearMessages();
//       const response = await authService.loginAdmin(email, password);
//       const { token, admin: adminData } = response.data?.data || response.data || response;
      
//       if (token) {
//         setAuthData(token, adminData, 'admin');
//         setSuccess('Admin login successful!');
//       }
//       return response;
//     } catch (error) {
//       const errorMsg = error.response?.data?.message || error.message || 'Admin login failed';
//       setError(errorMsg);
//       throw error;
//     }
//   };

//   // User registration
//   const register = async (userData) => {
//     try {
//       clearMessages();
//       const response = await authService.registerUser(userData);
//       setSuccess('Registration successful! Please check your email to verify your account.');
//       return response;
//     } catch (error) {
//       const errorMsg = error.response?.data?.message || error.message || 'Registration failed';
//       setError(errorMsg);
//       throw error;
//     }
//   };

//   // Admin registration
//   const registerAdmin = async (adminData) => {
//     try {
//       clearMessages();
//       const response = await authService.registerAdmin(adminData);
//       setSuccess('Admin registered successfully! Please check your email to verify your account.');
//       return response;
//     } catch (error) {
//       const errorMsg = error.response?.data?.message || error.message || 'Admin registration failed';
//       setError(errorMsg);
//       throw error;
//     }
//   };

//   // Logout
//   const logout = async () => {
//     try {
//       if (isAdmin) {
//         await authService.logout();
//       } else {
//         await authService.logoutUser();
//       }
//     } catch (error) {
//       console.error('Logout error:', error);
//     } finally {
//       clearAuth();
//       setSuccess('Logged out successfully');
//     }
//   };

//   // Update profile
//   const updateProfile = async (data) => {
//     try {
//       clearMessages();
//       const response = isAdmin 
//         ? await authService.updateAdminProfile(data)
//         : await authService.updateUserProfile(data);
      
//       const updatedUser = response.data?.data || response.data || response;
//       setUser(prev => ({ ...prev, ...updatedUser }));
//       localStorage.setItem('user', JSON.stringify(updatedUser));
//       setSuccess('Profile updated successfully!');
//       return response;
//     } catch (error) {
//       const errorMsg = error.response?.data?.message || error.message || 'Profile update failed';
//       setError(errorMsg);
//       throw error;
//     }
//   };

//   // Change password
//   const changePassword = async (currentPassword, newPassword) => {
//     try {
//       clearMessages();
//       const data = { currentPassword, newPassword };
//       const response = isAdmin 
//         ? await authService.changeAdminPassword(data)
//         : await authService.changeUserPassword(data);
      
//       setSuccess('Password changed successfully!');
//       return response;
//     } catch (error) {
//       const errorMsg = error.response?.data?.message || error.message || 'Password change failed';
//       setError(errorMsg);
//       throw error;
//     }
//   };

//   // Forgot password
//   const forgotPassword = async (email, isAdminUser = false) => {
//     try {
//       clearMessages();
//       const response = isAdminUser
//         ? await authService.forgotAdminPassword(email)
//         : await authService.forgotUserPassword(email);
      
//       setSuccess('Password reset instructions sent to your email!');
//       return response;
//     } catch (error) {
//       const errorMsg = error.response?.data?.message || error.message || 'Password reset request failed';
//       setError(errorMsg);
//       throw error;
//     }
//   };

//   // Reset password
//   const resetPassword = async (token, newPassword, isAdminUser = false) => {
//     try {
//       clearMessages();
//       const data = { password: newPassword };
//       const response = isAdminUser
//         ? await authService.resetAdminPassword(token, data)
//         : await authService.resetUserPassword(token, data);
      
//       setSuccess('Password reset successfully! You can now login with your new password.');
//       return response;
//     } catch (error) {
//       const errorMsg = error.response?.data?.message || error.message || 'Password reset failed';
//       setError(errorMsg);
//       throw error;
//     }
//   };

//   // Verify email
//   const verifyEmail = async (token, isAdminUser = false) => {
//     try {
//       clearMessages();
//       const response = isAdminUser
//         ? await authService.verifyEmail(token)
//         : await authService.verifyUserEmail(token);
      
//       setSuccess('Email verified successfully!');
//       return response;
//     } catch (error) {
//       const errorMsg = error.response?.data?.message || error.message || 'Email verification failed';
//       setError(errorMsg);
//       throw error;
//     }
//   };

//   // Resend verification
//   const resendVerification = async (isAdminUser = false) => {
//     try {
//       clearMessages();
//       const response = isAdminUser
//         ? await authService.resendVerification()
//         : await authService.resendUserVerification();
      
//       setSuccess('Verification email sent! Please check your inbox.');
//       return response;
//     } catch (error) {
//       const errorMsg = error.response?.data?.message || error.message || 'Failed to resend verification';
//       setError(errorMsg);
//       throw error;
//     }
//   };

//   // Validate reset token
//   const validateResetToken = async (token, isAdminUser = false) => {
//     try {
//       const response = isAdminUser
//         ? await authService.validateResetToken(token)
//         : await authService.validateResetToken(token);
//       return response.data?.valid || true;
//     } catch (error) {
//       return false;
//     }
//   };

//   // Refresh user data
//   const refreshUser = async () => {
//     try {
//       if (isAdmin) {
//         const response = await authService.getCurrentAdmin();
//         const adminData = response.data?.data || response.data || response;
//         setUser(adminData);
//       } else {
//         const response = await authService.getUserProfile();
//         const userData = response.data?.data || response.data || response;
//         setUser(userData);
//       }
//     } catch (error) {
//       console.error('Refresh user error:', error);
//       clearAuth();
//     }
//   };

//   const value = {
//     user,
//     isAdmin,
//     loading,
//     error,
//     success,
//     isAuthenticated: !!user,
    
//     // Actions
//     login,
//     loginAsAdmin,
//     register,
//     registerAdmin,
//     logout,
//     updateProfile,
//     changePassword,
//     forgotPassword,
//     resetPassword,
//     verifyEmail,
//     resendVerification,
//     validateResetToken,
//     refreshUser,
//     clearAuth,
//     clearMessages, // Added missing function
    
//     // Helper functions
//     getUserRole: () => user?.role,
//     getUserEmail: () => user?.email,
//     getUserName: () => user?.firstName ? `${user.firstName} ${user.lastName}` : user?.name || user?.username,
//   };

//   return (
//     <AuthContext.Provider value={value}>
//       {children}
//     </AuthContext.Provider>
//   );
// };


import React, { createContext, useState, useContext, useEffect, useCallback, useMemo, useRef } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

const TOKEN_KEY = 'token';
const USER_TYPE_KEY = 'userType';
const USER_KEY = 'user';
const MESSAGE_TIMEOUT = 5000;

export const AuthProvider = ({ children }) => {
  const [state, setState] = useState({
    user: null,
    loading: true,
    isAdmin: false,
    error: null,
    success: null
  });

  const timeoutRef = useRef();
  const initCalledRef = useRef(false);

  // Clear messages after timeout
  useEffect(() => {
    if (state.error || state.success) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        setState(prev => ({ ...prev, error: null, success: null }));
      }, MESSAGE_TIMEOUT);
    }
    return () => clearTimeout(timeoutRef.current);
  }, [state.error, state.success]);

  const setAuthData = useCallback((token, userData, userType) => {
    try {
      // Store in localStorage
      localStorage.setItem(TOKEN_KEY, token);
      localStorage.setItem(USER_TYPE_KEY, userType);
      localStorage.setItem(USER_KEY, JSON.stringify(userData));
      
      // Update state
      setState(prev => ({
        ...prev,
        user: userData,
        isAdmin: userType === 'admin',
        error: null,
        success: null,
        loading: false
      }));

      console.log('Auth data saved:', { userType, email: userData?.email });
    } catch (e) {
      console.error('Failed to set auth data:', e);
    }
  }, []);

  const clearAuth = useCallback(() => {
    try {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_TYPE_KEY);
      localStorage.removeItem(USER_KEY);
    } catch (e) {
      console.error('Failed to clear auth data:', e);
    }
    
    setState(prev => ({
      ...prev,
      user: null,
      isAdmin: false,
      error: null,
      success: null,
      loading: false
    }));
  }, []);

  const clearMessages = useCallback(() => {
    setState(prev => ({ ...prev, error: null, success: null }));
  }, []);

  const handleAuthAction = useCallback(async (action, successMessage) => {
    try {
      clearMessages();
      const response = await action();
      
      // Check if response has data
      if (!response) {
        throw new Error('No response from server');
      }

      if (successMessage) {
        setState(prev => ({ ...prev, success: successMessage }));
      }
      
      return response;
    } catch (error) {
      console.error('Auth action error:', error);
      const errorMsg = error.response?.data?.message || error.message || 'Action failed';
      setState(prev => ({ ...prev, error: errorMsg }));
      throw error;
    }
  }, [clearMessages]);

  // Initialize authentication - IMPROVED VERSION
  const initAuth = useCallback(async () => {
    // Prevent multiple initialization calls
    if (initCalledRef.current) {
      return;
    }
    initCalledRef.current = true;

    try {
      const token = localStorage.getItem(TOKEN_KEY);
      const userType = localStorage.getItem(USER_TYPE_KEY);
      const storedUser = localStorage.getItem(USER_KEY);
      
      console.log('Auth init - Checking stored data:', { 
        hasToken: !!token, 
        hasUserType: !!userType, 
        hasStoredUser: !!storedUser 
      });

      // If no token or userType, just set loading to false
      if (!token || !userType) {
        setState(prev => ({ ...prev, loading: false }));
        return;
      }

      // Try to parse stored user data
      let parsedUser = null;
      try {
        parsedUser = storedUser ? JSON.parse(storedUser) : null;
      } catch (e) {
        console.error('Failed to parse stored user:', e);
      }

      // If we have token but no user data, try to fetch from server
      if (!parsedUser) {
        console.log('No stored user data, fetching from server...');
        try {
          const isAdminUser = userType === 'admin';
          const response = await (isAdminUser 
            ? authService.getCurrentAdmin()
            : authService.getUserProfile());
          
          const userData = response.data?.data || response.data || response;
          
          if (userData) {
            parsedUser = userData;
            localStorage.setItem(USER_KEY, JSON.stringify(userData));
            console.log('User data fetched from server:', userData.email);
          }
        } catch (fetchError) {
          console.error('Failed to fetch user data:', fetchError);
          // Token might be invalid, clear it
          clearAuth();
          setState(prev => ({ ...prev, loading: false }));
          return;
        }
      }

      // Update state with user data
      setState(prev => ({
        ...prev,
        user: parsedUser,
        isAdmin: userType === 'admin',
        loading: false,
        error: null
      }));

      console.log('Auth initialized successfully:', { 
        isAdmin: userType === 'admin', 
        email: parsedUser?.email 
      });

    } catch (error) {
      console.error('Auth init error:', error);
      clearAuth();
      setState(prev => ({ ...prev, loading: false }));
    } finally {
      initCalledRef.current = false;
    }
  }, [clearAuth]);

  useEffect(() => {
    initAuth();
  }, [initAuth]);

  // Auth methods - FIXED VERSIONS
  const login = useCallback(async (email, password) => {
    return handleAuthAction(
      async () => {
        console.log('Logging in user:', email);
        const response = await authService.loginUser(email, password);
        
        // Extract data properly
        const responseData = response.data?.data || response.data || response;
        const token = responseData.token;
        const userData = responseData.user || responseData;
        
        if (!token) {
          throw new Error('No token received from server');
        }

        if (!userData) {
          throw new Error('No user data received from server');
        }

        console.log('Login successful:', { email: userData.email, token: token.substring(0, 10) + '...' });
        
        setAuthData(token, userData, 'user');
        return response;
      },
      'Login successful!'
    );
  }, [handleAuthAction, setAuthData]);

  const loginAsAdmin = useCallback(async (email, password) => {
    return handleAuthAction(
      async () => {
        console.log('Logging in admin:', email);
        const response = await authService.loginAdmin(email, password);
        
        // Extract data properly
        const responseData = response.data?.data || response.data || response;
        const token = responseData.token;
        const adminData = responseData.admin || responseData;
        
        if (!token) {
          throw new Error('No token received from server');
        }

        if (!adminData) {
          throw new Error('No admin data received from server');
        }

        console.log('Admin login successful:', { email: adminData.email, token: token.substring(0, 10) + '...' });
        
        setAuthData(token, adminData, 'admin');
        return response;
      },
      'Admin login successful!'
    );
  }, [handleAuthAction, setAuthData]);

  const register = useCallback(async (userData) => {
    return handleAuthAction(
      async () => {
        console.log('Registering user:', userData.email);
        const response = await authService.registerUser(userData);
        return response;
      },
      'Registration successful! Please check your email to verify your account.'
    );
  }, [handleAuthAction]);

  const registerAdmin = useCallback(async (adminData) => {
    return handleAuthAction(
      async () => {
        console.log('Registering admin:', adminData.email);
        const response = await authService.registerAdmin(adminData);
        return response;
      },
      'Admin registered successfully! Please check your email to verify your account.'
    );
  }, [handleAuthAction]);

  const logout = useCallback(async () => {
    try {
      console.log('Logging out...');
      if (state.isAdmin) {
        await authService.logoutAdmin();
      } else {
        await authService.logoutUser();
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      clearAuth();
      setState(prev => ({ ...prev, success: 'Logged out successfully' }));
      console.log('Logout complete');
    }
  }, [state.isAdmin, clearAuth]);

  const refreshUser = useCallback(async () => {
    try {
      const token = localStorage.getItem(TOKEN_KEY);
      if (!token) {
        console.log('No token found, cannot refresh user');
        return;
      }

      console.log('Refreshing user data...');
      if (state.isAdmin) {
        const response = await authService.getCurrentAdmin();
        const adminData = response.data?.data || response.data || response;
        setState(prev => ({ ...prev, user: adminData }));
        localStorage.setItem(USER_KEY, JSON.stringify(adminData));
        console.log('Admin data refreshed:', adminData.email);
      } else {
        const response = await authService.getUserProfile();
        const userData = response.data?.data || response.data || response;
        setState(prev => ({ ...prev, user: userData }));
        localStorage.setItem(USER_KEY, JSON.stringify(userData));
        console.log('User data refreshed:', userData.email);
      }
    } catch (error) {
      console.error('Refresh user error:', error);
      if (error.response?.status === 401) {
        clearAuth();
      }
    }
  }, [state.isAdmin, clearAuth]);

  // Rest of the methods remain the same...
  const updateProfile = useCallback(async (data) => {
    return handleAuthAction(
      async () => {
        const response = state.isAdmin 
          ? await authService.updateAdminProfile(data)
          : await authService.updateUserProfile(data);
        
        const updatedUser = response.data?.data || response.data || response;
        setState(prev => ({ ...prev, user: { ...prev.user, ...updatedUser } }));
        localStorage.setItem(USER_KEY, JSON.stringify(updatedUser));
        return response;
      },
      'Profile updated successfully!'
    );
  }, [state.isAdmin, handleAuthAction]);

  const changePassword = useCallback(async (currentPassword, newPassword) => {
    return handleAuthAction(
      async () => {
        const data = { currentPassword, newPassword };
        return state.isAdmin 
          ? await authService.changeAdminPassword(data)
          : await authService.changeUserPassword(data);
      },
      'Password changed successfully!'
    );
  }, [state.isAdmin, handleAuthAction]);

  const forgotPassword = useCallback(async (email, isAdminUser = false) => {
    return handleAuthAction(
      () => isAdminUser
        ? authService.forgotAdminPassword(email)
        : authService.forgotUserPassword(email),
      'Password reset instructions sent to your email!'
    );
  }, [handleAuthAction]);

  const resetPassword = useCallback(async (token, newPassword, isAdminUser = false) => {
    return handleAuthAction(
      async () => {
        const data = { password: newPassword };
        return isAdminUser
          ? await authService.resetAdminPassword(token, data)
          : await authService.resetUserPassword(token, data);
      },
      'Password reset successfully! You can now login with your new password.'
    );
  }, [handleAuthAction]);

  const verifyEmail = useCallback(async (token, isAdminUser = false) => {
    return handleAuthAction(
      () => isAdminUser
        ? authService.verifyAdminEmail(token)
        : authService.verifyUserEmail(token),
      'Email verified successfully!'
    );
  }, [handleAuthAction]);

  const resendVerification = useCallback(async (isAdminUser = false) => {
    return handleAuthAction(
      () => isAdminUser
        ? authService.resendAdminVerification()
        : authService.resendUserVerification(),
      'Verification email sent! Please check your inbox.'
    );
  }, [handleAuthAction]);

  const validateResetToken = useCallback(async (token, isAdminUser = false) => {
    try {
      const response = await authService.validateResetToken(token);
      return response.data?.valid || false;
    } catch {
      return false;
    }
  }, []);

  // Getters
  const getUserRole = useCallback(() => state.user?.role, [state.user]);
  const getUserEmail = useCallback(() => state.user?.email, [state.user]);
  const getUserName = useCallback(() => {
    const user = state.user;
    if (!user) return '';
    return user.firstName ? `${user.firstName} ${user.lastName}` : user.name || user.username || '';
  }, [state.user]);

  // Memoized values
  const isAuthenticated = useMemo(() => !!state.user, [state.user]);

  const value = useMemo(() => ({
    ...state,
    isAuthenticated,
    
    // Auth actions
    login,
    loginAsAdmin,
    register,
    registerAdmin,
    logout,
    updateProfile,
    changePassword,
    forgotPassword,
    resetPassword,
    verifyEmail,
    resendVerification,
    validateResetToken,
    refreshUser,
    
    // Utility functions
    clearMessages,
    clearAuth,
    
    // Getters
    getUserRole,
    getUserEmail,
    getUserName,
    
  }), [
    state,
    isAuthenticated,
    login,
    loginAsAdmin,
    register,
    registerAdmin,
    logout,
    updateProfile,
    changePassword,
    forgotPassword,
    resetPassword,
    verifyEmail,
    resendVerification,
    validateResetToken,
    refreshUser,
    clearMessages,
    clearAuth,
    getUserRole,
    getUserEmail,
    getUserName
  ]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};