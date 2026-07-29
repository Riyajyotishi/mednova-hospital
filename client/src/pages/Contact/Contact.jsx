import React, { useState } from 'react';
import PageBanner from '../../components/common/PageBanner';
import GlassCard from '../../components/ui/GlassCard';
import SectionTitle from '../../components/ui/SectionTitle';
import Button from '../../components/ui/Button';
import { hospitalInfo } from '../../data/hospitalInfo';
import { faqs } from '../../data/faqs';
import { 
  FaMapMarkerAlt, 
  FaPhoneAlt, 
  FaEnvelope, 
  FaClock, 
  FaPaperPlane, 
  FaCheckCircle, 
  FaAmbulance,
  FaChevronDown,
  FaChevronUp
} from 'react-icons/fa';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', department: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <PageBanner
        badge="GET IN TOUCH"
        title="Contact MedNova"
        highlight="Concierge Desk"
        subtitle="Our patient navigation team is available 24/7 to answer clinical inquiries, assist international travelers, and schedule priority appointments."
        breadcrumbItems={[{ label: 'Contact Us' }]}
        image="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=800&q=80"
      />

      <section className="py-20 md:py-28 gradient-bg-mesh">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Quick Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <GlassCard className="p-6 text-center space-y-3 border border-slate-100">
              <div className="w-12 h-12 rounded-2xl bg-primary-50 text-primary-600 flex items-center justify-center text-xl mx-auto">
                <FaMapMarkerAlt />
              </div>
              <h4 className="text-base font-bold font-sora text-slate-900">Hospital Address</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {hospitalInfo.address.street}<br />{hospitalInfo.address.city}, {hospitalInfo.address.state} {hospitalInfo.address.zip}
              </p>
            </GlassCard>

            <GlassCard className="p-6 text-center space-y-3 border border-slate-100">
              <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center text-xl mx-auto">
                <FaAmbulance />
              </div>
              <h4 className="text-base font-bold font-sora text-slate-900">24/7 Emergency Line</h4>
              <a href={`tel:${hospitalInfo.emergencyPhone}`} className="text-sm font-extrabold font-sora text-red-600 hover:underline block">
                {hospitalInfo.emergencyPhone}
              </a>
              <p className="text-[10px] text-slate-400">Direct Line • Helipad Dispatch</p>
            </GlassCard>

            <GlassCard className="p-6 text-center space-y-3 border border-slate-100">
              <div className="w-12 h-12 rounded-2xl bg-secondary-50 text-secondary-600 flex items-center justify-center text-xl mx-auto">
                <FaEnvelope />
              </div>
              <h4 className="text-base font-bold font-sora text-slate-900">General & VIP Email</h4>
              <p className="text-xs font-semibold text-slate-800">{hospitalInfo.email}</p>
              <p className="text-[10px] text-slate-400">{hospitalInfo.appointmentEmail}</p>
            </GlassCard>

            <GlassCard className="p-6 text-center space-y-3 border border-slate-100">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-xl mx-auto">
                <FaClock />
              </div>
              <h4 className="text-base font-bold font-sora text-slate-900">Working Hours</h4>
              <p className="text-xs text-slate-600">{hospitalInfo.workingHours.outpatient}</p>
              <p className="text-[10px] text-emerald-600 font-bold">Emergency open 24/7</p>
            </GlassCard>
          </div>

          {/* Form & Map Split Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
            {/* Contact Form */}
            <div className="lg:col-span-7">
              <GlassCard className="p-8 md:p-10 border border-white/80 shadow-2xl space-y-6">
                <div>
                  <span className="text-xs font-sora font-semibold uppercase tracking-wider text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
                    Direct Inquiry
                  </span>
                  <h3 className="text-2xl font-extrabold font-sora text-slate-900 mt-2">Send Us a Message</h3>
                  <p className="text-xs text-slate-500 mt-1">Our patient liaisons will get back to you within 30 minutes.</p>
                </div>

                {submitted ? (
                  <div className="p-8 bg-emerald-50 text-emerald-800 rounded-3xl text-center space-y-3 border border-emerald-200">
                    <FaCheckCircle className="text-5xl text-emerald-500 mx-auto" />
                    <h4 className="text-xl font-bold font-sora">Message Received Successfully!</h4>
                    <p className="text-xs leading-relaxed">
                      Thank you for contacting MedNova Health. A clinical navigation officer has been assigned to your message and will reach out via phone or email shortly.
                    </p>
                    <Button variant="outline" size="sm" onClick={() => setSubmitted(false)}>
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Your Full Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="John Doe"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-3 rounded-2xl bg-white border border-slate-200 text-slate-800 text-xs focus:outline-none focus:border-primary-500"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address *</label>
                        <input
                          type="email"
                          required
                          placeholder="john@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3 rounded-2xl bg-white border border-slate-200 text-slate-800 text-xs focus:outline-none focus:border-primary-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number</label>
                        <input
                          type="tel"
                          placeholder="+1 (555) 000-0000"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-3 rounded-2xl bg-white border border-slate-200 text-slate-800 text-xs focus:outline-none focus:border-primary-500"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Target Department</label>
                        <select
                          value={formData.department}
                          onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                          className="w-full px-4 py-3 rounded-2xl bg-white border border-slate-200 text-slate-800 text-xs focus:outline-none focus:border-primary-500"
                        >
                          <option value="">General Inquiry</option>
                          <option value="cardiology">Cardiology</option>
                          <option value="neurology">Neurology</option>
                          <option value="oncology">Oncology</option>
                          <option value="orthopedics">Orthopedics</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Your Message or Inquiry *</label>
                      <textarea
                        rows="5"
                        required
                        placeholder="Please describe your medical question or appointment preference..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-white border border-slate-200 text-slate-800 text-xs focus:outline-none focus:border-primary-500"
                      ></textarea>
                    </div>

                    <Button type="submit" variant="primary" size="lg" fullWidth icon={FaPaperPlane}>
                      Submit Confidential Inquiry
                    </Button>
                  </form>
                )}
              </GlassCard>
            </div>

            {/* Map Preview & Location Details */}
            <div className="lg:col-span-5 space-y-6">
              <GlassCard className="p-6 border border-slate-100 space-y-4">
                <h4 className="text-base font-bold font-sora text-slate-900 flex items-center gap-2">
                  <FaMapMarkerAlt className="text-primary-500" /> Hospital Campus Map
                </h4>
                <div className="rounded-2xl overflow-hidden aspect-square relative bg-slate-900 text-white flex flex-col justify-between p-6">
                  <img
                    src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=80"
                    alt="Campus Map preview"
                    className="absolute inset-0 w-full h-full object-cover opacity-40"
                  />
                  <div className="relative z-10">
                    <span className="text-[10px] font-sora font-extrabold bg-primary-600 text-white px-3 py-1 rounded-full uppercase tracking-wider">
                      Main Campus & Helipad
                    </span>
                    <h4 className="text-lg font-bold font-sora mt-2">700 Innovation Parkway</h4>
                    <p className="text-xs text-slate-300">Suite 100, Medical Center Heights, NY 10021</p>
                  </div>

                  <div className="relative z-10 glass-dark p-4 rounded-xl text-xs space-y-1">
                    <p><strong>Parking:</strong> Valet parking at Entrance A & VIP Pavilion</p>
                    <p><strong>Helipad:</strong> Rooftop Level 8 Direct ICU Access</p>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>

          {/* Contact FAQ Accordion */}
          <div>
            <SectionTitle
              badge="HELP & FAQ"
              title="Frequently Asked"
              highlightText="Contact Questions"
            />

            <div className="max-w-3xl mx-auto space-y-4">
              {faqs[0].questions.map((faq, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl glass-card border border-slate-100 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full p-5 text-left flex items-center justify-between font-sora font-semibold text-sm text-slate-900 hover:text-primary-600 transition-colors"
                  >
                    <span>{faq.q}</span>
                    {openFaq === idx ? <FaChevronUp className="text-xs text-primary-500" /> : <FaChevronDown className="text-xs text-slate-400" />}
                  </button>

                  {openFaq === idx && (
                    <div className="p-5 pt-0 text-xs text-slate-600 leading-relaxed border-t border-slate-100/60">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
