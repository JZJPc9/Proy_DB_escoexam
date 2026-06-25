import React from 'react';

const Input = ({ label, type = 'text', value, onChange, placeholder, required = false }) => {
  return (
    <div style={{ marginBottom: '1.5rem', textAlign: 'left', width: '100%' }}>
      <label style={{
        display: 'block',
        marginBottom: '0.5rem',
        color: 'var(--escom-blue-dark)',
        fontWeight: '600',
        fontSize: '0.9rem'
      }}>
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        style={{
          width: '100%',
          padding: '0.75rem',
          borderRadius: '6px',
          border: '1px solid #ccc',
          fontSize: '1rem',
          outline: 'none',
          transition: 'border-color 0.2s',
          boxSizing: 'border-box'
        }}
        onFocus={(e) => e.target.style.borderColor = 'var(--escom-blue-main)'}
        onBlur={(e) => e.target.style.borderColor = '#ccc'}
      />
    </div>
  );
};

export default Input;
