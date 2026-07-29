export const treatments = [
  {
    id: "robotic-bypass",
    title: "Robotic Coronary Artery Bypass (EndoACAB)",
    category: "Cardiovascular",
    departmentId: "cardiology",
    departmentName: "Cardiology Center",
    shortDesc: "Keyhole robotic bypass surgery performed on a beating heart without opening the chest bone.",
    longDesc: "Endoscopic Attracted Coronary Artery Bypass (EndoACAB) uses the Da Vinci robotic system to perform bypass grafting through 3 small 1cm incisions between the ribs. Patients avoid heart-lung machine bypass and sternotomy fractures.",
    technology: "Da Vinci Xi Surgical System with High-Def 3D Endoscopy",
    recoveryTime: "3 to 5 Days Hospital Stay (vs 2 months standard)",
    successRate: "99.4%",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80",
    faqs: [
      { q: "Is the heart stopped during robotic bypass?", a: "No, in most robotic procedures the surgery is performed off-pump on a beating heart with specialized stabilizers." },
      { q: "How soon can I return to normal activity?", a: "Most patients resume light daily tasks within 10 to 14 days post-discharge." }
    ]
  },
  {
    id: "car-t-cell",
    title: "CAR-T Cell Gene Immunotherapy",
    category: "Oncology",
    departmentId: "oncology",
    departmentName: "Cancer Institute",
    shortDesc: "Re-engineering the patient's own T-cells with artificial receptors to eliminate refractory blood cancers.",
    longDesc: "Chimeric Antigen Receptor (CAR) T-cell therapy collects a patient's immune cells, reprograming them in our bio-laboratory with specific synthetic receptors that recognize and destroy malignant cells across lymphoma, leukemia, and myeloma.",
    technology: "Genomic CRISPR-Cas9 Cell Engineering & Cleanroom Bioreactors",
    recoveryTime: "Outpatient monitoring over 3 to 4 weeks",
    successRate: "88% Remission Rate",
    image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=80",
    faqs: [
      { q: "Who is eligible for CAR-T therapy?", a: "Patients with relapsed or refractory B-cell lymphoma, acute lymphoblastic leukemia, or multiple myeloma after standard therapies." },
      { q: "What are the common side effects?", a: "Temporary cytokine release syndrome (CRS) managed closely in our specialized cellular therapy ICU." }
    ]
  },
  {
    id: "mako-robotic-knee",
    title: "Mako 3D Robotic Knee & Hip Replacement",
    category: "Orthopedics",
    departmentId: "orthopedics",
    departmentName: "Orthopedics Center",
    shortDesc: "CT-guided robotic surgical arm joint replacement ensuring natural joint mechanics and sub-millimeter precision.",
    longDesc: "Prior to surgery, a 3D virtual model of your joint anatomy is created via CT scan. The Mako robotic arm guides the surgeon within pre-defined virtual boundaries, preventing damage to soft tissue and preserving bone.",
    technology: "Stryker Mako Robotic Arm & AccuStop Haptic Technology",
    recoveryTime: "Walk same day; 2-3 weeks to full active movement",
    successRate: "99.6%",
    image: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80",
    faqs: [
      { q: "How long does a robotic knee implant last?", a: "Due to precision alignment, modern titanium and ceramic implants are designed to last 25 to 30+ years." }
    ]
  },
  {
    id: "cyberknife-radiosurgery",
    title: "CyberKnife Robotic Radiosurgery",
    category: "Neurosurgery & Radiation",
    departmentId: "neurology",
    departmentName: "Brain Institute",
    shortDesc: "Non-invasive robotic radiation targeting brain and spine tumors with zero surgical incisions.",
    longDesc: "The CyberKnife system uses real-time AI tracking to follow tumor motion during respiration or involuntary movement, delivering lethal doses of radiation directly to tumors without damaging adjacent neural pathways.",
    technology: "CyberKnife Synchrony Motion Tracking & Sub-millimeter Collimator",
    recoveryTime: "Same day return home; 0 downtime",
    successRate: "96.5%",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80",
    faqs: [
      { q: "Does CyberKnife require general anesthesia?", a: "No, CyberKnife is completely painless and requires no incisions or anesthesia." }
    ]
  },
  {
    id: "in-utero-fetal-repair",
    title: "In-Utero Endoscopic Fetal Repair",
    category: "Pediatrics & Fetal",
    departmentId: "pediatrics",
    departmentName: "Pediatrics Center",
    shortDesc: "Intrauterine microscopic repair of spina bifida and congenital defects before birth.",
    longDesc: "Our world-renowned fetal care surgeons perform delicate interventions on fetuses while still inside the womb, preventing lifelong paralysis and improving neurological outcomes post-birth.",
    technology: "Fetoscopic HD Fiber-Optic Imaging & Micro-instruments",
    recoveryTime: "Maternal stay 4-6 days with specialized fetal monitoring",
    successRate: "98.2%",
    image: "https://images.unsplash.com/photo-1502740479091-635887520276?auto=format&fit=crop&w=800&q=80",
    faqs: [
      { q: "At what gestational age can fetal surgery occur?", a: "Typically between 19 and 26 weeks of pregnancy after comprehensive genetic and anatomic evaluations." }
    ]
  }
];
