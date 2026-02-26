import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, LogIn } from 'lucide-react';
import { ROUTES, APP_CONFIG } from '../../utils/constants'; 
import { useAuthStore } from '../../store/authStore'; 

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true); 
    
    try {
      await login(email, password);
      navigate(ROUTES.DASHBOARD);
    } catch (error) {
      console.error("Login failed", error);
    } finally {
      setIsLoading(false); 
    }
  };

  return (
    <div className="flex min-h-screen w-full bg-zinc-50 font-sans antialiased">
      {/* Left Side - Premium Branding (Hidden on Mobile) */}
      <div className="hidden lg:flex w-1/2 relative bg-linear-to-br from-zinc-900 via-zinc-800 to-zinc-900 items-center justify-center overflow-hidden">
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '32px 32px'
          }}></div>
        </div>
        
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-zinc-700/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-zinc-600/20 rounded-full blur-3xl"></div>
        
        <div className="relative z-10 flex flex-col items-center text-white px-12 text-center max-w-md">
          <div className="w-16 h-16 bg-white text-zinc-900 rounded-2xl flex items-center justify-center mb-8 shadow-2xl shadow-black/20">
            <span className="text-3xl font-black">L</span>
          </div>
          
          <h1 className="text-4xl font-bold tracking-tight mb-3">{APP_CONFIG.NAME}</h1>
          <p className="text-sm text-zinc-400 font-medium leading-relaxed">
            Professional point of sale system for modern restaurants
          </p>
          
          {/* Feature badges */}
          <div className="flex gap-3 mt-10">
            <div className="px-3 py-1.5 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full text-xs font-medium text-zinc-300">
              Fast & Secure
            </div>
            <div className="px-3 py-1.5 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full text-xs font-medium text-zinc-300">
              Cloud-Based
            </div>
          </div>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-8 lg:p-16">
        <div className="w-full max-w-sm space-y-8">
          
          {/* Mobile Header */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Mobile logo */}
            <div className="w-14 h-14 bg-zinc-900 text-white rounded-2xl flex lg:hidden items-center justify-center mb-6 shadow-lg">
              <span className="text-2xl font-black">L</span>
            </div>
            
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">Welcome back</h2>
              <p className="mt-2 text-sm text-zinc-500 font-medium">
                Sign in to your POS terminal
              </p>
            </div>
          </div>

          {/* Login Form */}
          <form className="space-y-5" onSubmit={handleLogin}>
            
            {/* Email Input */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-zinc-700 uppercase tracking-wide">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-zinc-400" strokeWidth={2} />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-12 pr-4 h-14 border-2 border-zinc-200 rounded-xl text-zinc-900 bg-white placeholder-zinc-400 focus:outline-none focus:border-zinc-900 focus:ring-4 focus:ring-zinc-900/5 transition-all text-base font-medium"
                  placeholder="staff@restaurant.com"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-zinc-700 uppercase tracking-wide">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-zinc-400" strokeWidth={2} />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-12 pr-4 h-14 border-2 border-zinc-200 rounded-xl text-zinc-900 bg-white placeholder-zinc-400 focus:outline-none focus:border-zinc-900 focus:ring-4 focus:ring-zinc-900/5 transition-all text-base font-medium tracking-wide"
                  placeholder="Enter your password"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-14 flex justify-center items-center rounded-xl text-base font-bold text-white bg-zinc-900 hover:bg-zinc-800 focus:outline-none focus:ring-4 focus:ring-zinc-900/20 transition-all duration-200 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:bg-zinc-900 shadow-lg shadow-zinc-900/10 mt-6"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <LogIn className="w-5 h-5 mr-2.5" strokeWidth={2.5} />
                  Sign In
                </>
              )}
            </button>
          </form>
          
          {/* Footer Info */}
          <div className="pt-6 border-t border-zinc-200">
            <p className="text-center text-xs text-zinc-400 font-medium">
              🔒 Secure Terminal • {APP_CONFIG.NAME} POS
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;