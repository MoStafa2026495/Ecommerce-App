'use client'
import React, { useEffect } from 'react';

// Define the valid toast types
export type ToastType = 'success' | 'error' | 'info' | 'warning';

// Define the props interface
export interface ToastProps {
  message: string;
  type?: ToastType;
  show: boolean;
  onClose: () => void;
  duration?: number;
}

// Default props
const defaultProps = {
  type: 'info' as ToastType,
  duration: 3000
};

const Toast: React.FC<ToastProps> = (props) => {
  // Destructure with defaults
  const { 
    message, 
    type = defaultProps.type, 
    show, 
    onClose, 
    duration = defaultProps.duration 
  } = props;
  useEffect(() => {
    if (show && duration > 0) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      
      return () => clearTimeout(timer);
    }
  }, [show, duration, onClose]);

  if (!show) return null;

  const typeStyles = {
    success: 'bg-success text-white',
    error: 'bg-danger text-white',
    warning: 'bg-warning text-dark',
    info: 'bg-info text-white'
  };

  return (
    <div 
      className="position-fixed bottom-0 end-0 m-3" 
      style={{ 
        zIndex: 9999,
        maxWidth: '350px',
        width: '100%',
        transition: 'opacity 0.3s ease-in-out',
        opacity: show ? 1 : 0,
        pointerEvents: show ? 'auto' : 'none'
      }}
    >
      <div className={`toast show ${typeStyles[type]} shadow-lg`} role="alert">
        <div className="d-flex justify-content-between align-items-center">
          <div className="toast-body d-flex align-items-center">
            <i className={`fas ${
              type === 'success' ? 'fa-check-circle' :
              type === 'error' ? 'fa-exclamation-circle' :
              type === 'warning' ? 'fa-exclamation-triangle' : 'fa-info-circle'
            } me-2`}></i>
            {message}
          </div>
          <button 
            type="button" 
            className="btn-close btn-close-white me-2" 
            onClick={onClose}
            aria-label="Close"
            style={{ flexShrink: 0 }}
          />
        </div>
      </div>
    </div>
  );
}

export default Toast;
