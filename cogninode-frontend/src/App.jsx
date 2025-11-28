import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Landing from './components/screens/Landing';
import LoginModal from './components/screens/LoginModal';
import Dashboard from './components/layout/Dashboard';
import Toast from './components/common/Toast';
import './styles/variables.css';
import './styles/animations.css';
import './styles/global.css';
import './App.css';

const AppContent = () => {
    const { activeView, toast, hideToast } = useApp();

    return (
        <div className="app">
            {activeView === 'landing' && <Landing />}
            {activeView === 'login' && <LoginModal />}
            {activeView === 'dashboard' && <Dashboard />}

            {/* Toast Notifications */}
            {toast && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={hideToast}
                />
            )}
        </div>
    );
};

function App() {
    return (
        <AppProvider>
            <AppContent />
        </AppProvider>
    );
}

export default App;
