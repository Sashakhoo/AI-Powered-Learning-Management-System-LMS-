import React from 'react';
import Login from './components/LMSComponents/Login';
import CourseRecommender from './components/LMSComponents/CourseRecommender';
import PasswordStrength from './components/LMSComponents/PasswordStrength';
import CourseToggle from './components/LMSComponents/CourseToggle';

function App() {
  return (
    <div style={{ 
      fontFamily: "'Segoe UI', sans-serif", 
      padding: '20px',
      backgroundColor: '#e8eaf6',
      minHeight: '100vh'
    }}>
      <h1 style={{ color: '#1a73e8', textAlign: 'center' }}>
        🎓 AI-Powered LMS: React Components Practice
      </h1>
      
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <Login />
        <hr style={{ margin: '30px 0' }} />
        <CourseRecommender />
        <hr style={{ margin: '30px 0' }} />
        <PasswordStrength />
        <hr style={{ margin: '30px 0' }} />
        <CourseToggle />
      </div>
    </div>
  );
}

export default App;