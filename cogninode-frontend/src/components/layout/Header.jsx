import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import ThemeToggle from '../ThemeToggle';
import './Header.css';

const Header = () => {
    const { currentUser, logout } = useApp();
    const [showDropdown, setShowDropdown] = useState(false);

    const handleLogout = () => {
        setShowDropdown(false);
        logout();
    };

    return (
        <header className="header">
            <div className="header__left">
                <h1 className="header__title">Cogninode</h1>
            </div>

            <div className="header__center">
                <div className="header__search">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path
                            d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16zM18 18l-4.35-4.35"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                    <input
                        type="text"
                        placeholder="Search..."
                        className="header__search-input"
                        aria-label="Search"
                    />
                </div>
            </div>

            <div className="header__right">
                <ThemeToggle />

                <div className="header__profile">
                    <button
                        className="header__profile-button"
                        onClick={() => setShowDropdown(!showDropdown)}
                        aria-label="User menu"
                        aria-expanded={showDropdown}
                    >
                        <div className="header__avatar">
                            {currentUser?.fullName?.charAt(0) || 'U'}
                        </div>
                        <div className="header__user-info">
                            <span className="header__user-name">{currentUser?.fullName || 'User'}</span>
                        </div>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path
                                d="M4 6l4 4 4-4"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </button>

                    {showDropdown && (
                        <div className="header__dropdown">
                            <button className="header__dropdown-item" onClick={handleLogout}>
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                    <path
                                        d="M6 14H3.333A1.333 1.333 0 0 1 2 12.667V3.333A1.333 1.333 0 0 1 3.333 2H6m4.667 10L14 8m0 0l-3.333-4M14 8H6"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;
