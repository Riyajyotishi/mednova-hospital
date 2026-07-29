import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaSearch, 
  FaAmbulance, 
  FaCalendarAlt, 
  FaBars, 
  FaTimes, 
  FaUser, 
  FaHeartbeat,
  FaChevronDown 
} from 'react-icons/fa';
import Button from '../ui/Button';
import SearchModal from '../ui/SearchModal';
import EmergencyModal from '../ui/EmergencyModal';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [emergencyOpen, setEmergencyOpen] = useState(false);
  const [deptDropdown, setDeptDropdown] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setDeptDropdown(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Doctors', path: '/doctors' },
    { 
      name: 'Departments', 
      path: '/departments',
      hasDropdown: true,
      items: [
        { name: 'Cardiology', path: '/departments#cardiology' },
        { name: 'Neurology', path: '/departments#neurology' },
        { name: 'Oncology', path: '/departments#oncology' },
        { name: 'Orthopedics', path: '/departments#orthopedics' },
        { name: 'Pediatrics', path: '/departments#pediatrics' },
        { name: 'Robotics Surgery', path: '/departments#robotics' }
      ]
    },
    { name: 'Treatments', path: '/treatments' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' }
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'glass-nav shadow-glass py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-primary-600 to-secondary-500 flex items-center justify-center text-white shadow-md shadow-primary-500/30 group-hover:scale-105 transition-transform">
              <FaHeartbeat className="text-xl animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="font-sora font-extrabold text-2xl tracking-tight text-slate-900 leading-none">
                Med<span className="gradient-text">Nova</span>
              </span>
              <span className="text-[10px] font-semibold tracking-widest text-slate-400 uppercase mt-0.5">
                Luxury Healthcare
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Menu */}
          <nav className="hidden lg:flex items-center gap-1 glass-panel px-4 py-1.5 rounded-full border border-white/80 shadow-sm">
            {navLinks.map((link) => (
              <div 
                key={link.name} 
                className="relative group"
                onMouseEnter={() => link.hasDropdown && setDeptDropdown(true)}
                onMouseLeave={() => link.hasDropdown && setDeptDropdown(false)}
              >
                <Link
                  to={link.path}
                  className={`flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 font-inter ${
                    isActive(link.path)
                      ? 'bg-primary-500 text-white font-semibold shadow-md shadow-primary-500/25'
                      : 'text-slate-700 hover:text-primary-600 hover:bg-slate-100/60'
                  }`}
                >
                  {link.name}
                  {link.hasDropdown && <FaChevronDown className="text-[10px] opacity-75" />}
                </Link>

                {/* Dropdown for Departments */}
                {link.hasDropdown && deptDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 mt-2 w-56 glass-card rounded-2xl p-2 shadow-2xl border border-slate-100 z-50"
                  >
                    {link.items.map((subItem) => (
                      <Link
                        key={subItem.name}
                        to={subItem.path}
                        className="block px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-700 hover:text-primary-600 hover:bg-primary-50 transition-colors"
                      >
                        {subItem.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </div>
            ))}
          </nav>

          {/* Right Action Controls */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Search Trigger */}
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2.5 rounded-2xl glass-panel text-slate-700 hover:text-primary-600 hover:shadow-sm transition-all"
              title="Search"
            >
              <FaSearch className="text-base" />
            </button>

            {/* Emergency Hotline Button */}
            <button
              onClick={() => setEmergencyOpen(true)}
              className="px-3.5 py-2 rounded-2xl bg-red-50 text-red-600 border border-red-200/60 text-xs font-sora font-semibold flex items-center gap-2 hover:bg-red-100 transition-colors shadow-sm"
            >
              <FaAmbulance className="text-sm text-red-500 animate-bounce" />
              <span>Emergency</span>
            </button>

            {/* Book Appointment CTA */}
            <Button
              variant="primary"
              size="sm"
              icon={FaCalendarAlt}
              onClick={() => navigate('/appointment')}
            >
              Book Appointment
            </Button>

            {/* Login Link */}
            <Link
              to="/login"
              className="p-2.5 rounded-2xl text-slate-600 hover:text-primary-600 hover:bg-slate-100/60 transition-colors"
              title="Patient Login"
            >
              <FaUser />
            </Link>
          </div>

          {/* Mobile Menu Hamburger Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 rounded-xl text-slate-700 hover:bg-slate-100"
            >
              <FaSearch />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl text-slate-800 hover:bg-slate-100 focus:outline-none"
            >
              {mobileMenuOpen ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-md lg:hidden flex justify-end"
          >
            <div className="w-full max-w-sm bg-white h-full shadow-2xl p-6 flex flex-col justify-between overflow-y-auto">
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <FaHeartbeat className="text-primary-600 text-2xl" />
                    <span className="font-sora font-extrabold text-xl text-slate-900">MedNova</span>
                  </div>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 rounded-full text-slate-400 hover:bg-slate-100"
                  >
                    <FaTimes className="text-lg" />
                  </button>
                </div>

                <nav className="mt-6 space-y-2">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      to={link.path}
                      className={`block px-4 py-3 rounded-2xl text-base font-semibold font-sora ${
                        isActive(link.path)
                          ? 'bg-primary-500 text-white shadow-md shadow-primary-500/25'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {link.name}
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="space-y-3 pt-6 border-t border-slate-100">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setEmergencyOpen(true);
                  }}
                  className="w-full py-3 rounded-2xl bg-red-50 text-red-600 border border-red-200 text-sm font-sora font-semibold flex items-center justify-center gap-2"
                >
                  <FaAmbulance /> 24/7 Emergency Dispatch
                </button>

                <Button
                  variant="primary"
                  fullWidth
                  icon={FaCalendarAlt}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    navigate('/appointment');
                  }}
                >
                  Book Appointment
                </Button>

                <div className="flex items-center justify-between text-xs text-slate-500 pt-2">
                  <Link to="/login" className="hover:text-primary-600">Patient Login</Link>
                  <Link to="/register" className="hover:text-primary-600">Register Account</Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Modals */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <EmergencyModal isOpen={emergencyOpen} onClose={() => setEmergencyOpen(false)} />
    </>
  );
}
