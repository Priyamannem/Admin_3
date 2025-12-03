import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import Card from '../common/Card';
import FormField from '../common/FormField';
import Button from '../common/Button';
import './AddEmployee.css';

const AddEmployee = () => {
    const { addEmployee } = useApp();
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        role: '',
        employeeId: '',
        baseSalary: '',
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const roleOptions = [
        { value: 'Manager', label: 'Manager' },
        { value: 'Developer', label: 'Developer' },
        { value: 'Designer', label: 'Designer' },
        { value: 'HR', label: 'HR' },
        { value: 'Sales', label: 'Sales' },
        { value: 'Marketing', label: 'Marketing' },
    ];

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        // Clear error for this field
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: '' });
        }
    };

    const validate = () => {
        const newErrors = {};

        if (!formData.fullName.trim()) {
            newErrors.fullName = 'Full name is required';
        } else if (formData.fullName.trim().length < 3) {
            newErrors.fullName = 'Name must be at least 3 characters';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Invalid email format';
        }

        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone number is required';
        } else if (!/^\+?[\d\s-]{10,}$/.test(formData.phone)) {
            newErrors.phone = 'Invalid phone number';
        }

        if (!formData.role) {
            newErrors.role = 'Role is required';
        }

        if (!formData.employeeId.trim()) {
            newErrors.employeeId = 'Employee ID is required';
        }

        if (!formData.baseSalary) {
            newErrors.baseSalary = 'Base salary is required';
        } else if (parseFloat(formData.baseSalary) <= 0) {
            newErrors.baseSalary = 'Salary must be greater than 0';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validate()) return;

        setLoading(true);

        // Simulate API call
        setTimeout(() => {
            addEmployee({
                ...formData,
                baseSalary: parseFloat(formData.baseSalary),
            });

            // Reset form
            setFormData({
                fullName: '',
                email: '',
                phone: '',
                role: '',
                employeeId: '',
                baseSalary: '',
            });
            setLoading(false);
        }, 500);
    };

    return (
        <div className="add-employee">
            <h2 className="add-employee__title">Add New Employee</h2>
            <Card>
                <form onSubmit={handleSubmit} className="add-employee__form">
                    <div className="add-employee__form-grid">
                        <FormField
                            label="Full Name"
                            name="fullName"
                            type="text"
                            value={formData.fullName}
                            onChange={handleChange}
                            placeholder="John Doe"
                            error={errors.fullName}
                            required
                        />

                        <FormField
                            label="Email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="john.doe@cogninode.com"
                            error={errors.email}
                            required
                        />

                        <FormField
                            label="Phone"
                            name="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="+91 98765 43210"
                            error={errors.phone}
                            required
                        />

                        <FormField
                            label="Role"
                            name="role"
                            type="select"
                            value={formData.role}
                            onChange={handleChange}
                            options={roleOptions}
                            error={errors.role}
                            required
                        />

                        <FormField
                            label="Employee ID"
                            name="employeeId"
                            type="text"
                            value={formData.employeeId}
                            onChange={handleChange}
                            placeholder="EMP006"
                            error={errors.employeeId}
                            required
                        />

                        <FormField
                            label="Base Monthly Salary"
                            name="baseSalary"
                            type="number"
                            value={formData.baseSalary}
                            onChange={handleChange}
                            placeholder="50000"
                            error={errors.baseSalary}
                            required
                        />
                    </div>

                    <Button type="submit" variant="primary" size="large" loading={loading} className="add-employee__submit">
                        Create Employee
                    </Button>
                </form>
            </Card>
        </div>
    );
};

export default AddEmployee;
