/**
 * Mock API Service
 * 
 * This module simulates backend API calls with Promise-based async operations.
 * It includes configurable delays to simulate network latency and random error simulation.
 * 
 * TODO: Replace this entire module with real API service when backend is ready.
 * Import the real API service instead of this mock.
 */

// Simulate network delay
const NETWORK_DELAY = 400; // milliseconds
const ERROR_RATE = 0.05; // 5% chance of random error

// Helper to simulate async API call
const simulateApiCall = (data, delay = NETWORK_DELAY) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simulate random errors
            if (Math.random() < ERROR_RATE) {
                reject({
                    error: 'Network error',
                    message: 'Failed to connect to server',
                    status: 500,
                });
            } else {
                resolve(data);
            }
        }, delay);
    });
};

/**
 * Employee Endpoints
 */

// GET /api/employees
// Fetch all employees
export const getEmployees = async () => {
    // TODO: Replace with real API call
    // Example: return axios.get('/api/employees', { headers: { Authorization: `Bearer ${token}` } })

    /* Expected Response:
    {
      success: true,
      data: [
        {
          id: 'EMP001',
          fullName: 'John Doe',
          email: 'john@example.com',
          phone: '+1234567890',
          role: 'Developer',
          employeeId: 'EMP001',
          baseSalary: 50000,
          createdAt: '2024-01-01'
        }
      ]
    }
    */

    return simulateApiCall({
        success: true,
        data: [], // Will be populated from context state
    });
};

// POST /api/employees
// Create new employee
export const createEmployee = async (employeeData) => {
    // TODO: Replace with real API call
    // Example: return axios.post('/api/employees', employeeData, { headers: { Authorization: `Bearer ${token}` } })

    /* Expected Request Body:
    {
      fullName: 'John Doe',
      email: 'john@example.com',
      phone: '+1234567890',
      role: 'Developer',
      employeeId: 'EMP001',
      baseSalary: 50000
    }
    */

    /* Expected Response:
    {
      success: true,
      message: 'Employee created successfully',
      data: {
        id: 'EMP001',
        ...employeeData,
        createdAt: '2024-11-28'
      }
    }
    */

    return simulateApiCall({
        success: true,
        message: 'Employee created successfully',
        data: {
            id: `EMP${Date.now()}`,
            ...employeeData,
            createdAt: new Date().toISOString().split('T')[0],
        },
    });
};

// PUT /api/employees/:id
// Update employee
export const updateEmployee = async (id, employeeData) => {
    // TODO: Replace with real API call
    // Example: return axios.put(`/api/employees/${id}`, employeeData, { headers: { Authorization: `Bearer ${token}` } })

    /* Expected Request Body:
    {
      fullName: 'John Doe Updated',
      email: 'john.updated@example.com',
      phone: '+1234567890',
      role: 'Senior Developer',
      baseSalary: 60000
    }
    */

    /* Expected Response:
    {
      success: true,
      message: 'Employee updated successfully',
      data: {
        id: 'EMP001',
        ...employeeData
      }
    }
    */

    return simulateApiCall({
        success: true,
        message: 'Employee updated successfully',
        data: {
            id,
            ...employeeData,
        },
    });
};

// DELETE /api/employees/:id
// Delete employee
export const deleteEmployee = async (id) => {
    // TODO: Replace with real API call
    // Example: return axios.delete(`/api/employees/${id}`, { headers: { Authorization: `Bearer ${token}` } })

    /* Expected Response:
    {
      success: true,
      message: 'Employee deleted successfully'
    }
    */

    return simulateApiCall({
        success: true,
        message: 'Employee deleted successfully',
    });
};

/**
 * Attendance Endpoints
 */

// GET /api/attendance
// Fetch all attendance records
// Query params: ?date=YYYY-MM-DD&employeeId=EMP001
export const getAttendance = async (filters = {}) => {
    // TODO: Replace with real API call
    // Example: return axios.get('/api/attendance', { params: filters, headers: { Authorization: `Bearer ${token}` } })

    /* Expected Response:
    {
      success: true,
      data: [
        {
          id: 'ATT001',
          employeeId: 'EMP001',
          employeeName: 'John Doe',
          date: '2024-11-28',
          loginTime: '09:00',
          logoutTime: '18:00',
          duration: '9h 0m',
          taskStatus: 'Completed',
          isPresent: true
        }
      ]
    }
    */

    return simulateApiCall({
        success: true,
        data: [], // Will be populated from context state
    });
};

// POST /api/attendance
// Create attendance record
export const createAttendance = async (attendanceData) => {
    // TODO: Replace with real API call
    // Example: return axios.post('/api/attendance', attendanceData, { headers: { Authorization: `Bearer ${token}` } })

    /* Expected Request Body:
    {
      employeeId: 'EMP001',
      employeeName: 'John Doe',
      date: '2024-11-28',
      loginTime: '09:00',
      logoutTime: '18:00',
      taskStatus: 'Completed',
      isPresent: true
    }
    */

    return simulateApiCall({
        success: true,
        message: 'Attendance record created',
        data: {
            id: `ATT${Date.now()}`,
            ...attendanceData,
        },
    });
};

