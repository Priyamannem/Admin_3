import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import Modal from '../common/Modal';
import FormField from '../common/FormField';
import Button from '../common/Button';
import './LoginModal.css';

const LoginModal = () => {
    const { login, setActiveView } = useApp();
    const [formData, setFormData] = useState({ username: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // Simulate API call delay
        setTimeout(() => {
            const result = login(formData.username, formData.password);
            if (!result.success) {
                setError(result.message);
            }
            setLoading(false);
        }, 600);
    };

    const handleClose = () => {
        setActiveView('landing');
        setFormData({ username: '', password: '' });
        setError('');
    };

    return (
        <Modal
            isOpen={true}
            onClose={handleClose}
            title="Login to Cogninode"
            size="small"
        >
            <form onSubmit={handleSubmit} className="login-form">
                <FormField
                    label="Username"
                    name="username"
                    type="text"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="Enter your username"
                    required
                />

                <FormField
                    label="Password"
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                />

                {error && <div className="login-form__error">{error}</div>}

                <Button type="submit" variant="primary" size="large" loading={loading} className="login-form__submit">
                    Login
                </Button>

                <div className="login-form__demo">
                    <p className="login-form__demo-title">Demo Credentials:</p>
                    <div className="login-form__demo-creds">
                        <div>
                            <strong>Username:</strong> Sanjay | <strong>Password:</strong> cogninode
                        </div>
                        <div>
                            <strong>Username:</strong> Sravan | <strong>Password:</strong> cogninode
                        </div>
                    </div>
                </div>
            </form>
        </Modal>
    );
};

export default LoginModal;
