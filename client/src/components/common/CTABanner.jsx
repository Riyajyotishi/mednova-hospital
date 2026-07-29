import React from 'react';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaPhoneAlt, FaArrowRight } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import Button from '../ui/Button';
import { hospitalInfo } from '../../data/hospitalInfo';

export default function CTABanner({
  title = "Experience the Future of Healthcare Today",
  subtitle = "Schedule a priority consultation with world-leading medical specialists or access our 24/7 emergency response hub.",
  showEmergency = true
}) {
  const navigate = useNavigate();

  return (
    <div className="py-16 md:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-4xl bg-gradient-to-r from-slate-900 via-primary-950 to-slate-900 text-white p-8 md:p-14 shadow-2xl border border-white/10 overflow-hidden"
        >
          {/* Glass light highlights */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-secondary-500/20 rounded-full blur-3xl"></div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="px-4 py-1.5 rounded-full text-xs font-sora font-semibold uppercase tracking-wider bg-white/10 text-cyan-300 border border-white/20 inline-block">
                MedNova Priority Access
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-sora tracking-tight leading-tight">
                {title}
              </h2>
              <p className="text-base md:text-lg text-slate-300 max-w-2xl font-normal leading-relaxed">
                {subtitle}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-4">
              <Button
                variant="secondary"
                size="lg"
                fullWidth
                icon={FaCalendarAlt}
                onClick={() => navigate('/appointment')}
              >
                Book Appointment Now
              </Button>

              {showEmergency && (
                <a
                  href={`tel:${hospitalInfo.emergencyPhone}`}
                  className="w-full px-7 py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-sora font-semibold text-base flex items-center justify-center gap-2 border border-white/20 transition-all shadow-md"
                >
                  <FaPhoneAlt className="text-red-400" /> Emergency Hotline
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
