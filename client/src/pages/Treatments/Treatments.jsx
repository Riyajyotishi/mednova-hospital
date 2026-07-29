import React, { useState } from 'react';
import PageBanner from '../../components/common/PageBanner';
import TreatmentCard from '../../components/common/TreatmentCard';
import SectionTitle from '../../components/ui/SectionTitle';
import GlassCard from '../../components/ui/GlassCard';
import Button from '../../components/ui/Button';
import CTABanner from '../../components/common/CTABanner';
import { treatments } from '../../data/treatments';
import { FaMicrochip, FaClock, FaCheckDouble, FaTimes, FaQuestionCircle, FaArrowRight } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

export default function Treatments() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedTreatment, setSelectedTreatment] = useState(null);
  const navigate = useNavigate();

  const categories = ['all', 'Cardiovascular', 'Oncology', 'Orthopedics', 'Neurosurgery & Radiation', 'Pediatrics & Fetal'];

  const filteredTreatments = activeCategory === 'all'
    ? treatments
    : treatments.filter((t) => t.category === activeCategory);

  return (
    <div>
      <PageBanner
        badge="ADVANCED PROCEDURES"
        title="Cutting-Edge Medical &"
        highlight="Robotic Treatments"
        subtitle="Discover sub-millimeter robotic surgeries, targeted cellular immunotherapies, and non-invasive radiosurgery."
        breadcrumbItems={[{ label: 'Treatments' }]}
        image="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=800&q=80"
      />

      <section className="py-20 md:py-28 gradient-bg-mesh min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Tabs */}
          <div className="flex items-center justify-center gap-2 flex-wrap mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-2xl text-xs font-sora font-semibold transition-all capitalize ${
                  activeCategory === cat
                    ? 'bg-primary-600 text-white shadow-md shadow-primary-600/30'
                    : 'glass-panel text-slate-700 hover:bg-white'
                }`}
              >
                {cat === 'all' ? 'All Treatment Categories' : cat}
              </button>
            ))}
          </div>

          {/* Treatments Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTreatments.map((t) => (
              <div key={t.id} onClick={() => setSelectedTreatment(t)} className="cursor-pointer">
                <TreatmentCard treatment={t} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Treatment Expander Modal */}
      {selectedTreatment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-md">
          <div className="relative w-full max-w-3xl bg-white rounded-4xl p-6 md:p-10 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedTreatment(null)}
              className="absolute top-6 right-6 p-2 rounded-full text-slate-400 hover:bg-slate-100"
            >
              <FaTimes className="text-xl" />
            </button>

            <span className="text-xs font-sora font-semibold uppercase text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
              {selectedTreatment.category}
            </span>

            <h2 className="text-3xl font-extrabold font-sora text-slate-900 mt-2">{selectedTreatment.title}</h2>

            <img
              src={selectedTreatment.image}
              alt={selectedTreatment.title}
              className="w-full h-64 object-cover rounded-2xl my-6"
            />

            <p className="text-sm text-slate-600 leading-relaxed mb-6">{selectedTreatment.longDesc}</p>

            {/* Spec grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-100 mb-6">
              <div>
                <span className="text-xs text-slate-400 font-semibold flex items-center gap-1 mb-1">
                  <FaMicrochip className="text-primary-500" /> Technology Used
                </span>
                <p className="text-xs font-bold text-slate-800">{selectedTreatment.technology}</p>
              </div>

              <div>
                <span className="text-xs text-slate-400 font-semibold flex items-center gap-1 mb-1">
                  <FaClock className="text-secondary-500" /> Recovery Timeline
                </span>
                <p className="text-xs font-bold text-slate-800">{selectedTreatment.recoveryTime}</p>
              </div>

              <div>
                <span className="text-xs text-slate-400 font-semibold flex items-center gap-1 mb-1">
                  <FaCheckDouble className="text-emerald-500" /> Efficacy / Success
                </span>
                <p className="text-xs font-bold text-emerald-600">{selectedTreatment.successRate}</p>
              </div>
            </div>

            {/* FAQs */}
            {selectedTreatment.faqs && (
              <div className="space-y-3 mb-6">
                <h4 className="text-sm font-bold font-sora text-slate-800 flex items-center gap-2">
                  <FaQuestionCircle className="text-primary-500" /> Frequently Asked Questions
                </h4>
                {selectedTreatment.faqs.map((faq, idx) => (
                  <div key={idx} className="p-4 bg-white rounded-xl border border-slate-100 text-xs">
                    <p className="font-bold text-slate-900 mb-1 font-sora">Q: {faq.q}</p>
                    <p className="text-slate-600">{faq.a}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
              <Button variant="ghost" onClick={() => setSelectedTreatment(null)}>
                Close
              </Button>
              <Button
                variant="primary"
                icon={FaArrowRight}
                onClick={() => {
                  setSelectedTreatment(null);
                  navigate(`/appointment?department=${selectedTreatment.departmentId}`);
                }}
              >
                Inquire About Treatment
              </Button>
            </div>
          </div>
        </div>
      )}

      <CTABanner />
    </div>
  );
}
