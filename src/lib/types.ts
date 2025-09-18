export type AttendanceStatus = 'present' | 'absent' | 'late';

export type Student = {
  id: string;
  name: string;
  avatarUrl: string;
  attendance: {
    [date: string]: AttendanceStatus;
  };
};

export type Class = {
  id: string;
  name: string;
  time: string;
  instructor: string;
  students: Student[];
};

export type Notification = {
  id: string;
  studentName: string;
  studentId: string;
  attendanceRate: number;
  message: string;
};
