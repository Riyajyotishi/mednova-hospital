import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPaperPlane, FaCheckCircle } from 'react-icons/fa';
import Button from '../ui/Button';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <div className="py-16 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl glass-panel p-8 md:p-12 border border-white/80 shadow-glass-hover text-center relative overflow-hidden"
        >
          {/* Subtle bg glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl"></div>

          <div className="max-w-2xl mx-auto space-y-4 relative z-10">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-primary-500 to-secondary-500 text-white flex items-center justify-center text-2xl mx-auto shadow-md">
              <FaEnvelope />
            </div>

            <h3 className="text-2xl md:text-3xl font-extrabold font-sora text-slate-900">
              Subscribe to MedNova Health Journal
            </h3>

            <p className="text-sm text-slate-600">
              Receive exclusive monthly longevity insights, robotic medical breakthroughs, and health tips from top international physicians.
            </p>

            {submitted ? (
              <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="p-4 bg-emerald-50 text-emerald-700 rounded-2xl font-sora font-semibold text-sm flex items-center justify-center gap-2 border border-emerald-200">
                <FaCheckCircle className="text-emerald-500 text-lg" /> Thank you for subscribing! Check your inbox for your welcome guide.
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 pt-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your personal email address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-5 py-3.5 rounded-2xl bg-white border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-primary-500 shadow-sm text-sm"
                />
                <Button type="submit" variant="primary" icon={FaPaperPlane} className="py-3.5 px-7">
                  Subscribe
                </Button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
