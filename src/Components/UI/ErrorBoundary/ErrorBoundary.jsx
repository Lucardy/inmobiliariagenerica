import React from 'react';
import { FaExclamationTriangle, FaHome, FaRedo, FaEnvelope, FaBug } from 'react-icons/fa';
import Logger from '../../../utils/logger';
import { CONTACTO_INFO } from '../../../constants/contacto';
import './ErrorBoundary.css';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { 
      hasError: false,
      error: null,
      errorInfo: null,
      errorId: null
    };
  }

  static getDerivedStateFromError(error) {
    // Generar un ID único para el error
    const errorId = `ERR-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    return { 
      hasError: true,
      error,
      errorId
    };
  }

  componentDidCatch(error, errorInfo) {
    // Registrar el error usando Logger
    Logger.error('ErrorBoundary atrapó un error:', {
      error: error.toString(),
      errorInfo,
      errorId: this.state.errorId,
      stack: error.stack,
      componentStack: errorInfo.componentStack
    });

    // Guardar información del error en el estado
    this.setState({
      error,
      errorInfo
    });

    // En producción, aquí podrías enviar el error a un servicio de logging
    // Ejemplo: logErrorToService(error, errorInfo, this.state.errorId);
  }

  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
      errorId: null
    });
  };

  handleGoHome = () => {
    window.location.href = '/';
  };

  handleReload = () => {
    window.location.reload();
  };

  handleReportError = () => {
    const { error, errorInfo, errorId } = this.state;
    const errorMessage = `
Error ID: ${errorId}
Fecha: ${new Date().toISOString()}
Error: ${error?.toString() || 'Error desconocido'}
Stack: ${error?.stack || 'No disponible'}
Component Stack: ${errorInfo?.componentStack || 'No disponible'}
URL: ${window.location.href}
User Agent: ${navigator.userAgent}
    `.trim();

    // Crear enlace de email para reportar el error usando constantes de contacto
    const email = CONTACTO_INFO.EMAIL;
    const subject = encodeURIComponent(`Error en la aplicación - ${errorId}`);
    const body = encodeURIComponent(errorMessage);
    const mailtoLink = `mailto:${email}?subject=${subject}&body=${body}`;
    
    window.open(mailtoLink);
  };

  render() {
    if (this.state.hasError) {
      const { error, errorId } = this.state;
      const isDevelopment = import.meta.env.MODE === 'development';
      const isDebugEnabled = import.meta.env.VITE_APP_DEBUG === 'true';
      const showDetails = isDevelopment || isDebugEnabled;

      return (
        <div className="error-boundary">
          <div className="error-boundary-container">
            <div className="error-boundary-content">
              <div className="error-boundary-icon">
                <FaExclamationTriangle />
              </div>
              
              <h1 className="error-boundary-title">¡Oops! Algo salió mal</h1>
              
              <p className="error-boundary-message">
                Lo sentimos, ha ocurrido un error inesperado. Nuestro equipo ha sido notificado y está trabajando para solucionarlo.
              </p>

              {errorId && (
                <div className="error-boundary-id">
                  <span className="error-id-label">ID del error:</span>
                  <span className="error-id-value">{errorId}</span>
                </div>
              )}

              {showDetails && error && (
                <details className="error-boundary-details">
                  <summary className="error-details-summary">
                    <FaBug /> Detalles técnicos (solo visible en desarrollo)
                  </summary>
                  <div className="error-details-content">
                    <pre className="error-stack">
                      {error.toString()}
                      {error.stack && `\n\n${error.stack}`}
                    </pre>
                  </div>
                </details>
              )}

              <div className="error-boundary-actions">
                <button 
                  className="error-action-btn error-action-primary"
                  onClick={this.handleReload}
                  aria-label="Recargar página"
                >
                  <FaRedo />
                  Recargar Página
                </button>
                
                <button 
                  className="error-action-btn error-action-secondary"
                  onClick={this.handleGoHome}
                  aria-label="Volver al inicio"
                >
                  <FaHome />
                  Volver al Inicio
                </button>
                
                <button 
                  className="error-action-btn error-action-secondary"
                  onClick={this.handleReportError}
                  aria-label="Reportar error"
                >
                  <FaEnvelope />
                  Reportar Error
                </button>
              </div>

              <div className="error-boundary-help">
                <p>Si el problema persiste, por favor contáctanos:</p>
                <div className="error-contact-info">
                  <a href={`mailto:${CONTACTO_INFO.EMAIL}`} className="error-contact-link">
                    <FaEnvelope />
                    {CONTACTO_INFO.EMAIL}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;


