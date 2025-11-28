import React from 'react';
import { useApp } from '../../context/AppContext';
import './Sidebar.css';

const Sidebar = () => {
    const { activeModule, setActiveModule, sidebarCollapsed, setSidebarCollapsed } = useApp();

    const menuItems = [
        {
            id: 'add-employee',
            label: 'Add Employee',
            icon: (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path
                        d="M10 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 0c-3.314 0-6 2.015-6 4.5V18h12v-1.5c0-2.485-2.686-4.5-6-4.5z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path
                        d="M13 5v4m-2-2h4"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                    />
                </svg>
            ),
        },
        {
            id: 'monitoring',
            label: 'Employee Monitoring',
            icon: (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path
                        d="M2 10h4l2-4 4 8 2-4h4"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            ),
        },
        {
            id: 'leave-requests',
            label: 'Leave Requests',
            icon: (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <rect
                        x="3"
                        y="4"
                        width="14"
                        height="14"
                        rx="2"
                        stroke="currentColor"
                        strokeWidth="1.5"
                    />
                    <path
                        d="M6 2v4m8-4v4M3 8h14"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                    />
                </svg>
            ),
        },
        {
            id: 'employee-details',
            label: 'Employee Details',
            icon: (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path
                        d="M3 4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                    />
                    <path
                        d="M3 8h14M7 3v5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                    />
                </svg>
            ),
        },
        {
            id: 'salary-counter',
            label: 'Salary Counter',
            icon: (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.5" />
                    <path
                        d="M10 6v1m0 6v1m2-5.5a2 2 0 0 0-2-1.5 2 2 0 0 0 0 4c1.1 0 2 .9 2 2s-.9 2-2 2a2 2 0 0 1-2-1.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                    />
                </svg>
            ),
        },
    ];

    return (
        <>
            {/* Mobile Overlay */}
            {!sidebarCollapsed && (
                <div
                    className="sidebar-overlay"
                    onClick={() => setSidebarCollapsed(true)}
                />
            )}

            {/* Sidebar */}
            <aside className={`sidebar ${sidebarCollapsed ? 'sidebar--collapsed' : ''}`}>
                {/* Mobile Toggle */}
                <button
                    className="sidebar__toggle sidebar__toggle--mobile"
                    onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                    aria-label="Toggle sidebar"
                >
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path
                            d="M3 10h14M3 5h14M3 15h14"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                        />
                    </svg>
                </button>

                {/* Menu Items */}
                <nav className="sidebar__nav">
                    {menuItems.map((item) => (
                        <button
                            key={item.id}
                            className={`sidebar__item ${activeModule === item.id ? 'sidebar__item--active' : ''
                                }`}
                            onClick={() => {
                                setActiveModule(item.id);
                                // Auto-collapse on mobile after selection
                                if (window.innerWidth <= 768) {
                                    setSidebarCollapsed(true);
                                }
                            }}
                            aria-label={item.label}
                            title={item.label}
                        >
                            <span className="sidebar__icon">{item.icon}</span>
                            <span className="sidebar__label">{item.label}</span>
                        </button>
                    ))}
                </nav>

                {/* Desktop Toggle */}
                <button
                    className="sidebar__toggle sidebar__toggle--desktop"
                    onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                    aria-label="Toggle sidebar"
                >
                    <svg
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                        style={{
                            transform: sidebarCollapsed ? 'rotate(180deg)' : 'rotate(0deg)',
                            transition: 'transform 0.2s',
                        }}
                    >
                        <path
                            d="M12 4l-6 6 6 6"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </button>
            </aside>
        </>
    );
};

export default Sidebar;
