import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import Card from '../common/Card';
import Table from '../common/Table';
import Button from '../common/Button';
import Modal from '../common/Modal';
import FormField from '../common/FormField';
import './EmployeeDetails.css';

const EmployeeDetails = () => {
    const { employees, updateEmployee, deleteEmployee, getEmployeeAttendance, getEmployeeLeaves } = useApp();
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [editModal, setEditModal] = useState({ isOpen: false, employee: null });
    const [deleteModal, setDeleteModal] = useState({ isOpen: false, employee: null });
    const [editData, setEditData] = useState({});

    const handleEdit = (employee) => {
        setEditData({ ...employee });
        setEditModal({ isOpen: true, employee });
    };

    const handleSaveEdit = () => {
        updateEmployee(editModal.employee.id, editData);
        setEditModal({ isOpen: false, employee: null });
        if (selectedEmployee?.id === editModal.employee.id) {
            setSelectedEmployee({ ...selectedEmployee, ...editData });
        }
    };

    const handleDelete = (employee) => {
        setDeleteModal({ isOpen: true, employee });
    };

    const confirmDelete = () => {
        deleteEmployee(deleteModal.employee.id);
        setDeleteModal({ isOpen: false, employee: null });
        if (selectedEmployee?.id === deleteModal.employee.id) {
            setSelectedEmployee(null);
        }
    };

    const columns = [
        { key: 'fullName', label: 'Name' },
        { key: 'role', label: 'Role' },
        { key: 'email', label: 'Email' },
        { key: 'phone', label: 'Phone' },
        { key: 'employeeId', label: 'Employee ID' },
        {
            key: 'actions',
            label: 'Actions',
            render: (_, row) => (
                <div className="employee-details__actions">
                    <Button size="small" variant="secondary" onClick={() => setSelectedEmployee(row)}>
                        View
                    </Button>
                    <Button size="small" variant="ghost" onClick={() => handleEdit(row)}>
                        Edit
                    </Button>
                    <Button size="small" variant="danger" onClick={() => handleDelete(row)}>
                        Delete
                    </Button>
                </div>
            ),
        },
    ];

    return (
        <div className="employee-details">
            <h2 className="employee-details__title">Employee Details</h2>

            <div className="employee-details__layout">
                {/* Employee Table */}
                <Card className="employee-details__table">
                    <Table columns={columns} data={employees} emptyMessage="No employees found" />
                </Card>

                {/* Summary Panel */}
                {selectedEmployee && (
                    <Card className="employee-details__summary">
                        <h3 className="employee-details__summary-title">Employee Summary</h3>

                        <div className="employee-details__info">
                            <div className="employee-details__info-item">
                                <span className="employee-details__info-label">Name:</span>
                                <span className="employee-details__info-value">{selectedEmployee.fullName}</span>
                            </div>
                            <div className="employee-details__info-item">
                                <span className="employee-details__info-label">Role:</span>
                                <span className="employee-details__info-value">{selectedEmployee.role}</span>
                            </div>
                            <div className="employee-details__info-item">
                                <span className="employee-details__info-label">Email:</span>
                                <span className="employee-details__info-value">{selectedEmployee.email}</span>
                            </div>
                            <div className="employee-details__info-item">
                                <span className="employee-details__info-label">Phone:</span>
                                <span className="employee-details__info-value">{selectedEmployee.phone}</span>
                            </div>
                            <div className="employee-details__info-item">
                                <span className="employee-details__info-label">Base Salary:</span>
                                <span className="employee-details__info-value">₹{selectedEmployee.baseSalary?.toLocaleString()}</span>
                            </div>
                        </div>

                        <div className="employee-details__stats">
                            <div className="employee-details__stat">
                                <div className="employee-details__stat-label">Total Attendance</div>
                                <div className="employee-details__stat-value">
                                    {getEmployeeAttendance(selectedEmployee.id).length}
                                </div>
                            </div>
                            <div className="employee-details__stat">
                                <div className="employee-details__stat-label">Approved Leaves</div>
                                <div className="employee-details__stat-value">
                                    {getEmployeeLeaves(selectedEmployee.id).length}
                                </div>
                            </div>
                        </div>
                    </Card>
                )}
            </div>

            {/* Edit Modal */}
            {editModal.isOpen && (
                <Modal
                    isOpen={editModal.isOpen}
                    onClose={() => setEditModal({ isOpen: false, employee: null })}
                    title="Edit Employee"
                    footer={
                        <>
                            <Button variant="secondary" onClick={() => setEditModal({ isOpen: false, employee: null })}>
                                Cancel
                            </Button>
                            <Button variant="primary" onClick={handleSaveEdit}>
                                Save Changes
                            </Button>
                        </>
                    }
                >
                    <FormField
                        label="Full Name"
                        name="fullName"
                        value={editData.fullName || ''}
                        onChange={(e) => setEditData({ ...editData, fullName: e.target.value })}
                    />
                    <FormField
                        label="Email"
                        name="email"
                        type="email"
                        value={editData.email || ''}
                        onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                    />
                    <FormField
                        label="Phone"
                        name="phone"
                        type="tel"
                        value={editData.phone || ''}
                        onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                    />
                    <FormField
                        label="Role"
                        name="role"
                        value={editData.role || ''}
                        onChange={(e) => setEditData({ ...editData, role: e.target.value })}
                    />
                    <FormField
                        label="Base Salary"
                        name="baseSalary"
                        type="number"
                        value={editData.baseSalary || ''}
                        onChange={(e) => setEditData({ ...editData, baseSalary: parseFloat(e.target.value) })}
                    />
                </Modal>
            )}

            {/* Delete Confirmation Modal */}
            {deleteModal.isOpen && (
                <Modal
                    isOpen={deleteModal.isOpen}
                    onClose={() => setDeleteModal({ isOpen: false, employee: null })}
                    title="Delete Employee"
                    size="small"
                    footer={
                        <>
                            <Button variant="secondary" onClick={() => setDeleteModal({ isOpen: false, employee: null })}>
                                Cancel
                            </Button>
                            <Button variant="danger" onClick={confirmDelete}>
                                Delete
                            </Button>
                        </>
                    }
                >
                    <p>
                        Are you sure you want to delete <strong>{deleteModal.employee?.fullName}</strong>? This action cannot be
                        undone.
                    </p>
                </Modal>
            )}
        </div>
    );
};

export default EmployeeDetails;
