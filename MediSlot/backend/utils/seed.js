const dotenv = require('dotenv');
const bcrypt = require('bcrypt');
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Doctor = require('../models/Doctor');

dotenv.config();

const SEED_DOCTORS = [
  {
    name: 'Dr. Ananya Sharma',
    specialization: 'General Physician',
    consultationFee: 500,
    isAvailable: true,
  },
  {
    name: 'Dr. Rohan Mehta',
    specialization: 'Cardiologist',
    consultationFee: 850,
    isAvailable: true,
  },
  {
    name: 'Dr. Priya Nair',
    specialization: 'Dermatologist',
    consultationFee: 650,
    isAvailable: true,
  },
  {
    name: 'Dr. Vikram Patel',
    specialization: 'Orthopedic',
    consultationFee: 700,
    isAvailable: false,
  },
];

async function seedDatabase() {
  await connectDB();

  for (const docData of SEED_DOCTORS) {
    await Doctor.findOneAndUpdate(
      { name: docData.name, specialization: docData.specialization },
      { $setOnInsert: docData },
      { upsert: true, new: true }
    );
  }

  const existingDoctorUser = await User.findOne({ email: 'ananya@medislot.com' });
  if (!existingDoctorUser) {
    const hashedPassword = await bcrypt.hash('Doctor@123', 10);
    await User.create({
      name: 'Dr. Ananya Sharma',
      email: 'ananya@medislot.com',
      password: hashedPassword,
      phone: '9876543210',
      role: 'doctor',
    });
  }

  console.log('Database seeded successfully');
  await mongoose.disconnect();
}

seedDatabase().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});

