// Isolated temporary data for Task 1 (will be replaced by API calls later)

export const TEMP_DOCTORS = [
  { id: 'doc-1', name: 'Dr. Ananya Sharma', specialty: 'General Physician', consultationFee: 500 },
  { id: 'doc-2', name: 'Dr. Rohan Mehta', specialty: 'Cardiologist', consultationFee: 850 },
  { id: 'doc-3', name: 'Dr. Priya Nair', specialty: 'Dermatologist', consultationFee: 650 },
  { id: 'doc-4', name: 'Dr. Vikram Patel', specialty: 'Orthopedic', consultationFee: 700 },
];

export const ALLOWED_TIME_SLOTS = [
  '09:00',
  '09:30',
  '10:00',
  '10:30',
  '11:00',
  '11:30',
  '12:00',
  '12:30',
];

export const TEMP_APPOINTMENTS = [
  {
    appointmentNo: 'MS-1001',
    doctorName: 'Dr. Ananya Sharma',
    date: '2026-12-10',
    timeSlot: '09:30',
    visitType: 'in-person',
    status: 'booked',
    fee: 500,
  },
  {
    appointmentNo: 'MS-1002',
    doctorName: 'Dr. Rohan Mehta',
    date: '2026-12-11',
    timeSlot: '10:30',
    visitType: 'video',
    status: 'checked-in',
    fee: 680,
  },
  {
    appointmentNo: 'MS-1003',
    doctorName: 'Dr. Priya Nair',
    date: '2026-12-12',
    timeSlot: '11:00',
    visitType: 'video',
    status: 'in-consultation',
    fee: 520,
  },
  {
    appointmentNo: 'MS-1004',
    doctorName: 'Dr. Vikram Patel',
    date: '2026-12-08',
    timeSlot: '12:00',
    visitType: 'in-person',
    status: 'completed',
    fee: 700,
  },
  {
    appointmentNo: 'MS-1005',
    doctorName: 'Dr. Ananya Sharma',
    date: '2026-12-07',
    timeSlot: '09:00',
    visitType: 'video',
    status: 'cancelled',
    fee: 400,
  },
];

