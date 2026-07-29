import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import PageBanner from '../../components/common/PageBanner';
import GlassCard from '../../components/ui/GlassCard';
import Button from '../../components/ui/Button';
import { doctors } from '../../data/doctors';
import { departments } from '../../data/departments';
import { packages } from '../../data/packages';
import { 
  FaCalendarAlt, 
  FaClock, 
  FaUserMd, 
  FaHospital, 
  FaUser, 
  FaEnvelope, 
  FaPhoneAlt, 
  FaCheckCircle, 
  FaPrint, 
  FaVideo,
  FaBuilding
} from 'react-icons/fa';

export default function Appointment() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialDept = searchParams.get('department') || '';
  const initialDoc = searchParams.get('doctor') || '';
  const initialPackage = searchParams.get('package') || '';

  const [step, setStep] = useState(1);

  // Form State
  const [selectedDept, setSelectedDept] = useState(initialDept);
  const [selectedDoc, setSelectedDoc] = useState(initialDoc);
  const [selectedPackage, setSelectedPackage] = useState(initialPackage);
  const [consultType, setConsultType] = useState('in-person'); // in-person vs telehealth
  const [selectedDate, setSelectedDate] = useState('2026-08-05');
  const [selectedSlot, setSelectedSlot] = useState('10:00 AM');

  const [patientInfo, setPatientInfo] = useState({
    fullName: '',
    email: '',
    phone: '',
    age: '',
    gender: 'Male',
    notes: ''
  });

  const [appointmentId, setAppointmentId] = useState('');

  // Doctor list filtered by department if selected
  const availableDoctors = selectedDept
    ? doctors.filter((d) => d.departmentId === selectedDept)
    : doctors;

  const currentDoctorObj = doctors.find((d) => d.id === selectedDoc);
  const currentDeptObj = departments.find((d) => d.id === selectedDept);

  const handleFinalBooking = (e) => {
    e.preventDefault();
    const newId = 'MN-' + Math.floor(100000 + Math.random() * 900000);
    setAppointmentId(newId);
    setStep(4); // Confirmation UI
  };

  return (
    <div>
      <PageBanner
        badge="PRIORITY BOOKING"
        title="Schedule Your Medical"
        highlight="Appointment"
        subtitle="Select your preferred medical specialist, diagnostic package, or telehealth video consultation."
        breadcrumbItems={[{ label: 'Book Appointment' }]}
        image="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80"
      />

      <section className="py-16 md:py-24 gradient-bg-mesh min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Multi-step progress bar (if not finished) */}
          {step < 4 && (
            <div className="mb-10 flex items-center justify-between relative">
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-200 -z-10"></div>
              {[
                { number: 1, label: 'Department & Doctor' },
                { number: 2, label: 'Date & Time' },
                { number: 3, label: 'Patient Details' }
              ].map((s) => (
                <div key={s.number} className="flex flex-col items-center bg-transparent">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-sora font-bold text-sm transition-all ${
                      step >= s.number
                        ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/30'
                        : 'bg-white text-slate-400 border border-slate-200'
                    }`}
                  >
                    {s.number}
                  </div>
                  <span className="text-[11px] font-sora font-semibold text-slate-600 mt-2 hidden sm:block">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Form Container */}
          <GlassCard className="p-8 md:p-12 border border-white/80 shadow-2xl">
            {/* STEP 1: Department & Specialist Selection */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-sora font-semibold uppercase text-primary-600 tracking-wider">Step 1 of 3</span>
                  <h2 className="text-2xl font-extrabold font-sora text-slate-900 mt-1">Select Specialty & Doctor</h2>
                  <p className="text-xs text-slate-500">Choose consultation format and department.</p>
                </div>

                {/* Consultation Type Selector */}
                <div>
                  <label className="block text-xs font-sora font-semibold uppercase text-slate-500 mb-2">Consultation Mode</label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => setConsultType('in-person')}
                      className={`p-4 rounded-2xl border flex items-center gap-3 transition-all text-left ${
                        consultType === 'in-person'
                          ? 'bg-primary-50 border-primary-500 ring-2 ring-primary-500/20 text-slate-900'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <FaBuilding className="text-primary-600 text-xl flex-shrink-0" />
                      <div>
                        <p className="text-xs font-bold font-sora">In-Person Consultation</p>
                        <p className="text-[10px] text-slate-400">At MedNova VIP Pavilion</p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setConsultType('telehealth')}
                      className={`p-4 rounded-2xl border flex items-center gap-3 transition-all text-left ${
                        consultType === 'telehealth'
                          ? 'bg-secondary-50 border-secondary-500 ring-2 ring-secondary-500/20 text-slate-900'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <FaVideo className="text-secondary-600 text-xl flex-shrink-0" />
                      <div>
                        <p className="text-xs font-bold font-sora">HD Telehealth Video</p>
                        <p className="text-[10px] text-slate-400">Online Encrypted Room</p>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Select Department */}
                <div>
                  <label className="block text-xs font-sora font-semibold uppercase text-slate-500 mb-2">Target Department</label>
                  <select
                    value={selectedDept}
                    onChange={(e) => {
                      setSelectedDept(e.target.value);
                      setSelectedDoc('');
                    }}
                    className="w-full px-4 py-3 rounded-2xl bg-white border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-primary-500 font-medium"
                  >
                    <option value="">Choose Department...</option>
                    {departments.map((dept) => (
                      <option key={dept.id} value={dept.id}>{dept.name}</option>
                    ))}
                  </select>
                </div>

                {/* Select Doctor */}
                <div>
                  <label className="block text-xs font-sora font-semibold uppercase text-slate-500 mb-2">Preferred Doctor (Optional)</label>
                  <select
                    value={selectedDoc}
                    onChange={(e) => setSelectedDoc(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl bg-white border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-primary-500 font-medium"
                  >
                    <option value="">Any Available Lead Specialist</option>
                    {availableDoctors.map((doc) => (
                      <option key={doc.id} value={doc.id}>{doc.name} — {doc.title} ({doc.fee})</option>
                    ))}
                  </select>
                </div>

                {/* Selected Package Banner if any */}
                {selectedPackage && (
                  <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 text-xs text-amber-800 flex items-center justify-between">
                    <span>Package Selected: <strong>{selectedPackage}</strong></span>
                    <button onClick={() => setSelectedPackage('')} className="text-amber-600 font-bold hover:underline">Change</button>
                  </div>
                )}

                <div className="pt-4 flex justify-end">
                  <Button variant="primary" icon={FaCalendarAlt} onClick={() => setStep(2)}>
                    Continue to Date & Time
                  </Button>
                </div>
              </div>
            )}

            {/* STEP 2: Date & Time Slot Selection */}
            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-sora font-semibold uppercase text-primary-600 tracking-wider">Step 2 of 3</span>
                  <h2 className="text-2xl font-extrabold font-sora text-slate-900 mt-1">Select Date & Time Slot</h2>
                  <p className="text-xs text-slate-500">Pick your preferred day and available appointment slot.</p>
                </div>

                <div>
                  <label className="block text-xs font-sora font-semibold uppercase text-slate-500 mb-2">Select Date</label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl bg-white border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-primary-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-sora font-semibold uppercase text-slate-500 mb-2">Available Time Slots</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {['09:00 AM', '10:30 AM', '01:00 PM', '02:30 PM', '04:00 PM', '05:30 PM'].map((slot) => (
                      <button
                        type="button"
                        key={slot}
                        onClick={() => setSelectedSlot(slot)}
                        className={`py-3 px-4 rounded-2xl text-xs font-sora font-semibold border transition-all text-center ${
                          selectedSlot === slot
                            ? 'bg-primary-600 text-white border-primary-600 shadow-md'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <Button variant="ghost" onClick={() => setStep(1)}>
                    Back
                  </Button>
                  <Button variant="primary" onClick={() => setStep(3)}>
                    Continue to Patient Info
                  </Button>
                </div>
              </div>
            )}

            {/* STEP 3: Patient Information & Review */}
            {step === 3 && (
              <form onSubmit={handleFinalBooking} className="space-y-6">
                <div>
                  <span className="text-xs font-sora font-semibold uppercase text-primary-600 tracking-wider">Step 3 of 3</span>
                  <h2 className="text-2xl font-extrabold font-sora text-slate-900 mt-1">Patient Details & Review</h2>
                  <p className="text-xs text-slate-500">Provide your contact info to issue the appointment pass.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Full Patient Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Smith"
                      value={patientInfo.fullName}
                      onChange={(e) => setPatientInfo({ ...patientInfo, fullName: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-white border border-slate-200 text-slate-800 text-xs focus:outline-none focus:border-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="jane@example.com"
                      value={patientInfo.email}
                      onChange={(e) => setPatientInfo({ ...patientInfo, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-white border border-slate-200 text-slate-800 text-xs focus:outline-none focus:border-primary-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+1 (555) 000-0000"
                      value={patientInfo.phone}
                      onChange={(e) => setPatientInfo({ ...patientInfo, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-white border border-slate-200 text-slate-800 text-xs focus:outline-none focus:border-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Age</label>
                    <input
                      type="number"
                      placeholder="35"
                      value={patientInfo.age}
                      onChange={(e) => setPatientInfo({ ...patientInfo, age: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-white border border-slate-200 text-slate-800 text-xs focus:outline-none focus:border-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Gender</label>
                    <select
                      value={patientInfo.gender}
                      onChange={(e) => setPatientInfo({ ...patientInfo, gender: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-white border border-slate-200 text-slate-800 text-xs focus:outline-none focus:border-primary-500"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Reason for Visit / Symptoms</label>
                  <textarea
                    rows="3"
                    placeholder="Briefly state symptoms or consultation objectives..."
                    value={patientInfo.notes}
                    onChange={(e) => setPatientInfo({ ...patientInfo, notes: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-white border border-slate-200 text-slate-800 text-xs focus:outline-none focus:border-primary-500"
                  ></textarea>
                </div>

                {/* Summary Card */}
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs space-y-1.5 text-slate-700">
                  <h4 className="font-bold text-slate-900 font-sora">Appointment Summary</h4>
                  <p><strong>Mode:</strong> {consultType === 'in-person' ? 'In-Person (MedNova Pavilion)' : 'HD Telehealth Video'}</p>
                  <p><strong>Department:</strong> {currentDeptObj ? currentDeptObj.name : 'General Practice'}</p>
                  <p><strong>Specialist:</strong> {currentDoctorObj ? currentDoctorObj.name : 'Assigned Lead Doctor'}</p>
                  <p><strong>Date & Time:</strong> {selectedDate} at {selectedSlot}</p>
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <Button variant="ghost" onClick={() => setStep(2)}>
                    Back
                  </Button>
                  <Button type="submit" variant="primary" size="lg" icon={FaCheckCircle}>
                    Confirm & Complete Booking
                  </Button>
                </div>
              </form>
            )}

            {/* STEP 4: Confirmation UI */}
            {step === 4 && (
              <div className="text-center py-8 space-y-6">
                <FaCheckCircle className="text-6xl text-emerald-500 mx-auto animate-bounce" />
                
                <div>
                  <span className="text-xs font-sora font-semibold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-4 py-1.5 rounded-full border border-emerald-200">
                    Booking Confirmed
                  </span>
                  <h2 className="text-3xl font-extrabold font-sora text-slate-900 mt-3">Appointment Pass Issued!</h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Your appointment confirmation pass has been dispatched to <strong>{patientInfo.email}</strong>.
                  </p>
                </div>

                {/* Ticket Card */}
                <div className="p-6 bg-slate-900 text-white rounded-3xl max-w-md mx-auto text-left space-y-3 shadow-xl relative overflow-hidden border border-slate-800">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <span className="text-xs font-sora font-bold text-cyan-300">MedNova Appointment Pass</span>
                    <span className="text-xs font-mono font-bold text-amber-400">{appointmentId}</span>
                  </div>

                  <div className="space-y-1 text-xs text-slate-300">
                    <p><strong className="text-white">Patient:</strong> {patientInfo.fullName}</p>
                    <p><strong className="text-white">Doctor:</strong> {currentDoctorObj ? currentDoctorObj.name : 'Assigned Specialist'}</p>
                    <p><strong className="text-white">Date & Time:</strong> {selectedDate} @ {selectedSlot}</p>
                    <p><strong className="text-white">Type:</strong> {consultType.toUpperCase()}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                  <Button variant="outline" icon={FaPrint} onClick={() => window.print()}>
                    Print Pass
                  </Button>
                  <Button variant="primary" onClick={() => navigate('/')}>
                    Return to Homepage
                  </Button>
                </div>
              </div>
            )}
          </GlassCard>
        </div>
      </section>
    </div>
  );
}
