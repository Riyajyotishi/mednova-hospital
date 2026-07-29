import React, { useState } from 'react';
import PageBanner from '../../components/common/PageBanner';
import DepartmentCard from '../../components/common/DepartmentCard';
import SectionTitle from '../../components/ui/SectionTitle';
import GlassCard from '../../components/ui/GlassCard';
import Button from '../../components/ui/Button';
import CTABanner from '../../components/common/CTABanner';
import { departments } from '../../data/departments';
import { FaCheckCircle, FaUserMd, FaBed, FaProcedures, FaArrowRight, FaTimes } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

export default function Departments() {
  const [selectedDept, setSelectedDept] = useState(null);
  const navigate = useNavigate();

  return (
    <div>
      <PageBanner
        badge="CENTERS OF EXCELLENCE"
        title="Specialized Clinical"
        highlight="Departments & Institutes"
        subtitle="MedNova operates 6 flagship international medical institutes equipped with hybrid operating rooms and robotic surgical suites."
        breadcrumbItems={[{ label: 'Departments' }]}
        image="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80"
      />

      <section className="py-20 md:py-28 gradient-bg-mesh min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            badge="EXPLORE CLINICAL DISCIPLINES"
            title="Comprehensive Tertiary"
            highlightText="Medical Care"
            subtitle="Click on any institute to view clinical capabilities, specialized equipment, and lead surgeons."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {departments.map((dept) => (
              <div key={dept.id} onClick={() => setSelectedDept(dept)} className="cursor-pointer">
                <DepartmentCard department={dept} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Department Detail Expander Modal */}
      {selectedDept && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-md">
          <div className="relative w-full max-w-3xl bg-white rounded-4xl p-6 md:p-10 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedDept(null)}
              className="absolute top-6 right-6 p-2 rounded-full text-slate-400 hover:bg-slate-100"
            >
              <FaTimes className="text-xl" />
            </button>

            <span className="text-xs font-sora font-semibold uppercase text-secondary-600 bg-secondary-50 px-3 py-1 rounded-full">
              {selectedDept.badge}
            </span>

            <h2 className="text-3xl font-extrabold font-sora text-slate-900 mt-2">{selectedDept.name}</h2>
            <p className="text-xs text-slate-500 font-semibold mt-0.5">Head of Department: {selectedDept.headDoctor}</p>

            <img
              src={selectedDept.image}
              alt={selectedDept.name}
              className="w-full h-64 object-cover rounded-2xl my-6"
            />

            <h4 className="text-base font-bold font-sora text-slate-800 mb-2">Institute Overview</h4>
            <p className="text-sm text-slate-600 leading-relaxed mb-6">{selectedDept.fullDesc}</p>

            {/* Department Stats */}
            <div className="grid grid-cols-3 gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 mb-6 text-center">
              <div>
                <span className="text-xs text-slate-400 font-semibold block">Capacity</span>
                <span className="text-base font-bold text-slate-800 font-sora">{selectedDept.stats.beds}</span>
              </div>
              <div>
                <span className="text-xs text-slate-400 font-semibold block">Annual Surgeries</span>
                <span className="text-base font-bold text-primary-600 font-sora">{selectedDept.stats.surgeries || selectedDept.stats.treatments}</span>
              </div>
              <div>
                <span className="text-xs text-slate-400 font-semibold block">Success Rate</span>
                <span className="text-base font-bold text-emerald-600 font-sora">{selectedDept.stats.successRate}</span>
              </div>
            </div>

            <h4 className="text-base font-bold font-sora text-slate-800 mb-3">Key Surgical & Diagnostic Procedures</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {selectedDept.keyServices.map((service, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-slate-700 p-3 bg-primary-50/50 rounded-xl border border-primary-100">
                  <FaCheckCircle className="text-primary-600 flex-shrink-0" />
                  <span>{service}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
              <Button variant="ghost" onClick={() => setSelectedDept(null)}>
                Close Window
              </Button>
              <Button variant="primary" icon={FaArrowRight} onClick={() => { setSelectedDept(null); navigate(`/appointment?department=${selectedDept.id}`); }}>
                Book Consultation in {selectedDept.name}
              </Button>
            </div>
          </div>
        </div>
      )}

      <CTABanner />
    </div>
  );
}
