const bcrypt = require('bcrypt');

/**
 * Isolated in-memory adapter for Task 3 (to be replaced by Mongoose models in Task 4).
 * Uses valid 24-hex-char ObjectId strings so mongoose.isValidObjectId() works identically.
 */
const users = [
  {
    _id: '65a000000000000000000001',
    name: 'Dr. Ananya Sharma',
    email: 'ananya@medislot.com',
    passwordHash: bcrypt.hashSync('Doctor@123', 10),
    role: 'doctor',
  },
  {
    _id: '65a000000000000000000002',
    name: 'Dr. Rohan Mehta',
    email: 'rohan@medislot.com',
    passwordHash: bcrypt.hashSync('Doctor@123', 10),
    role: 'doctor',
  },
];

const doctors = [
  {
    _id: '65b000000000000000000001',
    userId: '65a000000000000000000001',
    name: 'Dr. Ananya Sharma',
    specialty: 'General Physician',
    consultationFee: 500,
    isAvailable: true,
  },
  {
    _id: '65b000000000000000000002',
    userId: '65a000000000000000000002',
    name: 'Dr. Rohan Mehta',
    specialty: 'Cardiologist',
    consultationFee: 850,
    isAvailable: true,
  },
  {
    _id: '65b000000000000000000003',
    userId: '65a000000000000000000003',
    name: 'Dr. Priya Nair',
    specialty: 'Dermatologist',
    consultationFee: 650,
    isAvailable: true,
  },
];

const appointments = [];

function generateObjectId() {
  const timestamp = Math.floor(Date.now() / 1000).toString(16).padStart(8, '0');
  const random = Math.floor(Math.random() * 0xffffffffffff)
    .toString(16)
    .padStart(16, '0');
  return (timestamp + random).slice(0, 24);
}

module.exports = {
  users,
  doctors,
  appointments,
  generateObjectId,
};

