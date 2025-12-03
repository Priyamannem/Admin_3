import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import Card from '../common/Card';
import Table from '../common/Table';
import Badge from '../common/Badge';
import Button from '../common/Button';
import Modal from '../common/Modal';
import './LeaveRequests.css';

const LeaveRequests = () => {
    const { leaveRequests, approveLeave, declineLeave } = useApp();
    const [confirmModal, setConfirmModal] = useState({ isOpen: false, action: null, request: null });

    const handleAction = (action, request) => {
        setConfirmModal({ isOpen: true, action, request });
    };

    const confirmAction = () => {
        if (confirmModal.action === 'approve') {
            approveLeave(confirmModal.request.id);
        } else {
            declineLeave(confirmModal.request.id);
        }
        setConfirmModal({ isOpen: false, action: null, request: null });
    };

    const getStatusVariant = (status) => {
        switch (status) {
            case 'Approved':
                return 'success';
            case 'Declined':
                return 'error';
            case 'Pending':
                return 'warning';
            default:
                return 'neutral';
        }
    };

    const columns = [
        { key: 'employeeName', label: 'Employee' },
        { key: 'startDate', label: 'Start Date' },
        { key: 'endDate', label: 'End Date' },
        { key: 'reason', label: 'Reason' },
        {
            key: 'status',
            label: 'Status',
            render: (value) => <Badge variant={getStatusVariant(value)}>{value}</Badge>,
        },
        { key: 'appliedDate', label: 'Applied On' },
        {
            key: 'actions',
            label: 'Actions',
            render: (_, row) => (
                <div className="leave-requests__actions">
                    {row.status === 'Pending' && (
                        <>
                            <Button size="small" variant="success" onClick={() => handleAction('approve', row)}>
                                Accept
                            </Button>
                            <Button size="small" variant="danger" onClick={() => handleAction('decline', row)}>
                                Decline
                            </Button>
                        </>
                    )}
                    {row.status !== 'Pending' && <span className="leave-requests__processed">Processed</span>}
                </div>
            ),
        },
    ];

    return (
        <div className="leave-requests">
            <h2 className="leave-requests__title">Leave Requests</h2>

            <Card>
                <Table columns={columns} data={leaveRequests} emptyMessage="No leave requests" />
            </Card>

            {/* Confirmation Modal */}
            {confirmModal.isOpen && (
                <Modal
                    isOpen={confirmModal.isOpen}
                    onClose={() => setConfirmModal({ isOpen: false, action: null, request: null })}
                    title={`${confirmModal.action === 'approve' ? 'Approve' : 'Decline'} Leave Request`}
                    size="small"
                    footer={
                        <>
                            <Button
                                variant="secondary"
                                onClick={() => setConfirmModal({ isOpen: false, action: null, request: null })}
                            >
                                Cancel
                            </Button>
                            <Button
                                variant={confirmModal.action === 'approve' ? 'primary' : 'danger'}
                                onClick={confirmAction}
                            >
                                Confirm
                            </Button>
                        </>
                    }
                >
                    <p>
                        Are you sure you want to {confirmModal.action} the leave request from{' '}
                        <strong>{confirmModal.request?.employeeName}</strong> for{' '}
                        <strong>
                            {confirmModal.request?.startDate} to {confirmModal.request?.endDate}
                        </strong>
                        ?
                    </p>
                    <p className="leave-requests__reason">
                        <strong>Reason:</strong> {confirmModal.request?.reason}
                    </p>
                </Modal>
            )}
        </div>
    );
};

export default LeaveRequests;
