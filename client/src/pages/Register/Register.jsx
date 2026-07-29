import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import GlassCard from '../../components/ui/GlassCard';
import Button from '../../components/ui/Button';
import { FaHeartbeat, FaUser, FaEnvelope, FaLock, FaPhoneAlt, FaCheckCircle } from 'react-icons/fa';

export default function Register() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    terms: false
  });

  const navigate = useNavigate();

  // Password Strength Calculator
  const getPasswordStrength = (pass) => {
    if (!pass) return { score: 0, label: 'None', color: 'bg-slate-200' };
    if (pass.length < 6) return { score: 1, label: 'Weak', color: 'bg-red-500' };
    if (pass.length < 10) return { score: 2, label: 'Medium', color: 'bg-amber-500' };
    return { score: 3, label: 'Strong (Optimal)', color: 'bg-emerald-500' };
  };

  const strength = getPasswordStrength(formData.password);

  const handleRegister = (e) => {
    e.preventDefault();
    if (!formData.terms) {
      alert('Please accept MedNova terms and HIPAA privacy notice.');
      return;
    }
    alert(`Account created successfully for ${formData.fullName}! Redirecting to login.`);
    navigate('/login');
  };

  return (
    <div className="min-h-screen pt-28 pb-20 flex items-center justify-center gradient-bg-mesh relative overflow-hidden">
      <div className="max-w-lg w-full mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <GlassCard className="p-8 md:p-10 border border-white/80 shadow-2xl space-y-6">
            <div className="text-center space-y-2">
              <Link to="/" className="inline-flex items-center gap-2 group">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-primary-600 to-secondary-500 flex items-center justify-center text-white shadow-md">
                  <FaHeartbeat className="text-xl" />
                </div>
                <span className="font-sora font-extrabold text-2xl tracking-tight text-slate-900">
                  Med<span className="gradient-text">Nova</span>
                </span>
              </Link>
              <h2 className="text-2xl font-extrabold font-sora text-slate-900">Patient Registration</h2>
              <p className="text-xs text-slate-500">Create your secure MedNova patient account.</p>
            </div>

            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Full Legal Name *</label>
                <div className="relative">
                  <FaUser className="absolute left-4 top-3.5 text-slate-400 text-sm" />
                  <input
                    type="text"
                    required
                    placeholder="Jane Doe"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white border border-slate-200 text-slate-800 text-xs focus:outline-none focus:border-primary-500 font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address *</label>
                  <div className="relative">
                    <FaEnvelope className="absolute left-4 top-3.5 text-slate-400 text-sm" />
                    <input
                      type="email"
                      required
                      placeholder="jane@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white border border-slate-200 text-slate-800 text-xs focus:outline-none focus:border-primary-500 font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Mobile Phone *</label>
                  <div className="relative">
                    <FaPhoneAlt className="absolute left-4 top-3.5 text-slate-400 text-sm" />
                    <input
                      type="tel"
                      required
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white border border-slate-200 text-slate-800 text-xs focus:outline-none focus:border-primary-500 font-medium"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Create Secure Password *</label>
                <div className="relative">
                  <FaLock className="absolute left-4 top-3.5 text-slate-400 text-sm" />
                  <input
                    type="password"
                    required
                    placeholder="At least 8 characters..."
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white border border-slate-200 text-slate-800 text-xs focus:outline-none focus:border-primary-500 font-medium"
                  />
                </div>

                {/* Password Strength Meter */}
                {formData.password && (
                  <div className="mt-2 space-y-1">
                    <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 ${strength.color}`}
                        style={{ width: `${(strength.score / 3) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-[10px] text-slate-500 font-medium">Strength: <strong>{strength.label}</strong></span>
                  </div>
                )}
              </div>

              <div className="pt-2">
                <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-600">
                  <input
                    type="checkbox"
                    required
                    checked={formData.terms}
                    onChange={(e) => setFormData({ ...formData, terms: e.target.checked })}
                    className="mt-0.5 rounded text-primary-600 focus:ring-primary-500"
                  />
                  <span>
                    I agree to MedNova <a href="#" className="text-primary-600 font-bold hover:underline">Terms of Service</a> and <a href="#" className="text-primary-600 font-bold hover:underline">HIPAA Privacy Policy</a>.
                  </span>
                </label>
              </div>

              <Button type="submit" variant="primary" fullWidth size="lg" icon={FaCheckCircle}>
                Create Patient Account
              </Button>
            </form>

            <p className="text-center text-xs text-slate-500">
              Already registered?{' '}
              <Link to="/login" className="text-primary-600 font-bold hover:underline">
                Sign In to Portal
              </Link>
            </p>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}
