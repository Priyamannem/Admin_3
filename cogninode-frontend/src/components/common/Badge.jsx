import React from 'react';
import PropTypes from 'prop-types';
import './Badge.css';

const Badge = ({ children, variant = 'neutral', size = 'medium', dot = false, className = '' }) => {
    const badgeClass = `badge badge--${variant} badge--${size} ${dot ? 'badge--dot' : ''} ${className}`.trim();

    return (
        <span className={badgeClass}>
            {dot && <span className="badge__dot" />}
            {children}
        </span>
    );
};

Badge.propTypes = {
    children: PropTypes.node.isRequired,
    variant: PropTypes.oneOf(['success', 'warning', 'error', 'info', 'neutral']),
    size: PropTypes.oneOf(['small', 'medium', 'large']),
    dot: PropTypes.bool,
    className: PropTypes.string,
};

export default Badge;
