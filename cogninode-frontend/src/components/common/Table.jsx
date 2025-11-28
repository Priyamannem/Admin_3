import React from 'react';
import PropTypes from 'prop-types';
import './Table.css';

const Table = ({ columns, data, onRowClick, emptyMessage = 'No data available', className = '' }) => {
    if (data.length === 0) {
        return (
            <div className="table-empty">
                <p>{emptyMessage}</p>
            </div>
        );
    }

    return (
        <div className={`table-container ${className}`}>
            {/* Desktop Table View */}
            <table className="table">
                <thead className="table__head">
                    <tr>
                        {columns.map((column) => (
                            <th key={column.key} className="table__header">
                                {column.label}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="table__body">
                    {data.map((row, rowIndex) => (
                        <tr
                            key={row.id || rowIndex}
                            className={`table__row ${onRowClick ? 'table__row--clickable' : ''}`}
                            onClick={() => onRowClick && onRowClick(row)}
                        >
                            {columns.map((column) => (
                                <td key={column.key} className="table__cell">
                                    {column.render ? column.render(row[column.key], row) : row[column.key]}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* Mobile Card View */}
            <div className="table-cards">
                {data.map((row, rowIndex) => (
                    <div
                        key={row.id || rowIndex}
                        className={`table-card ${onRowClick ? 'table-card--clickable' : ''}`}
                        onClick={() => onRowClick && onRowClick(row)}
                    >
                        {columns.map((column) => (
                            <div key={column.key} className="table-card__row">
                                <div className="table-card__label">{column.label}</div>
                                <div className="table-card__value">
                                    {column.render ? column.render(row[column.key], row) : row[column.key]}
                                </div>
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
};

Table.propTypes = {
    columns: PropTypes.arrayOf(
        PropTypes.shape({
            key: PropTypes.string.isRequired,
            label: PropTypes.string.isRequired,
            render: PropTypes.func,
        })
    ).isRequired,
    data: PropTypes.array.isRequired,
    onRowClick: PropTypes.func,
    emptyMessage: PropTypes.string,
    className: PropTypes.string,
};

export default Table;
