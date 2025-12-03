import React from 'react';
import { useApp } from '../../context/AppContext';
import Button from '../common/Button';
import './Landing.css';

const Landing = () => {
    const { setActiveView } = useApp();

    const features = [
        {
            image: "https://img.freepik.com/premium-vector/diverse-smiling-multinational-young-employees-group-portrait_1322560-1361.jpg?w=2000",
            title: "Add Employee",
            description: "Quickly onboard new team members with comprehensive employee profiles"
        },
        {
            image: "https://leapmax.ai/wp-content/uploads/2020/09/Sharing-reports-are-both-easy-and-secure.png",
            title: "Employee Monitoring",
            description: "Track attendance, work hours, and task completion in real-time"
        },
        {
            image: "https://media.istockphoto.com/id/1371916113/vector/leave-and-vacation-requests-blue-gradient-concept-icon.jpg?s=612x612&w=0&k=20&c=ePwFlZaNLCIOkkZyeoH0NfoO2qs4Nmzy448ZB7kxlaM=",
            title: "Leave Requests",
            description: "Manage and approve employee leave requests efficiently"
        },
        {
            image: "https://cdndatastatic.myclassboard.com/admin/HR.png",
            title: "Employee Details",
            description: "Access and manage comprehensive employee information"
        },
        {
            image: "https://cdn3d.iconscout.com/3d/premium/thumb/rupee-coins-5949106-4898895.png",
            title: "Salary Counter",
            description: "Calculate employee salaries with attendance and deductions"
        }
    ];

    return (
        <div className="landing">
            {/* Navbar */}
            <nav className="landing__navbar">
                <div className="container landing__navbar-content">
                    <div className="landing__navbar-left">
                        <img src="/logo512.png" alt="CogniNode Logo" className="landing__navbar-logo-circle" />
                        <span className="landing__navbar-brand">
                            <span className="landing__navbar-brand--cogni">Cogni</span><span className="landing__navbar-brand--node">Node</span>
                            <span className="landing__navbar-brand--tech"> Technologies</span>
                        </span>
                    </div>
                    <div className="landing__navbar-right">
                        <Button onClick={() => setActiveView('login')}>Login</Button>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="landing__hero">
                <div className="container landing__hero-content">
                    <h1 className="landing__title">Welcome to CogniNode Technologies</h1>
                    <p className="landing__subtitle">Smart Employee Monitoring & Management System</p>
                    <p className="landing__description">
                        Streamline your workforce management with our comprehensive employee monitoring solution.
                        Track attendance, manage leave requests, and calculate salaries all in one place.
                    </p>
                </div>
            </section>

            {/* Features Section */}
            <section className="landing__features">
                <div className="container">
                    <h2 className="landing__features-title">Powerful Features</h2>
                    <div className="landing__features-grid">
                        {features.map((feature, index) => (
                            <div key={index} className="landing__feature-card">
                                <img
                                    src={feature.image}
                                    alt={feature.title}
                                    className="landing__feature-image"
                                />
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
