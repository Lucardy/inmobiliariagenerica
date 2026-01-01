import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import { FaUser } from 'react-icons/fa';
import Modal from '../../UI/Modal/Modal';
import LoginForm from '../LoginForm/LoginForm';
import './LoginButton.css';

const LoginButton = ({ iconClassName = '', buttonClassName = '', ...props }) => {
    const [showLoginModal, setShowLoginModal] = useState(false);
    const navigate = useNavigate();
    const { user } = useAuth();

    const handleLoginSuccess = (userData) => {
        if (import.meta.env.VITE_APP_DEBUG === 'true') {
            console.log('Datos del usuario en LoginButton:', userData);
        }
        setShowLoginModal(false);
        // Redirigir según el rol del usuario después del login exitoso
        if (userData?.rol_nombre === 'admin' || userData?.rol === 'admin') {
            navigate('/admin');
        } else {
            navigate('/propiedades');
        }
    };

    return (
        <>
            <div className="login-button-container">
                <button 
                    className={`login-button ${buttonClassName}`}
                    onClick={() => setShowLoginModal(true)}
                    aria-label="Iniciar sesión"
                    {...props}
                >
                    <FaUser className={`login-button-icon ${iconClassName}`} />
                </button>
            </div>
            <Modal 
                isOpen={showLoginModal} 
                onClose={() => setShowLoginModal(false)}
                formType="login"
            >
                <LoginForm 
                    onSuccess={handleLoginSuccess}
                    isModal={true}
                />
            </Modal>
        </>
    );
};

export default LoginButton; 