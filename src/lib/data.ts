import type { Class, Student, Notification } from './types';

const today = new Date().toISOString().split('T')[0];

const studentNames = [
  'Liam Johnson', 'Olivia Smith', 'Noah Williams', 'Emma Brown', 'Oliver Jones', 
  'Ava Garcia', 'Elijah Miller', 'Sophia Davis', 'James Rodriguez', 'Isabella Martinez',
  'William Hernandez', 'Mia Lopez', 'Benjamin Gonzalez', 'Charlotte Wilson', 'Lucas Anderson'
];

// Simple pseudo-random number generator to ensure consistent data between server and client
let seed = 1;
function pseudoRandom() {
  const x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
}

const students: Student[] = Array.from({ length: 15 }, (_, i) => {
  const present = pseudoRandom() > 0.2;
  const late = present && pseudoRandom() > 0.8;
  return {
    id: `CW-S${1001 + i}`,
    name: studentNames[i],
    avatarUrl: `https://picsum.photos/seed/student${i + 1}/40/40`,
    attendance: {
      [today]: late ? 'late' : present ? 'present' : 'absent',
    },
  };
});

export const classes: Class[] = [
  {
    id: 'CS101',
    name: 'Intro to Computer Science',
    time: '10:00 AM - 11:30 AM',
    instructor: 'Dr. Alan Turing',
    students: students.slice(0, 10),
  },
  {
    id: 'MA203',
    name: 'Linear Algebra',
    time: '01:00 PM - 02:30 PM',
    instructor: 'Dr. Ada Lovelace',
    students: students.slice(5, 15),
  },
  {
    id: 'PHY301',
    name: 'Quantum Mechanics',
    time: '11:00 AM - 12:30 PM',
    instructor: 'Dr. Marie Curie',
    students: students.slice(2, 12),
  },
];

export const notifications: Notification[] = [
  {
    id: '1',
    studentName: 'Noah Williams',
    studentId: 'CW-S1003',
    attendanceRate: 68,
    message: 'Attendance has dropped below 70%.',
  },
  {
    id: '2',
    studentName: 'James Rodriguez',
    studentId: 'CW-S1009',
    attendanceRate: 72,
    message: 'Nearing the 70% threshold.',
  },
  {
    id: '3',
    studentName: 'William Hernandez',
    studentId: 'CW-S1011',
    attendanceRate: 65,
    message: '3 consecutive absences recorded.',
  },
];

export const allStudents: Student[] = students;
