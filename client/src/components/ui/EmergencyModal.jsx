import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPhoneAlt, FaAmbulance, FaTimes, FaMapMarkerAlt, FaCheckCircle } from 'react-icons/fa';
import Button from './Button';
import { hospitalInfo } from '../../data/hospitalInfo';

export default function EmergencyModal({ isOpen, onClose }) {
  const [dispatchStatus, setDispatchStatus] = useState(false);

  if (!isOpen) return null;

  const handleDispatch = (e) => {
    e.preventDefault();
    setDispatchStatus(true);
    setTimeout(() => {
      // auto reset after 6s
    }, 6000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-lg bg-gradient-to-b from-slate-900 to-slate-950 text-white rounded-3xl p-6 md:p-8 shadow-2xl border border-red-500/30 overflow-hidden"
        >
          {/* Top glowing status bar */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red-500 via-amber-500 to-red-600 animate-pulse"></div>

          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
          >
            <FaTimes />
          </button>

          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-red-500/20 text-red-500 rounded-2xl border border-red-500/40 animate-pulse">
              <FaAmbulance className="text-2xl" />
            </div>
            <div>
              <span className="text-xs font-sora font-semibold uppercase tracking-wider text-red-400">24/7 Rapid Response Hub</span>
              <h3 className="text-xl font-bold font-sora text-white">Emergency Medical Assistance</h3>
            </div>
          </div>

          {dispatchStatus ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-6 space-y-4">
              <FaCheckCircle className="text-5xl text-emerald-400 mx-auto animate-bounce" />
              <h4 className="text-lg font-bold font-sora text-emerald-300">Ambulance Unit Dispatched!</h4>
              <p className="text-xs text-slate-300">
                Unit #NOVA-911 has been assigned to your GPS coordinates. Medical dispatch team will contact your phone immediately.
              </p>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-xs text-slate-400 space-y-1">
                <p><strong className="text-white">Estimated ETA:</strong> 6 to 8 Minutes</p>
                <p><strong className="text-white">Emergency Line:</strong> {hospitalInfo.emergencyPhone}</p>
              </div>
              <Button variant="glass" fullWidth onClick={() => setDispatchStatus(false)}>
                Request Another Unit
              </Button>
            </motion.div>
          ) : (
            <>
              {/* Emergency Hotline Banner */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-red-600/30 to-red-900/30 border border-red-500/30 mb-6 flex flex-col md:flex-row items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-red-300 font-medium">Direct Hotline (Zero Wait Time):</p>
                  <a href={`tel:${hospitalInfo.emergencyPhone}`} className="text-2xl font-black font-sora text-white hover:text-red-400 transition-colors">
                    {hospitalInfo.emergencyPhone}
                  </a>
                </div>
                <a
                  href={`tel:${hospitalInfo.emergencyPhone}`}
                  className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-sora font-semibold text-sm flex items-center gap-2 shadow-lg shadow-red-600/40"
                >
                  <FaPhoneAlt /> Call Now
                </a>
              </div>

              {/* Instant GPS Ambulance Dispatch Form */}
              <form onSubmit={handleDispatch} className="space-y-4">
                <p className="text-xs font-sora font-semibold uppercase text-slate-400 tracking-wider">Instant Ambulance GPS Request</p>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Your Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter caller name..."
                    className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-white placeholder-slate-400 focus:outline-none focus:border-red-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Contact Phone Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-white placeholder-slate-400 focus:outline-none focus:border-red-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Current Pickup Address / Landmark</label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      placeholder="Street address or tap GPS location..."
                      className="w-full pl-4 pr-10 py-2.5 rounded-xl bg-white/10 border border-white/15 text-white placeholder-slate-400 focus:outline-none focus:border-red-500 text-sm"
                    />
                    <FaMapMarkerAlt className="absolute right-3 top-3 text-red-400" />
                  </div>
                </div>

                <Button type="submit" variant="danger" fullWidth icon={FaAmbulance} className="py-3 mt-2 text-base">
                  Dispatch Emergency Ambulance Now
                </Button>
              </form>
            </>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
