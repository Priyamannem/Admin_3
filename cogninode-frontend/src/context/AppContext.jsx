import React, { createContext, useContext, useState, useEffect } from 'react';
import { seedEmployees, seedAttendance, seedLeaveRequests, demoCredentials, generateId, calculateDuration, getTodayDate } from '../utils/seedData';

const AppContext = createContext();

export const useApp = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useApp must be used within AppProvider');
    }
    return context;
};

export const AppProvider = ({ children }) => {
    // View State
    const [activeView, setActiveView] = useState('landing'); // 'landing', 'login', 'dashboard'
    const [activeModule, setActiveModule] = useState('monitoring'); // Default module after login

    // User State
    const [currentUser, setCurrentUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    // Data State
    const [employees, setEmployees] = useState(seedEmployees);
    const [attendance, setAttendance] = useState(seedAttendance);
    const [leaveRequests, setLeaveRequests] = useState(seedLeaveRequests);

    // UI State
    const [toast, setToast] = useState(null);
    const [theme, setTheme] = useState('light');
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

    // Initialize theme from localStorage
    useEffect(() => {
        const savedTheme = localStorage.getItem('theme') || 'light';
        setTheme(savedTheme);
        document.documentElement.setAttribute('data-theme', savedTheme);
    }, []);

    // Theme Toggle
    const toggleTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
        document.documentElement.setAttribute('data-theme', newTheme);
    };

    // Toast Notifications
    const showToast = (message, type = 'success') => {
        setToast({ message, type, id: Date.now() });
        setTimeout(() => setToast(null), 4000);
    };

    const hideToast = () => {
        setToast(null);
    };

    // Authentication
    const login = (username, password) => {
        const user = demoCredentials.find(
            (cred) => cred.username === username && cred.password === password
        );

        if (user) {
            const employee = employees.find((emp) => emp.id === user.employeeId);
            setCurrentUser({
                username: user.username,
                employeeId: user.employeeId,
                fullName: employee?.fullName || username,
                role: employee?.role || 'Employee',
            });
            setIsAuthenticated(true);
            setActiveView('dashboard');
            showToast(`Welcome back, ${employee?.fullName || username}!`, 'success');
            return { success: true };
        }

        return { success: false, message: 'Invalid username or password' };
    };

    const logout = () => {
        setCurrentUser(null);
        setIsAuthenticated(false);
        setActiveView('landing');
        setActiveModule('monitoring');
        showToast('Logged out successfully', 'info');
    };

    // Employee Management
    const addEmployee = (employeeData) => {
        const newEmployee = {
            ...employeeData,
            id: generateId('EMP'),
            createdAt: getTodayDate(),
        };
        setEmployees([...employees, newEmployee]);
        showToast('Employee added successfully', 'success');
        return newEmployee;
    };

    const updateEmployee = (id, employeeData) => {
        setEmployees(
            employees.map((emp) =>
                emp.id === id ? { ...emp, ...employeeData } : emp
            )
        );
        showToast('Employee updated successfully', 'success');
    };

    const deleteEmployee = (id) => {
        setEmployees(employees.filter((emp) => emp.id !== id));
        // Also remove related attendance and leave requests
        setAttendance(attendance.filter((att) => att.employeeId !== id));
        setLeaveRequests(leaveRequests.filter((lr) => lr.employeeId !== id));
        showToast('Employee deleted successfully', 'success');
    };

    // Attendance Management
    const addAttendance = (attendanceData) => {
        const newAttendance = {
            ...attendanceData,
            id: generateId('ATT'),
            duration: calculateDuration(attendanceData.loginTime, attendanceData.logoutTime),
        };
        setAttendance([...attendance, newAttendance]);
        showToast('Attendance record added', 'success');
        return newAttendance;
    };

    const updateAttendance = (id, attendanceData) => {
        setAttendance(
            attendance.map((att) => {
                if (att.id === id) {
                    const updated = { ...att, ...attendanceData };
                    if (attendanceData.loginTime || attendanceData.logoutTime) {
                        updated.duration = calculateDuration(
                            attendanceData.loginTime || att.loginTime,
                            attendanceData.logoutTime || att.logoutTime
                        );
                    }
                    return updated;
                }
                return att;
            })
        );
        showToast('Attendance updated successfully', 'success');
    };

    const markPresent = (employeeId, date = getTodayDate()) => {
        const existingRecord = attendance.find(
            (att) => att.employeeId === employeeId && att.date === date
        );

        if (existingRecord) {
            updateAttendance(existingRecord.id, { isPresent: true });
        } else {
            const employee = employees.find((emp) => emp.id === employeeId);
            addAttendance({
                employeeId,
                employeeName: employee?.fullName || '',
                date,
                loginTime: '09:00',
                logoutTime: '',
                taskStatus: 'Pending',
                isPresent: true,
            });
        }
    };

    const markAbsent = (employeeId, date = getTodayDate()) => {
        const existingRecord = attendance.find(
            (att) => att.employeeId === employeeId && att.date === date
        );

        if (existingRecord) {
            updateAttendance(existingRecord.id, {
                isPresent: false,
                loginTime: '',
                logoutTime: '',
                duration: '0h 0m',
            });
        } else {
            const employee = employees.find((emp) => emp.id === employeeId);
            addAttendance({
                employeeId,
                employeeName: employee?.fullName || '',
                date,
                loginTime: '',
                logoutTime: '',
                taskStatus: 'Pending',
                isPresent: false,
            });
        }
    };

    // Leave Request Management
    const addLeaveRequest = (leaveData) => {
        const newLeaveRequest = {
            ...leaveData,
            id: generateId('LR'),
            status: 'Pending',
            appliedDate: getTodayDate(),
        };
        setLeaveRequests([...leaveRequests, newLeaveRequest]);
        showToast('Leave request submitted', 'success');
        return newLeaveRequest;
    };

    const updateLeaveRequest = (id, status) => {
        setLeaveRequests(
            leaveRequests.map((lr) =>
                lr.id === id ? { ...lr, status } : lr
            )
        );
        const statusText = status === 'Approved' ? 'approved' : 'declined';
        showToast(`Leave request ${statusText}`, status === 'Approved' ? 'success' : 'warning');
    };

    const approveLeave = (id) => {
        updateLeaveRequest(id, 'Approved');
    };

    const declineLeave = (id) => {
        updateLeaveRequest(id, 'Declined');
    };

    // Statistics
    const getAttendanceStats = (date = getTodayDate()) => {
        const todayAttendance = attendance.filter((att) => att.date === date);
        const present = todayAttendance.filter((att) => att.isPresent).length;
        const absent = todayAttendance.filter((att) => !att.isPresent).length;

        // Calculate average hours
        const totalMinutes = todayAttendance.reduce((sum, att) => {
            if (!att.duration || att.duration === '0h 0m') return sum;
            const [hours, minutes] = att.duration.split(' ').map((s) => parseInt(s) || 0);
            return sum + hours * 60 + minutes;
        }, 0);

        const avgMinutes = present > 0 ? totalMinutes / present : 0;
        const avgHours = Math.floor(avgMinutes / 60);
        const avgMins = Math.floor(avgMinutes % 60);

        return {
            total: employees.length,
            present,
            absent,
            avgHours: `${avgHours}h ${avgMins}m`,
        };
    };

    const getEmployeeAttendance = (employeeId) => {
        return attendance.filter((att) => att.employeeId === employeeId);
    };

    const getEmployeeLeaves = (employeeId) => {
        return leaveRequests.filter(
            (lr) => lr.employeeId === employeeId && lr.status === 'Approved'
        );
    };

    const getDaysWorked = (employeeId, month = new Date().getMonth() + 1, year = new Date().getFullYear()) => {
        const employeeAttendance = attendance.filter((att) => {
            const attDate = new Date(att.date);
            return (
                att.employeeId === employeeId &&
                att.isPresent &&
                attDate.getMonth() + 1 === month &&
                attDate.getFullYear() === year
            );
        });
        return employeeAttendance.length;
    };

    const value = {
        // View State
        activeView,
        setActiveView,
        activeModule,
        setActiveModule,

        // User State
        currentUser,
        isAuthenticated,
        login,
        logout,

        // Data State
        employees,
        attendance,
        leaveRequests,

        // Employee Actions
        addEmployee,
        updateEmployee,
        deleteEmployee,

        // Attendance Actions
        addAttendance,
        updateAttendance,
        markPresent,
        markAbsent,

        // Leave Request Actions
        addLeaveRequest,
        updateLeaveRequest,
        approveLeave,
        declineLeave,

        // Statistics
        getAttendanceStats,
        getEmployeeAttendance,
        getEmployeeLeaves,
        getDaysWorked,

        // UI State
        toast,
        showToast,
        hideToast,
        theme,
        toggleTheme,
        sidebarCollapsed,
        setSidebarCollapsed,
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
