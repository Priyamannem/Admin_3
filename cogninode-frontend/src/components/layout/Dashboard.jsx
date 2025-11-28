import React, { useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import Header from './Header';
import Sidebar from './Sidebar';
import AddEmployee from '../screens/AddEmployee';
import EmployeeMonitoring from '../screens/EmployeeMonitoring';
import LeaveRequests from '../screens/LeaveRequests';
import EmployeeDetails from '../screens/EmployeeDetails';
import SalaryCounter from '../screens/SalaryCounter';
import './Dashboard.css';

const Dashboard = () => {
    const { activeModule, setSidebarCollapsed } = useApp();

    // Auto-collapse sidebar on mobile by default
    useEffect(() => {
        if (window.innerWidth <= 768) {
            setSidebarCollapsed(true);
        }
    }, [setSidebarCollapsed]);

    const renderModule = () => {
        switch (activeModule) {
            case 'add-employee':
                return <AddEmployee />;
            case 'monitoring':
                return <EmployeeMonitoring />;
            case 'leave-requests':
                return <LeaveRequests />;
            case 'employee-details':
                return <EmployeeDetails />;
            case 'salary-counter':
                return <SalaryCounter />;
            default:
                return <EmployeeMonitoring />;
        }
    };

    return (
        <div className="dashboard">
            <Header />
            <div className="dashboard__body">
                <Sidebar />
                <main className="dashboard__content fade-in">
                    {renderModule()}
                </main>
            </div>
        </div>
    );
};

export default Dashboard;
