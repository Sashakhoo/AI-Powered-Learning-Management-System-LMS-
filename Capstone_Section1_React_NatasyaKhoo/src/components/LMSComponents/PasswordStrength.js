import React, { useState } from 'react';

function PasswordStrength() {
  const [password, setPassword] = useState('');
  const [strengthMessage, setStrengthMessage] = useState('');

  const checkStrength = () => {
    // Check if password is shorter than 6 characters
    if (password.length < 6) {
      setStrengthMessage('❌ Weak password');
    } 
    // Check if password is 6+ characters and contains a number
    else if (password.length >= 6 && /\d/.test(password)) {
      setStrengthMessage('✅ Strong password');
    } 
    // Password is 6+ characters but no number
    else {
      setStrengthMessage('⚠️ Moderate password (add a number for strong)');
    }
  };

  return (
    <div style={{ 
      padding: '20px', 
      backgroundColor: '#f8f9fa', 
      borderRadius: '10px', 
      marginBottom: '20px',
      boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{ color: '#1a73e8' }}>Password Strength Checker</h2>
      <input 
        type="password" 
        placeholder="Enter your password" 
        value={password} 
        onChange={(e) => setPassword(e.target.value)} 
        style={{ 
          padding: '10px', 
          marginBottom: '10px', 
          display: 'block', 
          width: '100%',
          maxWidth: '300px',
          borderRadius: '5px',
          border: '1px solid #ccc'
        }} 
      />
      <button 
        onClick={checkStrength}
        style={{
          padding: '10px 20px',
          backgroundColor: '#1a73e8',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer'
        }}
      >
        Check Strength
      </button>
      {strengthMessage && (
        <p style={{ 
          marginTop: '15px', 
          fontWeight: 'bold',
          color: strengthMessage.includes('Strong') ? 'green' : 
                 strengthMessage.includes('Weak') ? 'red' : 'orange'
        }}>
          {strengthMessage}
        </p>
      )}
    </div>
  );
}

export default PasswordStrength;