// Seed data for the Cogninode Employee Monitoring System
// This data is used to populate the initial state of the application

export const seedEmployees = [
  {
    id: 'EMP001',
    fullName: 'Sanjay Kumar',
    email: 'sanjay.kumar@cogninode.com',
    phone: '+91 98765 43210',
    role: 'Senior Manager',
    employeeId: 'EMP001',
    baseSalary: 85000,
    createdAt: '2024-01-15',
  },
  {
    id: 'EMP002',
    fullName: 'Sravan Reddy',
    email: 'sravan.reddy@cogninode.com',
    phone: '+91 98765 43211',
    role: 'Full Stack Developer',
    employeeId: 'EMP002',
    baseSalary: 65000,
    createdAt: '2024-02-20',
  },
  {
    id: 'EMP003',
    fullName: 'Priya Sharma',
    email: 'priya.sharma@cogninode.com',
    phone: '+91 98765 43212',
    role: 'UI/UX Designer',
    employeeId: 'EMP003',
    baseSalary: 55000,
    createdAt: '2024-03-10',
  },
  {
    id: 'EMP004',
    fullName: 'Rahul Verma',
    email: 'rahul.verma@cogninode.com',
    phone: '+91 98765 43213',
    role: 'HR Manager',
    employeeId: 'EMP004',
    baseSalary: 60000,
    createdAt: '2024-04-05',
  },
  {
    id: 'EMP005',
    fullName: 'Anjali Patel',
    email: 'anjali.patel@cogninode.com',
    phone: '+91 98765 43214',
    role: 'Sales Executive',
    employeeId: 'EMP005',
    baseSalary: 50000,
    createdAt: '2024-05-12',
  },
];

export const seedAttendance = [
  {
    id: 'ATT001',
    employeeId: 'EMP001',
    employeeName: 'Sanjay Kumar',
    date: '2024-11-28',
    loginTime: '09:00',
    logoutTime: '18:00',
    duration: '9h 0m',
    taskStatus: 'Completed',
    isPresent: true,
  },
  {
    id: 'ATT002',
    employeeId: 'EMP002',
    employeeName: 'Sravan Reddy',
    date: '2024-11-28',
    loginTime: '09:15',
    logoutTime: '18:30',
    duration: '9h 15m',
    taskStatus: 'Completed',
    isPresent: true,
  },
  {
    id: 'ATT003',
    employeeId: 'EMP003',
    employeeName: 'Priya Sharma',
    date: '2024-11-28',
    loginTime: '09:30',
    logoutTime: '17:45',
    duration: '8h 15m',
    taskStatus: 'In Progress',
    isPresent: true,
  },
  {
    id: 'ATT004',
    employeeId: 'EMP004',
    employeeName: 'Rahul Verma',
    date: '2024-11-28',
    loginTime: '10:00',
    logoutTime: '18:00',
    duration: '8h 0m',
    taskStatus: 'Pending',
    isPresent: true,
  },
  {
    id: 'ATT005',
    employeeId: 'EMP005',
    employeeName: 'Anjali Patel',
    date: '2024-11-28',
    loginTime: '',
    logoutTime: '',
    duration: '0h 0m',
    taskStatus: 'Pending',
    isPresent: false,
  },
  {
    id: 'ATT006',
    employeeId: 'EMP001',
    employeeName: 'Sanjay Kumar',
    date: '2024-11-27',
    loginTime: '09:00',
    logoutTime: '18:15',
    duration: '9h 15m',
    taskStatus: 'Completed',
    isPresent: true,
  },
  {
    id: 'ATT007',
    employeeId: 'EMP002',
    employeeName: 'Sravan Reddy',
    date: '2024-11-27',
    loginTime: '09:10',
    logoutTime: '18:00',
    duration: '8h 50m',
    taskStatus: 'Completed',
    isPresent: true,
  },
  {
    id: 'ATT008',
    employeeId: 'EMP003',
    employeeName: 'Priya Sharma',
    date: '2024-11-27',
    loginTime: '09:30',
    logoutTime: '18:00',
    duration: '8h 30m',
    taskStatus: 'Completed',
    isPresent: true,
  },
  {
    id: 'ATT009',
    employeeId: 'EMP004',
    employeeName: 'Rahul Verma',
    date: '2024-11-27',
    loginTime: '10:00',
    logoutTime: '17:30',
    duration: '7h 30m',
    taskStatus: 'Completed',
    isPresent: true,
  },
  {
    id: 'ATT010',
    employeeId: 'EMP005',
    employeeName: 'Anjali Patel',
    date: '2024-11-27',
    loginTime: '09:00',
    logoutTime: '18:00',
    duration: '9h 0m',
    taskStatus: 'Completed',
    isPresent: true,
  },
];

export const seedLeaveRequests = [
  {
    id: 'LR001',
    employeeId: 'EMP002',
    employeeName: 'Sravan Reddy',
    startDate: '2024-12-05',
    endDate: '2024-12-07',
    reason: 'Family function',
    status: 'Pending',
    appliedDate: '2024-11-25',
  },
  {
    id: 'LR002',
    employeeId: 'EMP003',
    employeeName: 'Priya Sharma',
    startDate: '2024-12-10',
    endDate: '2024-12-12',
    reason: 'Medical appointment',
    status: 'Approved',
    appliedDate: '2024-11-20',
  },
  {
    id: 'LR003',
    employeeId: 'EMP005',
    employeeName: 'Anjali Patel',
    startDate: '2024-11-28',
    endDate: '2024-11-28',
    reason: 'Personal work',
    status: 'Approved',
    appliedDate: '2024-11-26',
  },
  {
    id: 'LR004',
    employeeId: 'EMP001',
    employeeName: 'Sanjay Kumar',
    startDate: '2024-12-20',
    endDate: '2024-12-25',
    reason: 'Vacation',
    status: 'Pending',
    appliedDate: '2024-11-27',
  },
  {
    id: 'LR005',
    employeeId: 'EMP004',
    employeeName: 'Rahul Verma',
    startDate: '2024-11-15',
    endDate: '2024-11-16',
    reason: 'Sick leave',
    status: 'Declined',
    appliedDate: '2024-11-14',
  },
];

export const demoCredentials = [
  {
    username: 'Sanjay',
    password: 'cogninode',
    employeeId: 'EMP001',
  },
  {
    username: 'Sravan',
    password: 'cogninode',
    employeeId: 'EMP002',
  },
];

// Helper function to generate unique IDs
export const generateId = (prefix) => {
  return `${prefix}${Date.now()}${Math.floor(Math.random() * 1000)}`;
};

// Helper function to calculate duration between two times
export const calculateDuration = (loginTime, logoutTime) => {
  if (!loginTime || !logoutTime) return '0h 0m';
  
  const [loginHour, loginMin] = loginTime.split(':').map(Number);
  const [logoutHour, logoutMin] = logoutTime.split(':').map(Number);
  
  let hours = logoutHour - loginHour;
  let minutes = logoutMin - loginMin;
  
  if (minutes < 0) {
    hours -= 1;
    minutes += 60;
  }
  
  return `${hours}h ${minutes}m`;
};

// Helper function to get today's date in YYYY-MM-DD format
export const getTodayDate = () => {
  const today = new Date();
  return today.toISOString().split('T')[0];
};
