import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FaCalendarAlt, 
  FaPhoneAlt, 
  FaUserMd, 
  FaRobot, 
  FaShieldAlt, 
  FaAward, 
  FaHeartbeat, 
  FaArrowRight, 
  FaCheckCircle, 
  FaMicrochip, 
  FaHospitalSymbol,
  FaSearch
} from 'react-icons/fa';
import Button from '../../components/ui/Button';
import SectionTitle from '../../components/ui/SectionTitle';
import GlassCard from '../../components/ui/GlassCard';
import DoctorCard from '../../components/common/DoctorCard';
import DepartmentCard from '../../components/common/DepartmentCard';
import TestimonialCard from '../../components/common/TestimonialCard';
import PackageCard from '../../components/common/PackageCard';
import BlogCard from '../../components/common/BlogCard';
import CTABanner from '../../components/common/CTABanner';
import Newsletter from '../../components/common/Newsletter';

import { doctors } from '../../data/doctors';
import { departments } from '../../data/departments';
import { testimonials } from '../../data/testimonials';
import { packages } from '../../data/packages';
import { blogs } from '../../data/blogs';
import { hospitalInfo } from '../../data/hospitalInfo';

export default function Home() {
  const navigate = useNavigate();
  const [quickDept, setQuickDept] = useState('');
  const [quickDoc, setQuickDoc] = useState('');

  const handleQuickBook = (e) => {
    e.preventDefault();
    navigate(`/appointment?department=${quickDept}&doctor=${quickDoc}`);
  };

  return (
    <div className="space-y-0">
      {/* ================= HERO SECTION ================= */}
      <section className="relative min-h-screen pt-32 pb-20 md:pt-40 md:pb-28 gradient-bg-mesh flex items-center overflow-hidden">
        {/* Glow Spheres */}
        <div className="absolute top-20 left-10 w-96 h-96 bg-primary-500/15 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-10 right-10 w-[30rem] h-[30rem] bg-secondary-500/15 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7 space-y-6 text-left"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-xs font-sora font-semibold text-primary-600 border border-white/80 shadow-sm">
                <span className="w-2.5 h-2.5 rounded-full bg-secondary-500 animate-ping"></span>
                <span>Next-Gen Robotic Healthcare System</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-sora tracking-tight text-slate-900 leading-[1.1]">
                Precision Medicine. <br />
                <span className="gradient-text">Unrivaled Excellence.</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 max-w-xl font-normal leading-relaxed">
                Experience world-leading surgical robotics, AI-powered diagnostic imaging, and compassionate luxury care designed around your wellness.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button
                  variant="primary"
                  size="lg"
                  icon={FaCalendarAlt}
                  onClick={() => navigate('/appointment')}
                >
                  Book Appointment
                </Button>

                <Button
                  variant="glass"
                  size="lg"
                  icon={FaArrowRight}
                  iconPosition="right"
                  onClick={() => navigate('/departments')}
                >
                  Explore Specialities
                </Button>
              </div>

              {/* Quick Trust Badges */}
              <div className="pt-6 grid grid-cols-3 gap-4 border-t border-slate-200/60 max-w-lg">
                <div>
                  <h4 className="text-2xl font-extrabold font-sora text-slate-900">150+</h4>
                  <p className="text-xs text-slate-500">Top Specialists</p>
                </div>
                <div>
                  <h4 className="text-2xl font-extrabold font-sora text-primary-600">99.4%</h4>
                  <p className="text-xs text-slate-500">Surgical Precision</p>
                </div>
                <div>
                  <h4 className="text-2xl font-extrabold font-sora text-secondary-600">24/7</h4>
                  <p className="text-xs text-slate-500">Emergency Dispatch</p>
                </div>
              </div>
            </motion.div>

            {/* Right Interactive Card & Visual Hero */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative rounded-4xl overflow-hidden glass-card p-3 shadow-2xl border border-white">
                <img
                  src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1000&q=80"
                  alt="MedNova Robotic Operating Suite"
                  className="w-full h-80 sm:h-96 object-cover rounded-3xl"
                />

                {/* Floating Glass Badge 1 */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute top-6 left-6 glass-panel p-3.5 rounded-2xl shadow-xl border border-white/80 flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-secondary-500 text-white flex items-center justify-center text-lg">
                    <FaRobot />
                  </div>
                  <div>
                    <p className="text-xs font-bold font-sora text-slate-900">Da Vinci Xi Robotics</p>
                    <p className="text-[10px] text-slate-500">Sub-millimeter Accuracy</p>
                  </div>
                </motion.div>

                {/* Floating Glass Badge 2 */}
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                  className="absolute bottom-6 right-6 glass-panel p-3.5 rounded-2xl shadow-xl border border-white/80 flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary-600 text-white flex items-center justify-center text-lg">
                    <FaAward />
                  </div>
                  <div>
                    <p className="text-xs font-bold font-sora text-slate-900">JCI Accredited Gold</p>
                    <p className="text-[10px] text-slate-500">100% International Standard</p>
                  </div>
                </motion.div>
              </div>

              {/* Quick Instant Booking Widget under Hero Image */}
              <div className="mt-4 glass-panel p-5 rounded-3xl border border-white shadow-lg">
                <form onSubmit={handleQuickBook} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[10px] font-sora font-bold text-slate-400 uppercase mb-1">Department</label>
                    <select
                      value={quickDept}
                      onChange={(e) => setQuickDept(e.target.value)}
                      className="w-full text-xs font-semibold p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 focus:outline-none focus:border-primary-500"
                    >
                      <option value="">Select Department...</option>
                      {departments.map((d) => (
                        <option key={d.id} value={d.id}>{d.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-sora font-bold text-slate-400 uppercase mb-1">Physician</label>
                    <select
                      value={quickDoc}
                      onChange={(e) => setQuickDoc(e.target.value)}
                      className="w-full text-xs font-semibold p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 focus:outline-none focus:border-primary-500"
                    >
                      <option value="">Select Doctor...</option>
                      {doctors.map((doc) => (
                        <option key={doc.id} value={doc.id}>{doc.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-end">
                    <Button type="submit" variant="primary" fullWidth size="sm" className="py-2.5">
                      Check Slots
                    </Button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= STATISTICS SECTION ================= */}
      <section className="py-12 bg-slate-900 text-white border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {hospitalInfo.stats.slice(0, 4).map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="space-y-1"
              >
                <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-sora gradient-text">
                  {stat.value}{stat.suffix}
                </div>
                <p className="text-xs sm:text-sm text-slate-400 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= ABOUT PREVIEW SECTION ================= */}
      <section className="py-20 md:py-28 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-6 relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=80"
                  alt="MedNova Luxury Medical Center"
                  className="w-full h-[400px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6 text-white p-4 glass-dark rounded-2xl">
                  <p className="text-xs font-sora font-bold uppercase tracking-wider text-cyan-300">Academic Medical Leadership</p>
                  <p className="text-sm font-medium mt-1">Pioneering stem cell therapy & minimal access robotics since 2010.</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-6 space-y-6"
            >
              <SectionTitle
                align="left"
                badge="ABOUT MEDNOVA HEALTH"
                title="Redefining Healthcare Through"
                highlightText="Luxury & Innovation"
                subtitle="MedNova is built upon a philosophy of zero compromise. We integrate leading robotic technology with resort-grade patient amenities."
              />

              <div className="space-y-4">
                {hospitalInfo.values.slice(0, 3).map((val, idx) => (
                  <div key={idx} className="flex items-start gap-4 p-4 rounded-2xl glass-card border border-slate-100 hover:border-primary-200 transition-colors">
                    <div className="p-3 rounded-xl bg-primary-50 text-primary-600 text-lg">
                      <FaCheckCircle />
                    </div>
                    <div>
                      <h4 className="text-base font-bold font-sora text-slate-900">{val.title}</h4>
                      <p className="text-xs text-slate-600 mt-1">{val.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Button variant="primary" icon={FaArrowRight} iconPosition="right" onClick={() => navigate('/about')}>
                  Discover Our Full Legacy
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= DEPARTMENTS SECTION ================= */}
      <section className="py-20 md:py-28 gradient-bg-mesh">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            badge="CENTERS OF EXCELLENCE"
            title="World-Class Specialized"
            highlightText="Medical Departments"
            subtitle="From complex neurosurgery to fetal intervention, our specialized institutes are led by internationally recognized clinical directors."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {departments.map((dept) => (
              <DepartmentCard key={dept.id} department={dept} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg" onClick={() => navigate('/departments')}>
              View All 50+ Specializations
            </Button>
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="py-20 md:py-28 bg-slate-950 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionTitle
            light
            badge="THE MEDNOVA ADVANTAGE"
            title="Why International Patients Choose"
            highlightText="MedNova Healthcare"
            subtitle="Engineered for clinical precision, minimal hospital stays, and absolute peace of mind."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: FaRobot,
                title: "Robotic Keyhole Surgery",
                desc: "3D high-definition endoscopy and sub-millimeter wristed instruments reduce surgical trauma and accelerate healing."
              },
              {
                icon: FaMicrochip,
                title: "AI Precision Telemetry",
                desc: "Real-time AI monitoring detects organ strain and biomarker variances hours before standard clinical alarms."
              },
              {
                icon: FaShieldAlt,
                title: "JCI International Safety",
                desc: "Strict adherence to global gold-standard infection controls, sterile airflow operating suites, and medication safety."
              }
            ].map((item, idx) => (
              <GlassCard key={idx} dark className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-primary-600 to-secondary-500 flex items-center justify-center text-2xl text-white shadow-lg">
                  <item.icon />
                </div>
                <h3 className="text-xl font-bold font-sora text-white">{item.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{item.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TOP DOCTORS SECTION ================= */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            badge="CLINICAL LEADERSHIP"
            title="Meet Our Distinguished"
            highlightText="Medical Specialists"
            subtitle="Consult with world leaders in cardiothoracic surgery, neuro-oncology, and robotic orthopedics."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {doctors.slice(0, 3).map((doc) => (
              <DoctorCard key={doc.id} doctor={doc} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="primary" size="lg" onClick={() => navigate('/doctors')}>
              Browse All Doctors & Directory
            </Button>
          </div>
        </div>
      </section>

      {/* ================= PATIENT JOURNEY ================= */}
      <section className="py-20 md:py-28 gradient-bg-mesh">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            badge="SEAMLESS CARE PROCESS"
            title="Your Patient Journey At"
            highlightText="MedNova Healthcare"
            subtitle="From digital triage to post-discharge recovery, experience frictionless personalized care."
          />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            {[
              { step: "01", title: "Digital Triage & Booking", desc: "Select your specialist, upload existing diagnostic scans, and confirm your slot instantly." },
              { step: "02", title: "AI Diagnostic Scan", desc: "Undergo low-dose ultra-fast scanning and genomic biomarker analysis in our VIP pavilion." },
              { step: "03", title: "Robotic Precision Care", desc: "Receive targeted robotic surgery or personalized cell therapy with 24/7 care monitoring." },
              { step: "04", title: "Concierge Longevity", desc: "Post-discharge rehabilitation and remote continuous health tracking via our patient portal." }
            ].map((item, idx) => (
              <GlassCard key={idx} className="space-y-3 relative p-6 border border-slate-100">
                <span className="text-4xl font-extrabold font-sora text-primary-200 block">{item.step}</span>
                <h4 className="text-lg font-bold font-sora text-slate-900">{item.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            badge="PATIENT STORIES"
            title="Transformative Healing"
            highlightText="Real Patient Reviews"
            subtitle="Read how our robotic surgical teams and compassionate staff saved lives and restored active living."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>
        </div>
      </section>

      {/* ================= HEALTH PACKAGES ================= */}
      <section className="py-20 md:py-28 gradient-bg-mesh">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            badge="PREVENTIVE SCREENINGS"
            title="Executive Precision"
            highlightText="Health Packages"
            subtitle="Tailored diagnostic packages designed for early detection of cardiovascular and oncological risks."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {packages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* ================= EMERGENCY CTA ================= */}
      <CTABanner />

      {/* ================= LATEST BLOGS ================= */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            badge="MEDICAL INSIGHTS"
            title="Latest Research &"
            highlightText="Health Journal Articles"
            subtitle="Stay informed on breakthroughs in artificial intelligence, cellular immunotherapy, and longevity."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogs.slice(0, 3).map((b) => (
              <BlogCard key={b.id} blog={b} />
            ))}
          </div>
        </div>
      </section>

      {/* ================= NEWSLETTER ================= */}
      <Newsletter />
    </div>
  );
}
