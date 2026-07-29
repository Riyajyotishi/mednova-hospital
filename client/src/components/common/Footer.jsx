import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaHeartbeat, 
  FaPhoneAlt, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaAmbulance, 
  FaTwitter, 
  FaFacebookF, 
  FaLinkedinIn, 
  FaInstagram, 
  FaArrowRight 
} from 'react-icons/fa';
import { hospitalInfo } from '../../data/hospitalInfo';
import { departments } from '../../data/departments';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-20 pb-10 border-t border-slate-800/80 relative overflow-hidden">
      {/* Glow Orbs in background */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Emergency & Newsletter Highlight Bar */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900 to-slate-850 border border-slate-800 shadow-2xl mb-16 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-5">
            <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 text-3xl">
              <FaAmbulance className="animate-bounce" />
            </div>
            <div>
              <span className="text-xs font-sora font-semibold uppercase tracking-wider text-red-400">Need Immediate Help?</span>
              <h4 className="text-xl font-bold font-sora text-white">24/7 International Emergency Response</h4>
              <p className="text-xs text-slate-400 mt-1">Helipad, mobile trauma ICU, and cardiac desk operating 24 hours.</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
            <a
              href={`tel:${hospitalInfo.emergencyPhone}`}
              className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-sora font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-red-600/30 transition-all"
            >
              <FaPhoneAlt /> {hospitalInfo.emergencyPhone}
            </a>
            <Link
              to="/appointment"
              className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-sora font-semibold text-sm flex items-center justify-center gap-2 border border-white/10 transition-all"
            >
              Book Priority Slot <FaArrowRight />
            </Link>
          </div>
        </div>

        {/* Footer Main Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-slate-800/60">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-6">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-primary-600 to-secondary-500 flex items-center justify-center text-white shadow-md">
                <FaHeartbeat className="text-xl" />
              </div>
              <span className="font-sora font-extrabold text-2xl tracking-tight text-white">
                Med<span className="gradient-text">Nova</span>
              </span>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed pr-4">
              MedNova is a premier luxury academic medical system pioneering robotic cardiac surgery, precision targeted oncology, and 24/7 emergency response with deep human compassion.
            </p>

            <div className="space-y-3 text-xs text-slate-400">
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-primary-400 text-sm mt-0.5" />
                <span>{hospitalInfo.address.street}, {hospitalInfo.address.city}, {hospitalInfo.address.state} {hospitalInfo.address.zip}</span>
              </div>
              <div className="flex items-center gap-3">
                <FaPhoneAlt className="text-secondary-400 text-sm" />
                <span>{hospitalInfo.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <FaEnvelope className="text-primary-400 text-sm" />
                <span>{hospitalInfo.email}</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              {[
                { icon: FaTwitter, href: '#' },
                { icon: FaFacebookF, href: '#' },
                { icon: FaLinkedinIn, href: '#' },
                { icon: FaInstagram, href: '#' }
              ].map((s, idx) => (
                <a
                  key={idx}
                  href={s.href}
                  className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-primary-600 hover:border-primary-500 transition-all"
                >
                  <s.icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div>
            <h5 className="font-sora font-bold text-white text-sm tracking-wide uppercase mb-5">Quick Links</h5>
            <ul className="space-y-3 text-xs">
              {[
                { name: 'About Hospital', path: '/about' },
                { name: 'Expert Doctors', path: '/doctors' },
                { name: 'Treatments & Tech', path: '/treatments' },
                { name: 'Medical Blog', path: '/blog' },
                { name: 'Contact & Location', path: '/contact' },
                { name: 'Book Appointment', path: '/appointment' },
                { name: 'Patient Login', path: '/login' }
              ].map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className="text-slate-400 hover:text-cyan-300 transition-colors flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500"></span>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Specialities & Departments */}
          <div>
            <h5 className="font-sora font-bold text-white text-sm tracking-wide uppercase mb-5">Departments</h5>
            <ul className="space-y-3 text-xs">
              {departments.map((dept) => (
                <li key={dept.id}>
                  <Link to="/departments" className="text-slate-400 hover:text-cyan-300 transition-colors flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary-500"></span>
                    {dept.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Box */}
          <div>
            <h5 className="font-sora font-bold text-white text-sm tracking-wide uppercase mb-5">Health Newsletter</h5>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              Subscribe to MedNova Insights for monthly medical breakthroughs and longevity tips.
            </p>
            <form onSubmit={(e) => { e.preventDefault(); alert('Subscribed to MedNova Insights!'); }} className="space-y-3">
              <input
                type="email"
                required
                placeholder="Enter your email..."
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-primary-500 text-xs"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-primary-600 to-secondary-600 text-white font-sora font-semibold text-xs hover:opacity-90 transition-opacity shadow-md"
              >
                Subscribe Now
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Copyright & Legal links */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} MedNova Healthcare System. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-400 transition-colors">HIPAA Compliance</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
