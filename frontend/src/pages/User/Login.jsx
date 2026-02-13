
// import React, { useState, useEffect } from 'react';
// import { Link, useNavigate, useLocation } from 'react-router-dom';
// import { useAuth } from '../../context/AuthContext';
// import { Mail, Lock, Flower2 } from 'lucide-react';
// import { toast } from 'react-hot-toast';

// const ULogin = () => {
//   const [formData, setFormData] = useState({
//     email: '',
//     password: ''
//   });
//   const [loading, setLoading] = useState(false);
//   const [checkingAuth, setCheckingAuth] = useState(true);
//   const navigate = useNavigate();
//   const location = useLocation();
//   const { login, isAuthenticated, user } = useAuth();

//   // Get the redirect path
//   const from = location.state?.from || '/homes';

//   // Check authentication in useEffect, not during render
//   useEffect(() => {
//     const checkAuthAndRedirect = async () => {
//       console.log('ULogin: Checking authentication status');
      
//       // If already authenticated, redirect
//       if (isAuthenticated && user) {
//         console.log('ULogin: Already authenticated, redirecting to:', from);
//         navigate(from, { replace: true });
//       } else {
//         // Also check localStorage as fallback
//         const token = localStorage.getItem('token');
//         const storedUser = localStorage.getItem('user');
        
//         if (token && storedUser) {
//           console.log('ULogin: Found auth in localStorage, redirecting');
//           navigate(from, { replace: true });
//         } else {
//           setCheckingAuth(false);
//         }
//       }
//     };

//     checkAuthAndRedirect();
//   }, [isAuthenticated, user, navigate, from]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       console.log('ULogin: Attempting login with:', formData.email);
      
//       // Call login function
//       const response = await login(formData.email, formData.password);
//       console.log('ULogin: Login successful');
      
//       toast.success('Login successful!');
      
//       // Redirect after successful login
//       navigate(from, { replace: true });
      
//     } catch (error) {
//       console.error('ULogin: Login error:', error);
//       toast.error(error.response?.data?.message || 'Login failed. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Show loading while checking authentication
//   if (checkingAuth) {
//     return (
//       <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Checking authentication...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white flex items-center justify-center p-4">
//       <div className="max-w-md w-full">
//         <div className="text-center mb-8">
//           <div className="flex justify-center mb-4">
//             <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full flex items-center justify-center">
//               <Flower2 className="w-8 h-8 text-white" />
//             </div>
//           </div>
//           <h1 className="text-3xl font-bold text-gray-900 mb-2">
//             Welcome Back
//           </h1>
//           <p className="text-gray-600">
//             Sign in to your BloomBox account
//           </p>
//         </div>

//         <div className="bg-white rounded-2xl shadow-lg p-8">
//           <form onSubmit={handleSubmit}>
//             <div className="space-y-6">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Email Address
//                 </label>
//                 <div className="relative">
//                   <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//                   <input
//                     type="email"
//                     required
//                     value={formData.email}
//                     onChange={(e) => setFormData({...formData, email: e.target.value})}
//                     className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
//                     placeholder="you@example.com"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <div className="flex justify-between items-center mb-2">
//                   <label className="block text-sm font-medium text-gray-700">
//                     Password
//                   </label>
//                   <Link
//                     to="/forgot-password"
//                     className="text-sm text-pink-600 hover:text-pink-700"
//                   >
//                     Forgot password?
//                   </Link>
//                 </div>
//                 <div className="relative">
//                   <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//                   <input
//                     type="password"
//                     required
//                     value={formData.password}
//                     onChange={(e) => setFormData({...formData, password: e.target.value})}
//                     className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
//                     placeholder="••••••••"
//                   />
//                 </div>
//               </div>

//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow disabled:opacity-50"
//               >
//                 {loading ? 'Signing in...' : 'Sign In'}
//               </button>
//             </div>
//           </form>

//           <div className="mt-8 pt-8 border-t border-gray-200">
//             <p className="text-center text-gray-600">
//               Don't have an account?{' '}
//               <Link
//                 to="/register"
//                 className="text-pink-600 hover:text-pink-700 font-semibold"
//               >
//                 Sign up
//               </Link>
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ULogin;

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Mail, Lock, Flower2 } from 'lucide-react';
import { toast } from 'react-hot-toast';

const ULogin = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isAuthenticated, user, error, clearMessages } = useAuth();

  // Memoize redirect path
  const from = useMemo(() => location.state?.from || '/homes', [location.state?.from]);

  // Memoize form change handler
  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }, []);

  // Clear auth messages on unmount
  useEffect(() => {
    return () => {
      clearMessages?.();
    };
  }, [clearMessages]);

  // Check authentication status
  useEffect(() => {
    let isMounted = true;

    const checkAuthAndRedirect = async () => {
      // Check if already authenticated
      if (isAuthenticated && user) {
        if (isMounted) {
          console.log('ULogin: Already authenticated, redirecting');
          navigate(from, { replace: true });
        }
        return;
      }

      // Check localStorage as fallback
      const token = localStorage.getItem('token');
      const storedUser = localStorage.getItem('user');
      
      if (token && storedUser) {
        console.log('ULogin: Found auth in localStorage');
        if (isMounted) {
          navigate(from, { replace: true });
        }
      } else {
        if (isMounted) {
          setCheckingAuth(false);
        }
      }
    };

    checkAuthAndRedirect();

    return () => {
      isMounted = false;
    };
  }, [isAuthenticated, user, navigate, from]);

  // Show error from context if exists
  useEffect(() => {
    if (error) {
      toast.error(error);
      clearMessages?.();
    }
  }, [error, clearMessages]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.email || !formData.password) {
      toast.error('Please fill in all fields');
      return;
    }

    setLoading(true);

    try {
      console.log('ULogin: Attempting login with:', formData.email);
      
      await login(formData.email, formData.password);
      
      toast.success('Welcome back! Redirecting...', {
        icon: '🌸',
        duration: 2000
      });
      
      // Small delay to show success message
      setTimeout(() => {
        navigate(from, { replace: true });
      }, 500);
      
    } catch (error) {
      console.error('ULogin: Login error:', error);
      toast.error(error.response?.data?.message || 'Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Show loading while checking authentication
  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Checking authentication...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Logo and Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full flex items-center justify-center shadow-lg">
              <Flower2 className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome Back
          </h1>
          <p className="text-gray-600">
            Sign in to your BloomBox account
          </p>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <form onSubmit={handleSubmit} noValidate>
            <div className="space-y-6">
              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
                    placeholder="you@example.com"
                    disabled={loading}
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                    Password
                  </label>
                  <Link
                    to="/forgot-password"
                    className="text-sm text-pink-600 hover:text-pink-700 transition-colors"
                  >
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
                    placeholder="••••••••"
                    disabled={loading}
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02]"
              >
                {loading ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Signing in...
                  </span>
                ) : (
                  'Sign In'
                )}
              </button>
            </div>
          </form>

          {/* Demo Credentials (for testing) */}
          <div className="mt-6 p-4 bg-pink-50 rounded-lg border border-pink-100">
            <p className="text-xs font-medium text-pink-800 uppercase tracking-wider mb-2">
              Demo Credentials
            </p>
            <div className="space-y-1 text-sm text-pink-700">
              <p>Email: user@example.com</p>
              <p>Password: password123</p>
            </div>
          </div>

          {/* Sign Up Link */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <p className="text-center text-gray-600">
              Don't have an account?{' '}
              <Link
                to="/register"
                className="text-pink-600 hover:text-pink-700 font-semibold transition-colors"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default React.memo(ULogin);