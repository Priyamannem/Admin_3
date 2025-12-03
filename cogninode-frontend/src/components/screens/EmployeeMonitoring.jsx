import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import Card from '../common/Card';
import Table from '../common/Table';
import Badge from '../common/Badge';
import Button from '../common/Button';
import Modal from '../common/Modal';
import FormField from '../common/FormField';
import { getTodayDate, calculateDuration } from '../../utils/seedData';
import './EmployeeMonitoring.css';

const EmployeeMonitoring = () => {
    const { attendance, markPresent, markAbsent, updateAttendance, getAttendanceStats } = useApp();
    const [editModal, setEditModal] = useState({ isOpen: false, record: null });
    const [editData, setEditData] = useState({ loginTime: '', logoutTime: '', taskStatus: '' });

    const stats = getAttendanceStats();
    const todayAttendance = attendance.filter((att) => att.date === getTodayDate());

    const handleEdit = (record) => {
        setEditData({
            loginTime: record.loginTime,
            logoutTime: record.logoutTime,
            taskStatus: record.taskStatus,
        });
        setEditModal({ isOpen: true, record });
    };

    const handleSaveEdit = () => {
        updateAttendance(editModal.record.id, {
            ...editData,
            duration: calculateDuration(editData.loginTime, editData.logoutTime),
        });
        setEditModal({ isOpen: false, record: null });
    };

    const getStatusVariant = (status) => {
        switch (status) {
            case 'Completed':
                return 'success';
            case 'In Progress':
                return 'info';
            case 'Pending':
                return 'warning';
            default:
                return 'neutral';
        }
    };

    const columns = [
        { key: 'employeeName', label: 'Employee' },
        { key: 'date', label: 'Date' },
        { key: 'loginTime', label: 'Login' },
        { key: 'logoutTime', label: 'Logout' },
        { key: 'duration', label: 'Duration' },
        {
            key: 'taskStatus',
            label: 'Task Status',
            render: (value) => <Badge variant={getStatusVariant(value)}>{value}</Badge>,
        },
        {
            key: 'actions',
            label: 'Actions',
            render: (_, row) => (
                <div className="monitoring__actions">
                    <Button
                        size="small"
                        variant={row.isPresent ? 'secondary' : 'primary'}
                        onClick={() => (row.isPresent ? markAbsent(row.employeeId, row.date) : markPresent(row.employeeId, row.date))}
                    >
                        {row.isPresent ? 'Mark Absent' : 'Mark Present'}
                    </Button>
                    <Button size="small" variant="ghost" onClick={() => handleEdit(row)}>
                        Edit
                    </Button>
                </div>
            ),
        },
    ];

    return (
        <div className="monitoring">
            <h2 className="monitoring__title">Employee Monitoring</h2>

            {/* Stats Cards */}
            <div className="monitoring__stats">
                <Card className="monitoring__stat-card">
                    <div className="monitoring__stat-icon monitoring__stat-icon--primary">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path
                                d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2m14-8a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </div>
                    <div className="monitoring__stat-content">
                        <div className="monitoring__stat-label">Total Employees</div>
                        <div className="monitoring__stat-value">{stats.total}</div>
                    </div>
                </Card>

                <Card className="monitoring__stat-card">
                    <div className="monitoring__stat-icon monitoring__stat-icon--success">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path
                                d="M20 6L9 17l-5-5"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </div>
                    <div className="monitoring__stat-content">
                        <div className="monitoring__stat-label">Today Present</div>
                        <div className="monitoring__stat-value">{stats.present}</div>
                    </div>
                </Card>

                <Card className="monitoring__stat-card">
                    <div className="monitoring__stat-icon monitoring__stat-icon--error">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path
                                d="M18 6L6 18M6 6l12 12"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                            />
                        </svg>
                    </div>
                    <div className="monitoring__stat-content">
                        <div className="monitoring__stat-label">Today Absent</div>
                        <div className="monitoring__stat-value">{stats.absent}</div>
                    </div>
                </Card>

                <Card className="monitoring__stat-card">
                    <div className="monitoring__stat-icon monitoring__stat-icon--info">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                            <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                    </div>
                    <div className="monitoring__stat-content">
                        <div className="monitoring__stat-label">Avg Hours</div>
                        <div className="monitoring__stat-value">{stats.avgHours}</div>
                    </div>
                </Card>
            </div>

            {/* Attendance Table */}
            <Card className="monitoring__table-card">
                <h3 className="monitoring__table-title">Today's Attendance</h3>
                <Table columns={columns} data={todayAttendance} emptyMessage="No attendance records for today" />
            </Card>

            {/* Edit Modal */}
            {editModal.isOpen && (
                <Modal
                    isOpen={editModal.isOpen}
                    onClose={() => setEditModal({ isOpen: false, record: null })}
                    title="Edit Attendance"
                    footer={
                        <>
                            <Button variant="secondary" onClick={() => setEditModal({ isOpen: false, record: null })}>
                                Cancel
                            </Button>
                            <Button variant="primary" onClick={handleSaveEdit}>
                                Save Changes
                            </Button>
                        </>
                    }
                >
                    <FormField
                        label="Login Time"
                        name="loginTime"
                        type="time"
                        value={editData.loginTime}
                        onChange={(e) => setEditData({ ...editData, loginTime: e.target.value })}
                    />
                    <FormField
                        label="Logout Time"
                        name="logoutTime"
                        type="time"
                        value={editData.logoutTime}
                        onChange={(e) => setEditData({ ...editData, logoutTime: e.target.value })}
                    />
                    <FormField
                        label="Task Status"
                        name="taskStatus"
                        type="select"
                        value={editData.taskStatus}
                        onChange={(e) => setEditData({ ...editData, taskStatus: e.target.value })}
                        options={[
                            { value: 'Pending', label: 'Pending' },
                            { value: 'In Progress', label: 'In Progress' },
                            { value: 'Completed', label: 'Completed' },
                        ]}
                    />
                </Modal>
            )}
        </div>
    );
};

export default EmployeeMonitoring;
