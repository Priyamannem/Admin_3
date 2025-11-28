import React from 'react';
import { useApp } from '../../context/AppContext';
import Button from '../common/Button';
import './Landing.css';

const Landing = () => {
    const { setActiveView } = useApp();

    const features = [
        {
            icon: (
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <path
                        d="M16 20a6 6 0 1 0 0-12 6 6 0 0 0 0 12zm0 0c-5.523 0-10 3.358-10 7.5V30h20v-2.5c0-4.142-4.477-7.5-10-7.5z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path d="M22 8v6m-3-3h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
            ),
            title: 'Add Employee',
            description: 'Quickly onboard new team members with comprehensive employee profiles',
        },
        {
            icon: (
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <path
                        d="M4 16h6l3-6 6 12 3-6h6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            ),
            title: 'Employee Monitoring',
            description: 'Track attendance, work hours, and task completion in real-time',
        },
        {
            icon: (
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <rect x="5" y="6" width="22" height="22" rx="2" stroke="currentColor" strokeWidth="2" />
                    <path d="M10 2v8m12-8v8M5 12h22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
            ),
            title: 'Leave Requests',
            description: 'Manage and approve employee leave requests efficiently',
        },
        {
            icon: (
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <path
                        d="M5 6a2 2 0 0 1 2-2h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6z"
                        stroke="currentColor"
                        strokeWidth="2"
                    />
                    <path d="M5 12h22M11 4v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
            ),
            title: 'Employee Details',
            description: 'Access and manage comprehensive employee information',
        },
        {
            icon: (
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <circle cx="16" cy="16" r="11" stroke="currentColor" strokeWidth="2" />
                    <path
                        d="M16 10v2m0 9v2m3-8.5a3 3 0 0 0-3-2.5 3 3 0 0 0 0 6c1.657 0 3 1.343 3 3s-1.343 3-3 3a3 3 0 0 1-3-2.5"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                    />
                </svg>
            ),
            title: 'Salary Counter',
            description: 'Calculate employee salaries with attendance and deductions',
        },
    ];

    return (
        <div className="landing">
            {/* Hero Section */}
            <section className="landing__hero">
                <div className="container">
                    <h1 className="landing__title">Welcome to Cogninode Technologies</h1>
                    <p className="landing__subtitle">
                        Smart Employee Monitoring & Management System
                    </p>
                    <p className="landing__description">
                        Streamline your workforce management with our comprehensive employee monitoring solution.
                        Track attendance, manage leave requests, and calculate salaries all in one place.
                    </p>
                    <Button size="large" onClick={() => setActiveView('login')}>
                        Get Started
                    </Button>
                </div>
            </section>

            {/* Features Section */}
            <section className="landing__features">
                <div className="container">
                    <h2 className="landing__features-title">Powerful Features</h2>
                    <div className="landing__features-grid">
                        {features.map((feature, index) => (
                            <div key={index} className="landing__feature-card">
                                <div className="landing__feature-icon">{feature.icon}</div>
                                <h3 className="landing__feature-title">{feature.title}</h3>
                                <p className="landing__feature-description">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="landing__footer">
                <div className="container">
                    <p>&copy; 2024 Cogninode Technologies. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default Landing;
