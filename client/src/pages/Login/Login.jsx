import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import GlassCard from '../../components/ui/GlassCard';
import Button from '../../components/ui/Button';
import { FaHeartbeat, FaEnvelope, FaLock, FaArrowRight, FaGoogle, FaApple } from 'react-icons/fa';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Simulate authentication
    alert(`Welcome back to MedNova! Signed in as ${email}`);
    navigate('/');
  };

  return (
    <div className="min-h-screen pt-28 pb-20 flex items-center justify-center gradient-bg-mesh relative overflow-hidden">
      {/* Background glow graphics */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-secondary-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-md w-full mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <GlassCard className="p-8 md:p-10 border border-white/80 shadow-2xl space-y-6">
            {/* Header Brand */}
            <div className="text-center space-y-2">
              <Link to="/" className="inline-flex items-center gap-2 group">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-primary-600 to-secondary-500 flex items-center justify-center text-white shadow-md">
                  <FaHeartbeat className="text-xl" />
                </div>
                <span className="font-sora font-extrabold text-2xl tracking-tight text-slate-900">
                  Med<span className="gradient-text">Nova</span>
                </span>
              </Link>
              <h2 className="text-2xl font-extrabold font-sora text-slate-900">Patient Portal Login</h2>
              <p className="text-xs text-slate-500">Access your digital health records & appointments.</p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
                <div className="relative">
                  <FaEnvelope className="absolute left-4 top-3.5 text-slate-400 text-sm" />
                  <input
                    type="email"
                    required
                    placeholder="patient@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white border border-slate-200 text-slate-800 text-xs focus:outline-none focus:border-primary-500 font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
                <div className="relative">
                  <FaLock className="absolute left-4 top-3.5 text-slate-400 text-sm" />
                  <input
                    type="password"
                    required
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white border border-slate-200 text-slate-800 text-xs focus:outline-none focus:border-primary-500 font-medium"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center gap-2 cursor-pointer text-slate-600">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded text-primary-600 focus:ring-primary-500"
                  />
                  <span>Remember me</span>
                </label>
                <a href="#" onClick={(e) => { e.preventDefault(); alert('Password reset link sent to your registered email.'); }} className="text-primary-600 font-semibold hover:underline">
                  Forgot Password?
                </a>
              </div>

              <Button type="submit" variant="primary" fullWidth size="lg" icon={FaArrowRight} iconPosition="right">
                Sign In to Portal
              </Button>
            </form>

            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-slate-200"></div>
              <span className="flex-shrink mx-4 text-[10px] text-slate-400 font-sora font-semibold uppercase">Or continue with</span>
              <div className="flex-grow border-t border-slate-200"></div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => alert('Google authentication simulated')}
                className="py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-sora font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <FaGoogle className="text-red-500" /> Google
              </button>
              <button
                type="button"
                onClick={() => alert('Apple authentication simulated')}
                className="py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-sora font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <FaApple className="text-slate-900" /> Apple ID
              </button>
            </div>

            <p className="text-center text-xs text-slate-500">
              Don't have a MedNova account?{' '}
              <Link to="/register" className="text-primary-600 font-bold hover:underline">
                Register New Patient Account
              </Link>
            </p>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}
