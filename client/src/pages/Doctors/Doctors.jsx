import React, { useState } from 'react';
import PageBanner from '../../components/common/PageBanner';
import DoctorCard from '../../components/common/DoctorCard';
import SectionTitle from '../../components/ui/SectionTitle';
import CTABanner from '../../components/common/CTABanner';
import { doctors } from '../../data/doctors';
import { departments } from '../../data/departments';
import { FaSearch, FaFilter, FaUserMd, FaStar } from 'react-icons/fa';

export default function Doctors() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('all');
  const [selectedExp, setSelectedExp] = useState('all');
  const [minRating, setMinRating] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);

  const doctorsPerPage = 6;

  // Filtering Logic
  const filteredDoctors = doctors.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          doc.specialization.some(s => s.toLowerCase().includes(searchTerm.toLowerCase())) ||
                          doc.departmentName.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesDept = selectedDept === 'all' || doc.departmentId === selectedDept;

    const matchesExp = selectedExp === 'all' || 
                       (selectedExp === '10' && doc.experienceYears >= 10) ||
                       (selectedExp === '15' && doc.experienceYears >= 15) ||
                       (selectedExp === '20' && doc.experienceYears >= 20);

    const matchesRating = minRating === 'all' || doc.rating >= parseFloat(minRating);

    return matchesSearch && matchesDept && matchesExp && matchesRating;
  });

  // Pagination Logic
  const totalPages = Math.ceil(filteredDoctors.length / doctorsPerPage);
  const indexOfLastDoctor = currentPage * doctorsPerPage;
  const indexOfFirstDoctor = indexOfLastDoctor - doctorsPerPage;
  const currentDoctors = filteredDoctors.slice(indexOfFirstDoctor, indexOfLastDoctor);

  return (
    <div>
      <PageBanner
        badge="MEDICAL DIRECTORY"
        title="Find & Book International"
        highlight="Expert Doctors"
        subtitle="Consult with certified chiefs of surgery, oncologists, and pediatric specialists."
        breadcrumbItems={[{ label: 'Doctors' }]}
        image="https://images.unsplash.com/photo-1594824813566-88855ce7896c?auto=format&fit=crop&w=800&q=80"
      />

      <section className="py-16 md:py-24 gradient-bg-mesh min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search & Filter Bar */}
          <div className="glass-panel p-6 rounded-3xl border border-white/80 shadow-glass mb-12 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Search input */}
              <div className="relative md:col-span-1">
                <FaSearch className="absolute left-4 top-3.5 text-slate-400 text-sm" />
                <input
                  type="text"
                  placeholder="Search doctor by name or specialty..."
                  value={searchTerm}
                  onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                  className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-primary-500 text-sm font-medium"
                />
              </div>

              {/* Department Filter */}
              <div>
                <select
                  value={selectedDept}
                  onChange={(e) => { setSelectedDept(e.target.value); setCurrentPage(1); }}
                  className="w-full px-4 py-2.5 rounded-2xl bg-white border border-slate-200 text-slate-800 focus:outline-none focus:border-primary-500 text-sm font-medium"
                >
                  <option value="all">All Departments</option>
                  {departments.map((dept) => (
                    <option key={dept.id} value={dept.id}>{dept.name}</option>
                  ))}
                </select>
              </div>

              {/* Experience Filter */}
              <div>
                <select
                  value={selectedExp}
                  onChange={(e) => { setSelectedExp(e.target.value); setCurrentPage(1); }}
                  className="w-full px-4 py-2.5 rounded-2xl bg-white border border-slate-200 text-slate-800 focus:outline-none focus:border-primary-500 text-sm font-medium"
                >
                  <option value="all">Any Experience Level</option>
                  <option value="10">10+ Years Experience</option>
                  <option value="15">15+ Years Experience</option>
                  <option value="20">20+ Years Experience</option>
                </select>
              </div>

              {/* Rating Filter */}
              <div>
                <select
                  value={minRating}
                  onChange={(e) => { setMinRating(e.target.value); setCurrentPage(1); }}
                  className="w-full px-4 py-2.5 rounded-2xl bg-white border border-slate-200 text-slate-800 focus:outline-none focus:border-primary-500 text-sm font-medium"
                >
                  <option value="all">Any Rating</option>
                  <option value="4.9">★ 4.9+ Top Rated</option>
                  <option value="4.8">★ 4.8+ Excellent</option>
                </select>
              </div>
            </div>

            {/* Filter Count summary */}
            <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
              <span>Showing <strong className="text-slate-800">{filteredDoctors.length}</strong> matching specialists</span>
              {(searchTerm || selectedDept !== 'all' || selectedExp !== 'all' || minRating !== 'all') && (
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedDept('all');
                    setSelectedExp('all');
                    setMinRating('all');
                    setCurrentPage(1);
                  }}
                  className="text-primary-600 font-semibold hover:underline"
                >
                  Reset Filters
                </button>
              )}
            </div>
          </div>

          {/* Doctors Grid */}
          {currentDoctors.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl p-8 border border-slate-100">
              <FaUserMd className="text-5xl text-slate-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold font-sora text-slate-800">No Doctors Found</h3>
              <p className="text-sm text-slate-500 mt-1">Try broadening your search query or department filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {currentDoctors.map((doc) => (
                <DoctorCard key={doc.id} doctor={doc} />
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-12">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                className={`px-4 py-2 rounded-xl text-xs font-sora font-semibold transition-colors ${
                  currentPage === 1
                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                    : 'bg-white text-slate-700 hover:bg-primary-500 hover:text-white border border-slate-200'
                }`}
              >
                Previous
              </button>

              {[...Array(totalPages)].map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentPage(idx + 1)}
                  className={`w-9 h-9 rounded-xl text-xs font-sora font-semibold transition-colors ${
                    currentPage === idx + 1
                      ? 'bg-primary-600 text-white shadow-md shadow-primary-600/30'
                      : 'bg-white text-slate-700 hover:bg-primary-50 border border-slate-200'
                  }`}
                >
                  {idx + 1}
                </button>
              ))}

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                className={`px-4 py-2 rounded-xl text-xs font-sora font-semibold transition-colors ${
                  currentPage === totalPages
                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                    : 'bg-white text-slate-700 hover:bg-primary-500 hover:text-white border border-slate-200'
                }`}
              >
                Next
              </button>
            </div>
          )}
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
