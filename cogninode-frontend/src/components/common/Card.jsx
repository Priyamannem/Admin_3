import React from 'react';
import PropTypes from 'prop-types';
import './Card.css';

const Card = ({ children, className = '', padding = 'medium', elevation = 'medium', ...props }) => {
    const cardClass = `card card--padding-${padding} card--elevation-${elevation} ${className}`.trim();

    return (
        <div className={cardClass} {...props}>
            {children}
        </div>
    );
};

Card.propTypes = {
    children: PropTypes.node.isRequired,
    className: PropTypes.string,
    padding: PropTypes.oneOf(['none', 'small', 'medium', 'large']),
    elevation: PropTypes.oneOf(['none', 'small', 'medium', 'large']),
};

export default Card;
