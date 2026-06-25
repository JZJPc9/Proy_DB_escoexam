import React from 'react';

const Button = ({ children, onClick, type = 'button', variant = 'primary', fullWidth = false, disabled = false }) => {
  const styles = {
    padding: '0.75rem 1.5rem',
    borderRadius: '6px',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'all 0.2s',
    border: 'none',
    width: fullWidth ? '100%' : 'auto',
    opacity: disabled ? '0.6' : '1',
  };

  const variantStyles = {
    primary: {
      backgroundColor: 'var(--escom-blue-dark)',
      color: 'white',
    },
    secondary: {
      backgroundColor: 'white',
      color: 'var(--escom-blue-dark)',
      border: '2px solid var(--escom-blue-dark)',
    }
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{ ...styles, ...variantStyles[variant] }}
      onMouseEnter={(e) => {
        if (!disabled) {
          e.target.style.filter = 'brightness(1.2)';
        }
      }}
      onMouseLeave={(e) => {
        e.target.style.filter = 'brightness(1)';
      }}
    >
      {children}
    </button>
  );
};

export default Button;
