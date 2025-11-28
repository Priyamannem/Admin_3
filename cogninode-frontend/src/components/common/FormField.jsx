import React from 'react';
import PropTypes from 'prop-types';
import './FormField.css';

const FormField = ({
    label,
    name,
    type = 'text',
    value,
    onChange,
    placeholder = '',
    error = '',
    required = false,
    disabled = false,
    helpText = '',
    options = [],
    rows = 4,
    className = '',
    ...props
}) => {
    const fieldId = `field-${name}`;
    const hasError = Boolean(error);

    const renderInput = () => {
        if (type === 'select') {
            return (
                <select
                    id={fieldId}
                    name={name}
                    value={value}
                    onChange={onChange}
                    disabled={disabled}
                    className={`form-field__input ${hasError ? 'form-field__input--error' : ''}`}
                    aria-invalid={hasError}
                    aria-describedby={hasError ? `${fieldId}-error` : undefined}
                    {...props}
                >
                    <option value="">Select {label}</option>
                    {options.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
            );
        }

        if (type === 'textarea') {
            return (
                <textarea
                    id={fieldId}
                    name={name}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    disabled={disabled}
                    rows={rows}
                    className={`form-field__input ${hasError ? 'form-field__input--error' : ''}`}
                    aria-invalid={hasError}
                    aria-describedby={hasError ? `${fieldId}-error` : undefined}
                    {...props}
                />
            );
        }

        return (
            <input
                id={fieldId}
                name={name}
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                disabled={disabled}
                className={`form-field__input ${hasError ? 'form-field__input--error' : ''}`}
                aria-invalid={hasError}
                aria-describedby={hasError ? `${fieldId}-error` : undefined}
                {...props}
            />
        );
    };

    return (
        <div className={`form-field ${className}`}>
            {label && (
                <label htmlFor={fieldId} className="form-field__label">
                    {label}
                    {required && <span className="form-field__required" aria-label="required">*</span>}
                </label>
            )}
            {renderInput()}
            {helpText && !hasError && (
                <p className="form-field__help">{helpText}</p>
            )}
            {hasError && (
                <p id={`${fieldId}-error`} className="form-field__error" role="alert">
                    {error}
                </p>
            )}
        </div>
    );
};

FormField.propTypes = {
    label: PropTypes.string,
    name: PropTypes.string.isRequired,
    type: PropTypes.oneOf(['text', 'email', 'password', 'tel', 'number', 'date', 'select', 'textarea']),
    value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    onChange: PropTypes.func.isRequired,
    placeholder: PropTypes.string,
    error: PropTypes.string,
    required: PropTypes.bool,
    disabled: PropTypes.bool,
    helpText: PropTypes.string,
    options: PropTypes.arrayOf(
        PropTypes.shape({
            value: PropTypes.string.isRequired,
            label: PropTypes.string.isRequired,
        })
    ),
    rows: PropTypes.number,
    className: PropTypes.string,
};

export default FormField;
