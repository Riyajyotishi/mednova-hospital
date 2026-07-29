import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearch, FaTimes, FaUserMd, FaHospital, FaStethoscope, FaBlog } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { doctors } from '../../data/doctors';
import { departments } from '../../data/departments';
import { treatments } from '../../data/treatments';
import { blogs } from '../../data/blogs';

export default function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const filteredDoctors = doctors.filter(d => 
    d.name.toLowerCase().includes(query.toLowerCase()) || 
    d.departmentName.toLowerCase().includes(query.toLowerCase()) ||
    d.specialization.some(s => s.toLowerCase().includes(query.toLowerCase()))
  );

  const filteredDepartments = departments.filter(d => 
    d.name.toLowerCase().includes(query.toLowerCase()) || 
    d.shortDesc.toLowerCase().includes(query.toLowerCase())
  );

  const filteredTreatments = treatments.filter(t => 
    t.title.toLowerCase().includes(query.toLowerCase()) || 
    t.category.toLowerCase().includes(query.toLowerCase())
  );

  const filteredBlogs = blogs.filter(b => 
    b.title.toLowerCase().includes(query.toLowerCase()) || 
    b.category.toLowerCase().includes(query.toLowerCase())
  );

  const totalResults = query.trim() ? (filteredDoctors.length + filteredDepartments.length + filteredTreatments.length + filteredBlogs.length) : 0;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 md:pt-24 px-4 bg-slate-900/60 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100"
        >
          {/* Search Header */}
          <div className="relative flex items-center p-4 border-b border-slate-100 bg-slate-50/50">
            <FaSearch className="text-slate-400 ml-3 text-lg" />
            <input
              type="text"
              autoFocus
              placeholder="Search doctors, departments, treatments, articles..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-3 pr-10 py-3 bg-transparent text-slate-800 font-inter focus:outline-none text-base"
            />
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200/50 rounded-full transition-colors"
            >
              <FaTimes />
            </button>
          </div>

          {/* Search Results */}
          <div className="max-h-[60vh] overflow-y-auto p-6 space-y-6">
            {!query.trim() ? (
              <div className="text-center py-8 text-slate-400">
                <FaSearch className="mx-auto text-4xl mb-3 opacity-30 text-primary-500" />
                <p className="text-sm font-medium">Type a keyword like <span className="text-primary-600 font-semibold">"Cardiology"</span>, <span className="text-primary-600 font-semibold">"Dr. Vance"</span>, or <span className="text-primary-600 font-semibold">"Robotic"</span></p>
              </div>
            ) : totalResults === 0 ? (
              <div className="text-center py-8 text-slate-500">
                <p className="text-base font-semibold">No results matching "{query}"</p>
                <p className="text-xs text-slate-400 mt-1">Try searching for a different keyword or specialty.</p>
              </div>
            ) : (
              <>
                {/* Doctors match */}
                {filteredDoctors.length > 0 && (
                  <div>
                    <h4 className="flex items-center gap-2 text-xs font-sora font-semibold text-slate-400 uppercase tracking-wider mb-3">
                      <FaUserMd className="text-primary-500" /> Doctors ({filteredDoctors.length})
                    </h4>
                    <div className="space-y-2">
                      {filteredDoctors.slice(0, 3).map(doc => (
                        <Link
                          key={doc.id}
                          to={`/doctors/${doc.id}`}
                          onClick={onClose}
                          className="flex items-center gap-4 p-3 rounded-2xl hover:bg-primary-50 transition-colors border border-transparent hover:border-primary-100"
                        >
                          <img src={doc.image} alt={doc.name} className="w-10 h-10 rounded-full object-cover" />
                          <div>
                            <p className="text-sm font-semibold font-sora text-slate-900">{doc.name}</p>
                            <p className="text-xs text-slate-500">{doc.title}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {/* Departments match */}
                {filteredDepartments.length > 0 && (
                  <div>
                    <h4 className="flex items-center gap-2 text-xs font-sora font-semibold text-slate-400 uppercase tracking-wider mb-3">
                      <FaHospital className="text-secondary-500" /> Departments ({filteredDepartments.length})
                    </h4>
                    <div className="space-y-2">
                      {filteredDepartments.slice(0, 3).map(dept => (
                        <Link
                          key={dept.id}
                          to={`/departments`}
                          onClick={onClose}
                          className="block p-3 rounded-2xl hover:bg-emerald-50 transition-colors border border-transparent hover:border-emerald-100"
                        >
                          <p className="text-sm font-semibold font-sora text-slate-900">{dept.name}</p>
                          <p className="text-xs text-slate-500 line-clamp-1">{dept.shortDesc}</p>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {/* Treatments match */}
                {filteredTreatments.length > 0 && (
                  <div>
                    <h4 className="flex items-center gap-2 text-xs font-sora font-semibold text-slate-400 uppercase tracking-wider mb-3">
                      <FaStethoscope className="text-sky-500" /> Treatments ({filteredTreatments.length})
                    </h4>
                    <div className="space-y-2">
                      {filteredTreatments.slice(0, 3).map(t => (
                        <Link
                          key={t.id}
                          to={`/treatments`}
                          onClick={onClose}
                          className="block p-3 rounded-2xl hover:bg-sky-50 transition-colors border border-transparent hover:border-sky-100"
                        >
                          <p className="text-sm font-semibold font-sora text-slate-900">{t.title}</p>
                          <p className="text-xs text-slate-500 line-clamp-1">{t.shortDesc}</p>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {/* Blogs match */}
                {filteredBlogs.length > 0 && (
                  <div>
                    <h4 className="flex items-center gap-2 text-xs font-sora font-semibold text-slate-400 uppercase tracking-wider mb-3">
                      <FaBlog className="text-indigo-500" /> Articles ({filteredBlogs.length})
                    </h4>
                    <div className="space-y-2">
                      {filteredBlogs.slice(0, 3).map(b => (
                        <Link
                          key={b.id}
                          to={`/blog/${b.id}`}
                          onClick={onClose}
                          className="block p-3 rounded-2xl hover:bg-indigo-50 transition-colors border border-transparent hover:border-indigo-100"
                        >
                          <p className="text-sm font-semibold font-sora text-slate-900">{b.title}</p>
                          <p className="text-xs text-slate-500 line-clamp-1">{b.excerpt}</p>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
