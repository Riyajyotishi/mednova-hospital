import React, { useState } from 'react';
import { motion } from 'framer-motion';
import PageBanner from '../../components/common/PageBanner';
import SectionTitle from '../../components/ui/SectionTitle';
import GlassCard from '../../components/ui/GlassCard';
import CTABanner from '../../components/common/CTABanner';
import { hospitalInfo } from '../../data/hospitalInfo';
import { FaAward, FaHeartbeat, FaShieldAlt, FaLightbulb, FaRobot, FaCheckCircle, FaUserMd } from 'react-icons/fa';

export default function About() {
  const [activeFacility, setActiveFacility] = useState(0);

  return (
    <div>
      {/* Page Banner Header */}
      <PageBanner
        badge="ABOUT MEDNOVA HEALTH SYSTEM"
        title="Pioneering Academic Excellence &"
        highlight="Futuristic Patient Care"
        subtitle="MedNova is an international leader in robotic surgery, targeted cancer therapies, and resort-grade healing environments."
        breadcrumbItems={[{ label: 'About Us' }]}
        image="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80"
      />

      {/* Hospital Story & Mission Vision */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-6 space-y-6"
            >
              <SectionTitle
                align="left"
                badge="OUR STORY"
                title="A Tradition of Medical Innovation &"
                highlightText="Compassionate Healing"
                subtitle="Founded in 2010 as a specialized cardiovascular institute, MedNova has grown into a 500-bed luxury academic medical center serving over 45,000 international patients annually."
              />

              <p className="text-sm text-slate-600 leading-relaxed">
                We believe that healing encompasses both world-class clinical outcomes and emotional dignity. Our state-of-the-art facility integrates Da Vinci Xi robotics, sub-millimeter radiosurgery, and cleanroom biopharma laboratories under one roof.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl glass-card border border-slate-100">
                  <h4 className="text-3xl font-extrabold font-sora text-primary-600">500+</h4>
                  <p className="text-xs text-slate-500 mt-1 font-semibold">VIP & Acute ICU Beds</p>
                </div>
                <div className="p-4 rounded-2xl glass-card border border-slate-100">
                  <h4 className="text-3xl font-extrabold font-sora text-secondary-600">100%</h4>
                  <p className="text-xs text-slate-500 mt-1 font-semibold">JCI Quality Compliance</p>
                </div>
              </div>
            </motion.div>

            {/* Mission & Vision Cards */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-6 space-y-6"
            >
              <GlassCard className="p-8 border-l-4 border-l-primary-500 border-slate-100">
                <span className="text-xs font-sora font-semibold uppercase text-primary-600 tracking-wider">Our Mission</span>
                <h3 className="text-xl font-bold font-sora text-slate-900 mt-1 mb-3">Transformative Clinical Excellence</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{hospitalInfo.mission}</p>
              </GlassCard>

              <GlassCard className="p-8 border-l-4 border-l-secondary-500 border-slate-100">
                <span className="text-xs font-sora font-semibold uppercase text-secondary-600 tracking-wider">Our Vision</span>
                <h3 className="text-xl font-bold font-sora text-slate-900 mt-1 mb-3">Redefining Global Standard of Care</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{hospitalInfo.vision}</p>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 md:py-28 gradient-bg-mesh">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            badge="OUR GUIDING PRINCIPLES"
            title="The Core Values Behind"
            highlightText="Every Diagnostic Plan"
            subtitle="Built on clinical ethics, patient safety, and unrelenting technological advancement."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {hospitalInfo.values.map((val, idx) => (
              <GlassCard key={idx} className="p-6 space-y-4 border border-slate-100">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-primary-500 to-secondary-500 text-white flex items-center justify-center text-xl shadow-md">
                  <FaCheckCircle />
                </div>
                <h3 className="text-lg font-bold font-sora text-slate-900">{val.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{val.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            badge="OUR MILESTONES"
            title="A Decade of Pioneering"
            highlightText="Healthcare Breakthroughs"
            subtitle="Trace our journey from a specialized cardiac institute to a premier global medical system."
          />

          <div className="relative border-l-2 border-primary-200 ml-4 md:ml-32 space-y-12 pl-6 md:pl-10">
            {hospitalInfo.timeline.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative"
              >
                <div className="absolute -left-[31px] md:-left-[47px] top-0 w-6 h-6 rounded-full bg-primary-600 border-4 border-white shadow-md"></div>
                <span className="text-xs font-sora font-extrabold text-primary-600 bg-primary-50 px-3 py-1 rounded-full uppercase tracking-wider">
                  {item.year}
                </span>
                <h4 className="text-xl font-bold font-sora text-slate-900 mt-2">{item.title}</h4>
                <p className="text-xs text-slate-600 mt-1 max-w-2xl leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Achievements */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            light
            badge="RECOGNITION"
            title="International Accreditations &"
            highlightText="Global Awards"
            subtitle="Certified by international healthcare rating boards for clinical quality and zero surgical error rates."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {hospitalInfo.awards.map((award, idx) => (
              <GlassCard key={idx} dark className="p-6 text-center space-y-3">
                <div className="w-14 h-14 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center text-3xl mx-auto border border-amber-500/30">
                  <FaAward />
                </div>
                <h4 className="text-base font-bold font-sora text-white">{award.name}</h4>
                <p className="text-xs text-slate-400">{award.issuer}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            badge="EXECUTIVE DIRECTORS"
            title="Meet Our Visionary"
            highlightText="Leadership Team"
            subtitle="Guided by clinical pioneers with decades of academic medical center administration experience."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {hospitalInfo.leadership.map((leader, idx) => (
              <GlassCard key={idx} className="p-6 space-y-4 border border-slate-100">
                <img
                  src={leader.image}
                  alt={leader.name}
                  className="w-full h-64 object-cover rounded-2xl"
                />
                <div>
                  <span className="text-[11px] font-sora font-semibold text-primary-600 uppercase tracking-wider">{leader.role}</span>
                  <h3 className="text-xl font-bold font-sora text-slate-900 mt-1">{leader.name}</h3>
                  <p className="text-xs font-medium text-slate-500 mt-0.5">{leader.specialty}</p>
                  <p className="text-xs text-slate-600 mt-3 leading-relaxed">{leader.bio}</p>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Hospital Facilities & Gallery */}
      <section className="py-20 md:py-28 gradient-bg-mesh">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            badge="WORLD-CLASS INFRASTRUCTURE"
            title="State-of-the-Art Medical"
            highlightText="Facilities & VIP Suites"
            subtitle="Take an interactive tour of our laminar airflow operating suites, proton therapy centers, and heliports."
          />

          {/* Interactive Facility Switcher */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 space-y-3">
              {hospitalInfo.facilities.map((fac, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveFacility(idx)}
                  className={`w-full text-left p-4 rounded-2xl transition-all duration-300 font-sora ${
                    activeFacility === idx
                      ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/30'
                      : 'glass-panel text-slate-800 hover:bg-white'
                  }`}
                >
                  <h4 className="text-sm font-bold">{fac.name}</h4>
                  <p className={`text-xs mt-1 line-clamp-1 ${activeFacility === idx ? 'text-cyan-100' : 'text-slate-500'}`}>
                    {fac.desc}
                  </p>
                </button>
              ))}
            </div>

            <div className="lg:col-span-8">
              <motion.div
                key={activeFacility}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="relative rounded-3xl overflow-hidden glass-card p-3 shadow-2xl border border-white"
              >
                <img
                  src={hospitalInfo.facilities[activeFacility].image}
                  alt={hospitalInfo.facilities[activeFacility].name}
                  className="w-full h-96 object-cover rounded-2xl"
                />
                <div className="p-6 bg-white/95 backdrop-blur-md rounded-2xl mt-3">
                  <h3 className="text-xl font-bold font-sora text-slate-900">{hospitalInfo.facilities[activeFacility].name}</h3>
                  <p className="text-sm text-slate-600 mt-2">{hospitalInfo.facilities[activeFacility].desc}</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <CTABanner />
    </div>
  );
}