// PUT /api/attendance/:id
// Update attendance record
export const updateAttendance = async (id, attendanceData) => {
    // TODO: Replace with real API call
    // Example: return axios.put(`/api/attendance/${id}`, attendanceData, { headers: { Authorization: `Bearer ${token}` } })

    /* Expected Request Body:
    {
      loginTime: '09:15',
      logoutTime: '18:30',
      taskStatus: 'In Progress',
      isPresent: true
    }
    */

    return simulateApiCall({
        success: true,
        message: 'Attendance updated successfully',
        data: {
            id,
            ...attendanceData,
        },
    });
};

/**
 * Leave Request Endpoints
 */

// GET /api/leave-requests
// Fetch all leave requests
// Query params: ?status=Pending&employeeId=EMP001
export const getLeaveRequests = async (filters = {}) => {
    // TODO: Replace with real API call
    // Example: return axios.get('/api/leave-requests', { params: filters, headers: { Authorization: `Bearer ${token}` } })

    /* Expected Response:
    {
      success: true,
      data: [
        {
          id: 'LR001',
          employeeId: 'EMP001',
          employeeName: 'John Doe',
          startDate: '2024-12-01',
          endDate: '2024-12-03',
          reason: 'Vacation',
          status: 'Pending',
          appliedDate: '2024-11-25'
        }
      ]
    }
    */

    return simulateApiCall({
        success: true,
        data: [], // Will be populated from context state
    });
};

// POST /api/leave-requests
// Create leave request
export const createLeaveRequest = async (leaveData) => {
    // TODO: Replace with real API call
    // Example: return axios.post('/api/leave-requests', leaveData, { headers: { Authorization: `Bearer ${token}` } })

    /* Expected Request Body:
    {
      employeeId: 'EMP001',
      employeeName: 'John Doe',
      startDate: '2024-12-01',
      endDate: '2024-12-03',
      reason: 'Vacation'
    }
    */

    return simulateApiCall({
        success: true,
        message: 'Leave request submitted',
        data: {
            id: `LR${Date.now()}`,
            ...leaveData,
            status: 'Pending',
            appliedDate: new Date().toISOString().split('T')[0],
        },
    });
};

// PUT /api/leave-requests/:id
// Update leave request status
export const updateLeaveRequest = async (id, status) => {
    // TODO: Replace with real API call
    // Example: return axios.put(`/api/leave-requests/${id}`, { status }, { headers: { Authorization: `Bearer ${token}` } })

    /* Expected Request Body:
    {
      status: 'Approved' // or 'Declined'
    }
    */

    /* Expected Response:
    {
      success: true,
      message: 'Leave request updated',
      data: {
        id: 'LR001',
        status: 'Approved'
      }
    }
    */

    return simulateApiCall({
        success: true,
        message: 'Leave request updated',
        data: {
            id,
            status,
        },
    });
};

/**
 * Payroll Endpoints
 */

// POST /api/payroll/calculate
// Calculate employee salary
export const calculatePayroll = async (payrollData) => {
    // TODO: Replace with real API call
    // Example: return axios.post('/api/payroll/calculate', payrollData, { headers: { Authorization: `Bearer ${token}` } })

    /* Expected Request Body:
    {
      employeeId: 'EMP001',
      baseSalary: 50000,
      daysWorked: 20,
      totalWorkingDays: 22,
      bonus: 5000,
      deductions: 2000
    }
    */

    /* Expected Response:
    {
      success: true,
      data: {
        baseSalary: 50000,
        daysWorked: 20,
        totalWorkingDays: 22,
        bonus: 5000,
        deductions: 2000,
        baseCalculation: 45454.55,
        finalPayable: 48454.55
      }
    }
    */

    const { baseSalary, daysWorked, totalWorkingDays, bonus, deductions } = payrollData;
    const baseCalculation = (baseSalary * daysWorked) / totalWorkingDays;
    const finalPayable = baseCalculation + bonus - deductions;

    return simulateApiCall({
        success: true,
        data: {
            ...payrollData,
            baseCalculation: Math.round(baseCalculation * 100) / 100,
            finalPayable: Math.round(finalPayable * 100) / 100,
        },
    });
};

/**
 * Authentication Endpoints
 */

// POST /api/auth/login
// User login
export const login = async (credentials) => {
    // TODO: Replace with real API call
    // Example: return axios.post('/api/auth/login', credentials)

    /* Expected Request Body:
    {
      username: 'john.doe',
      password: 'password123'
    }
    */

    /* Expected Response:
    {
      success: true,
      message: 'Login successful',
      data: {
        token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
        user: {
          id: 'EMP001',
          username: 'john.doe',
          fullName: 'John Doe',
          role: 'Developer'
        }
      }
    }
    */

    return simulateApiCall({
        success: true,
        message: 'Login successful',
        data: {
            token: 'mock-jwt-token-' + Date.now(),
            user: {
                username: credentials.username,
                fullName: credentials.username,
            },
        },
    }, 600);
};

// POST /api/auth/logout
// User logout
export const logout = async () => {
    // TODO: Replace with real API call
    // Example: return axios.post('/api/auth/logout', {}, { headers: { Authorization: `Bearer ${token}` } })

    return simulateApiCall({
        success: true,
        message: 'Logout successful',
    }, 200);
};
