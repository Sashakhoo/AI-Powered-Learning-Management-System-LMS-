import React, { useState } from 'react';

function CourseToggle() {
  const [isVisible, setIsVisible] = useState(false);

  const toggleDescription = () => {
    setIsVisible(!isVisible);
  };

  return (
    <div style={{ 
      padding: '20px', 
      backgroundColor: '#f8f9fa', 
      borderRadius: '10px',
      boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{ color: '#1a73e8' }}>React Fundamentals Course</h2>
      <button 
        onClick={toggleDescription}
        style={{
          padding: '10px 20px',
          backgroundColor: '#1a73e8',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          marginTop: '10px'
        }}
      >
        {isVisible ? 'Hide Description' : 'Show Description'}
      </button>
      
      {isVisible && (
        <p style={{ 
          marginTop: '15px', 
          padding: '15px',
          backgroundColor: 'white',
          borderRadius: '5px',
          borderLeft: '4px solid #1a73e8'
        }}>
          This course covers React fundamentals including components, JSX, and props.
        </p>
      )}
    </div>
  );
}

export default CourseToggle;