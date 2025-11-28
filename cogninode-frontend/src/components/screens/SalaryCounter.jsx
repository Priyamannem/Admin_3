import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import Card from '../common/Card';
import FormField from '../common/FormField';
import Button from '../common/Button';
import './SalaryCounter.css';

const SalaryCounter = () => {
    const { employees, getDaysWorked } = useApp();
    const [selectedEmployeeId, setSelectedEmployeeId] = useState('');
    const [formData, setFormData] = useState({
        totalWorkingDays: 22,
        bonus: 0,
        deductions: 0,
    });
    const [result, setResult] = useState(null);

    const selectedEmployee = employees.find((emp) => emp.id === selectedEmployeeId);
    const daysWorked = selectedEmployeeId ? getDaysWorked(selectedEmployeeId) : 0;

    const handleEmployeeChange = (e) => {
        setSelectedEmployeeId(e.target.value);
        setResult(null);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: parseFloat(e.target.value) || 0 });
    };

    const calculateSalary = () => {
        if (!selectedEmployee) return;

        const baseSalary = selectedEmployee.baseSalary;
        const baseCalculation = (baseSalary * daysWorked) / formData.totalWorkingDays;
        const finalPayable = baseCalculation + formData.bonus - formData.deductions;

        setResult({
            baseSalary,
            daysWorked,
            totalWorkingDays: formData.totalWorkingDays,
            bonus: formData.bonus,
            deductions: formData.deductions,
            baseCalculation: Math.round(baseCalculation * 100) / 100,
            finalPayable: Math.round(finalPayable * 100) / 100,
        });
    };

    const employeeOptions = employees.map((emp) => ({
        value: emp.id,
        label: `${emp.fullName} (${emp.employeeId})`,
    }));

    return (
        <div className="salary-counter">
            <h2 className="salary-counter__title">Salary Counter</h2>

            <div className="salary-counter__layout">
                {/* Input Form */}
                <Card>
                    <h3 className="salary-counter__section-title">Employee Selection</h3>

                    <FormField
                        label="Select Employee"
                        name="employee"
                        type="select"
                        value={selectedEmployeeId}
                        onChange={handleEmployeeChange}
                        options={employeeOptions}
                    />

                    {selectedEmployee && (
                        <>
                            <div className="salary-counter__employee-info">
                                <div className="salary-counter__info-row">
                                    <span className="salary-counter__info-label">Base Salary:</span>
                                    <span className="salary-counter__info-value">₹{selectedEmployee.baseSalary.toLocaleString()}</span>
                                </div>
                                <div className="salary-counter__info-row">
                                    <span className="salary-counter__info-label">Days Worked (This Month):</span>
                                    <span className="salary-counter__info-value">{daysWorked} days</span>
                                </div>
                            </div>

                            <h3 className="salary-counter__section-title">Salary Parameters</h3>

                            <FormField
                                label="Total Working Days"
                                name="totalWorkingDays"
                                type="number"
                                value={formData.totalWorkingDays}
                                onChange={handleChange}
                                helpText="Total working days in the month"
                            />

                            <FormField
                                label="Bonus"
                                name="bonus"
                                type="number"
                                value={formData.bonus}
                                onChange={handleChange}
                                placeholder="0"
                            />

                            <FormField
                                label="Deductions"
                                name="deductions"
                                type="number"
                                value={formData.deductions}
                                onChange={handleChange}
                                placeholder="0"
                            />

                            <Button variant="primary" size="large" onClick={calculateSalary}>
                                Calculate Salary
                            </Button>
                        </>
                    )}
                </Card>

                {/* Result Card */}
                {result && (
                    <Card className="salary-counter__result">
                        <h3 className="salary-counter__section-title">Salary Breakdown</h3>

                        <div className="salary-counter__formula">
                            <div className="salary-counter__formula-title">Formula:</div>
                            <div className="salary-counter__formula-text">
                                Payable = (Base Salary × Days Worked / Total Working Days) + Bonus - Deductions
                            </div>
                        </div>

                        <div className="salary-counter__breakdown">
                            <div className="salary-counter__breakdown-item">
                                <span className="salary-counter__breakdown-label">Base Salary:</span>
                                <span className="salary-counter__breakdown-value">₹{result.baseSalary.toLocaleString()}</span>
                            </div>
                            <div className="salary-counter__breakdown-item">
                                <span className="salary-counter__breakdown-label">Days Worked:</span>
                                <span className="salary-counter__breakdown-value">{result.daysWorked} / {result.totalWorkingDays}</span>
                            </div>
                            <div className="salary-counter__breakdown-item salary-counter__breakdown-item--highlight">
                                <span className="salary-counter__breakdown-label">Base Calculation:</span>
                                <span className="salary-counter__breakdown-value">₹{result.baseCalculation.toLocaleString()}</span>
                            </div>
                            <div className="salary-counter__breakdown-item salary-counter__breakdown-item--success">
                                <span className="salary-counter__breakdown-label">+ Bonus:</span>
                                <span className="salary-counter__breakdown-value">₹{result.bonus.toLocaleString()}</span>
                            </div>
                            <div className="salary-counter__breakdown-item salary-counter__breakdown-item--error">
                                <span className="salary-counter__breakdown-label">- Deductions:</span>
                                <span className="salary-counter__breakdown-value">₹{result.deductions.toLocaleString()}</span>
                            </div>
                        </div>

                        <div className="salary-counter__final">
                            <span className="salary-counter__final-label">Final Payable Amount:</span>
                            <span className="salary-counter__final-value">₹{result.finalPayable.toLocaleString()}</span>
                        </div>

                        <Button variant="primary" size="large" className="salary-counter__mark-paid">
                            Mark as Paid
                        </Button>
                    </Card>
                )}
            </div>
        </div>
    );
};

export default SalaryCounter;
