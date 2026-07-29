export const doctors = [
  {
    id: "doc-1",
    name: "Dr. Evelyn Vance",
    title: "Chief of Cardiology & Robotic Cardiac Surgery",
    departmentId: "cardiology",
    departmentName: "Cardiology Center",
    experienceYears: 18,
    rating: 4.9,
    reviewsCount: 340,
    fee: "$250",
    image: "https://images.unsplash.com/photo-1594824813566-88855ce7896c?auto=format&fit=crop&w=800&q=80",
    education: [
      "MD - Harvard Medical School",
      "Residency in Cardiothoracic Surgery - Johns Hopkins Hospital",
      "Fellowship in Robotic Cardiac Care - Cleveland Clinic"
    ],
    specialization: [
      "Robotic Coronary Artery Bypass",
      "Transcatheter Aortic Valve Replacement (TAVR)",
      "Complex Arrhythmia Ablation",
      "Preventive Cardiology"
    ],
    bio: "Dr. Evelyn Vance is an internationally acclaimed cardiologist known for pioneering minimally invasive robotic valve repairs. She has led over 3,000 surgical procedures with a 99.8% success rate.",
    achievements: [
      "Pioneer Award in Robotic Heart Repair 2023",
      "Published 45+ Peer-reviewed Cardiology Papers",
      "President of International Society of Minimal Invasive Cardiac Surgery"
    ],
    availableDays: ["Mon", "Wed", "Fri"],
    timeSlots: ["09:00 AM", "11:30 AM", "02:00 PM", "04:30 PM"],
    location: "Pavilion A, Floor 4",
    status: "Available Today"
  },
  {
    id: "doc-2",
    name: "Dr. Marcus Sterling",
    title: "Head of Neuro-Oncology & Spine Surgery",
    departmentId: "neurology",
    departmentName: "Neurology & Brain Institute",
    experienceYears: 22,
    rating: 4.95,
    reviewsCount: 420,
    fee: "$300",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=800&q=80",
    education: [
      "MD - Stanford University School of Medicine",
      "Neurosurgical Residency - Massachusetts General Hospital",
      "Sub-specialty Fellowship in Skull-Base Tumors - Mayo Clinic"
    ],
    specialization: [
      "Awake Brain Surgery & Mapping",
      "Minimal Access Spinal Reconstruction",
      "Endoscopic Pituitary Tumor Resection",
      "Parkinson’s Deep Brain Stimulation"
    ],
    bio: "Dr. Marcus Sterling specializes in complex brain tumor surgery and non-invasive radiosurgery. His precision techniques have helped thousands of patients regain neurological vitality.",
    achievements: [
      "Top Surgeon Recognition by Global Neuro Asscn",
      "Innovator in Awake Brain Mapping Technology",
      "Author of 'Modern Precision Neurosurgery'"
    ],
    availableDays: ["Tue", "Thu", "Sat"],
    timeSlots: ["10:00 AM", "01:00 PM", "03:30 PM", "05:00 PM"],
    location: "Neurology Wing B, Floor 6",
    status: "Available Today"
  },
  {
    id: "doc-3",
    name: "Dr. Aria Montgomery",
    title: "Director of Precision Oncology & Cell Therapy",
    departmentId: "oncology",
    departmentName: "Comprehensive Cancer Center",
    experienceYears: 15,
    rating: 4.88,
    reviewsCount: 290,
    fee: "$280",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80",
    education: [
      "MD, PhD in Molecular Oncology - Oxford University",
      "Oncology Residency - Memorial Sloan Kettering Cancer Center",
      "Immunotherapy Postdoc - Dana-Farber Cancer Institute"
    ],
    specialization: [
      "CAR-T Cell Therapy",
      "Targeted Gene Oncology",
      "CyberKnife Robotic Radiosurgery",
      "Breast & Gynecologic Cancers"
    ],
    bio: "Dr. Aria Montgomery combines cutting-edge genetic profiling with personalized immunotherapy to formulate targeted cancer treatments with minimal side effects.",
    achievements: [
      "Breakthrough Research Grantee in Immunotherapy",
      "Chairperson of Precision Oncology Global Summit",
      "Excellence in Compassionate Cancer Care Award"
    ],
    availableDays: ["Mon", "Tue", "Thu"],
    timeSlots: ["08:30 AM", "11:00 AM", "02:30 PM", "04:00 PM"],
    location: "Oncology Pavilion C, Floor 3",
    status: "Available Tomorrow"
  },
  {
    id: "doc-4",
    name: "Dr. Jonathan Reyes",
    title: "Chief of Robotic Orthopedics & Joint Replacement",
    departmentId: "orthopedics",
    departmentName: "Orthopedics & Joint Center",
    experienceYears: 16,
    rating: 4.92,
    reviewsCount: 310,
    fee: "$220",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=800&q=80",
    education: [
      "MD - Columbia University College of Physicians",
      "Orthopedic Surgery Residency - Hospital for Special Surgery NY",
      "Sports Medicine Fellowship - Steadman Clinic"
    ],
    specialization: [
      "Mako Robotic Total Hip & Knee Replacement",
      "Arthroscopic Shoulder Reconstruction",
      "Biological Joint Preservation & Stem Cells",
      "Complex Revision Arthroplasty"
    ],
    bio: "Dr. Jonathan Reyes is a pioneer in 3D-guided robotic knee and hip replacements. His protocols dramatically reduce hospital stays and return athletes to peak performance.",
    achievements: [
      "Performer of 2,500+ Robotic Joint Replacements",
      "Consulting Orthopedic Surgeon for Olympic Teams",
      "Developer of Rapid-Recovery Rehabilitation Protocol"
    ],
    availableDays: ["Wed", "Fri", "Sat"],
    timeSlots: ["09:30 AM", "12:00 PM", "03:00 PM"],
    location: "Orthopedic Pavilion D, Floor 2",
    status: "Available Today"
  },
  {
    id: "doc-5",
    name: "Dr. Maya Lin-Chen",
    title: "Senior Pediatric Surgeon & Fetal Medicine Expert",
    departmentId: "pediatrics",
    departmentName: "Pediatrics & Fetal Care Institute",
    experienceYears: 14,
    rating: 4.96,
    reviewsCount: 380,
    fee: "$200",
    image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=800&q=80",
    education: [
      "MD - Yale School of Medicine",
      "Pediatric Residency - Children's Hospital of Philadelphia",
      "Fetal Surgery Fellowship - Great Ormond Street Hospital London"
    ],
    specialization: [
      "Minimally Invasive Newborn Surgery",
      "Fetal Anomaly Intervention",
      "Congenital Heart Defect Repair",
      "Pediatric Urology"
    ],
    bio: "Dr. Maya Lin-Chen is dedicated to protecting and restoring the health of neonates, infants, and adolescents using gentle, microscopic surgical techniques.",
    achievements: [
      "Pediatric Innovator of the Year 2024",
      "Co-founder of Global Children’s Health Foundation",
      "Featured in World Pediatrics Journal"
    ],
    availableDays: ["Mon", "Wed", "Thu"],
    timeSlots: ["10:30 AM", "01:30 PM", "04:00 PM"],
    location: "Children’s Care Pavilion, Floor 1",
    status: "Available Today"
  },
  {
    id: "doc-6",
    name: "Dr. Robert Thornton",
    title: "Director of Robotic Surgery & Urology",
    departmentId: "robotics",
    departmentName: "Robotic Surgery Institute",
    experienceYears: 20,
    rating: 4.91,
    reviewsCount: 275,
    fee: "$270",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=800&q=80",
    education: [
      "MD - University of Chicago Pritzker School of Medicine",
      "Urology Residency - Northwestern Memorial",
      "Robotic Surgery Fellowship - IRCAD Strasbourg France"
    ],
    specialization: [
      "Da Vinci Robotic Prostatectomy",
      "Robotic Partial Nephrectomy",
      "Reconstructive Urological Surgery",
      "Single-Port Laparoscopy"
    ],
    bio: "Dr. Robert Thornton has trained surgeons globally on the Da Vinci Robotic System. He focuses on organ-sparing, highly precise surgical interventions.",
    achievements: [
      "Master Surgeon in Robotic Urology Certification",
      "Over 3,200 Robotic Surgeries Performed",
      "Distinguished Faculty Award"
    ],
    availableDays: ["Tue", "Fri", "Sat"],
    timeSlots: ["09:00 AM", "11:30 AM", "02:00 PM"],
    location: "Robotic Surgery Wing, Floor 5",
    status: "Available Tomorrow"
  }
];
