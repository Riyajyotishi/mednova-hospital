import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '../../.env') });

import Admin from '../models/Admin.js';
import Department from '../models/Department.js';
import Doctor from '../models/Doctor.js';
import Patient from '../models/Patient.js';
import Blog from '../models/Blog.js';
import Appointment from '../models/Appointment.js';
import Contact from '../models/Contact.js';
import Newsletter from '../models/Newsletter.js';

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mednova_db');
    console.log('[Seed]: Connected to MongoDB');

    // Clear existing collections
    await Admin.deleteMany({});
    await Department.deleteMany({});
    await Doctor.deleteMany({});
    await Patient.deleteMany({});
    await Blog.deleteMany({});
    await Appointment.deleteMany({});
    await Contact.deleteMany({});
    await Newsletter.deleteMany({});

    console.log('[Seed]: Cleared old database records');

    // 1. Create Admin
    const admin = await Admin.create({
      name: 'System Administrator',
      email: 'admin@mednova.com',
      password: 'adminpassword123',
      role: 'admin',
      phone: '+1 (555) 019-2831',
      permissions: ['all'],
    });
    console.log(`[Seed]: Created Admin -> email: admin@mednova.com | password: adminpassword123`);

    // 2. Create Departments
    const departments = await Department.create([
      {
        name: 'Cardiology',
        description: 'Comprehensive cardiac care, heart surgeries, and vascular diagnostics.',
        icon: 'FaHeartbeat',
        image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=600',
        status: 'active',
      },
      {
        name: 'Neurology',
        description: 'Advanced neurological disorders treatment, brain surgery, and spine care.',
        icon: 'FaBrain',
        image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=600',
        status: 'active',
      },
      {
        name: 'Pediatrics',
        description: 'Specialized healthcare services for infants, children, and adolescents.',
        icon: 'FaBaby',
        image: 'https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&q=80&w=600',
        status: 'active',
      },
      {
        name: 'Orthopedics',
        description: 'Expert joint replacement, sports injury rehabilitation, and bone trauma care.',
        icon: 'FaBone',
        image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=600',
        status: 'active',
      },
    ]);
    console.log(`[Seed]: Created ${departments.length} Departments`);

    // 3. Create Doctors
    const doctors = await Doctor.create([
      {
        name: 'Dr. Sarah Jenkins',
        email: 'sarah.jenkins@mednova.com',
        password: 'doctorpassword123',
        role: 'doctor',
        phone: '+1 (555) 234-5678',
        department: departments[0]._id, // Cardiology
        specialization: 'Senior Cardiologist',
        qualification: 'MD, FACC - Harvard Medical School',
        experienceYears: 14,
        consultationFee: 150,
        availableDays: ['Monday', 'Wednesday', 'Friday'],
        bio: 'Dr. Sarah Jenkins is a renowned specialist in interventional cardiology with over 14 years of clinical experience.',
        avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
        rating: 4.9,
        isFeatured: true,
      },
      {
        name: 'Dr. Robert Chen',
        email: 'robert.chen@mednova.com',
        password: 'doctorpassword123',
        role: 'doctor',
        phone: '+1 (555) 876-5432',
        department: departments[1]._id, // Neurology
        specialization: 'Neurosurgeon & Specialist',
        qualification: 'MD, PhD - Johns Hopkins',
        experienceYears: 12,
        consultationFee: 180,
        availableDays: ['Tuesday', 'Thursday', 'Saturday'],
        bio: 'Dr. Chen leads our brain and spine surgery division with advanced minimally invasive techniques.',
        avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400',
        rating: 4.8,
        isFeatured: true,
      },
      {
        name: 'Dr. Emily Vance',
        email: 'emily.vance@mednova.com',
        password: 'doctorpassword123',
        role: 'doctor',
        phone: '+1 (555) 345-6789',
        department: departments[2]._id, // Pediatrics
        specialization: 'Pediatric Consultant',
        qualification: 'MD Pediatrics - Stanford Health',
        experienceYears: 9,
        consultationFee: 120,
        availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
        bio: 'Dedicated to compassionate child care and developmental health screening.',
        avatar: 'https://images.unsplash.com/photo-1594824813566-88855ce7890b?auto=format&fit=crop&q=80&w=400',
        rating: 4.9,
        isFeatured: true,
      },
    ]);
    console.log(`[Seed]: Created ${doctors.length} Doctors -> sample login: sarah.jenkins@mednova.com / doctorpassword123`);

    // Link Head Doctors to Departments
    departments[0].headDoctor = doctors[0]._id;
    departments[1].headDoctor = doctors[1]._id;
    departments[2].headDoctor = doctors[2]._id;
    await Promise.all([departments[0].save(), departments[1].save(), departments[2].save()]);

    // 4. Create Patients
    const patients = await Patient.create([
      {
        name: 'John Doe',
        email: 'john.doe@example.com',
        password: 'patientpassword123',
        role: 'patient',
        phone: '+1 (555) 111-2233',
        gender: 'Male',
        bloodGroup: 'O+',
        address: { street: '123 Health Ave', city: 'New York', state: 'NY', zipCode: '10001' },
        medicalHistory: ['Mild Hypertension', 'Dust Allergy'],
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=300',
      },
      {
        name: 'Jane Smith',
        email: 'jane.smith@example.com',
        password: 'patientpassword123',
        role: 'patient',
        phone: '+1 (555) 444-5566',
        gender: 'Female',
        bloodGroup: 'A+',
        address: { street: '456 Wellness Blvd', city: 'Boston', state: 'MA', zipCode: '02108' },
        medicalHistory: ['Asthma'],
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300',
      },
    ]);
    console.log(`[Seed]: Created ${patients.length} Patients -> sample login: john.doe@example.com / patientpassword123`);

    // 5. Create Sample Blogs
    await Blog.create([
      {
        title: '10 Essential Tips for Maintaining a Healthy Heart',
        content: 'Maintaining cardiovascular health requires a combination of regular aerobic physical activity, a nutrient-rich Mediterranean diet, managing stress, and periodic health checks...',
        excerpt: 'Discover easy lifestyle shifts to keep your cardiovascular system strong and resilient.',
        category: 'Cardiology',
        tags: ['Heart Health', 'Fitness', 'Wellness'],
        author: 'Dr. Sarah Jenkins',
        authorId: doctors[0]._id,
        authorModel: 'Doctor',
        image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=800',
        status: 'published',
      },
      {
        title: 'Understanding Child Nutrition & Immune System Growth',
        content: 'Early childhood development depends heavily on balanced intake of essential vitamins, iron, and micro-nutrients...',
        excerpt: 'A comprehensive guide for parents on fueling immunity in children.',
        category: 'Pediatrics',
        tags: ['Pediatrics', 'Childcare', 'Nutrition'],
        author: 'Dr. Emily Vance',
        authorId: doctors[2]._id,
        authorModel: 'Doctor',
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800',
        status: 'published',
      },
    ]);
    console.log('[Seed]: Created sample Blogs');

    // 6. Create Sample Appointment
    await Appointment.create({
      patient: patients[0]._id,
      doctor: doctors[0]._id,
      department: departments[0]._id,
      appointmentDate: new Date(Date.now() + 86400000 * 2), // 2 days from now
      timeSlot: '10:30 AM',
      reason: 'Routine cardiovascular checkup and blood pressure assessment',
      status: 'confirmed',
      paymentAmount: 150,
      paymentStatus: 'paid',
    });
    console.log('[Seed]: Created sample Appointment');

    console.log('\n=============================================');
    console.log('🎉 SEEDING COMPLETED SUCCESSFULLY!');
    console.log('---------------------------------------------');
    console.log('Admin Account:   admin@mednova.com / adminpassword123');
    console.log('Doctor Account:  sarah.jenkins@mednova.com / doctorpassword123');
    console.log('Patient Account: john.doe@example.com / patientpassword123');
    console.log('=============================================\n');

    process.exit(0);
  } catch (error) {
    console.error('[Seed Error]:', error);
    process.exit(1);
  }
};

seedData();
