import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h1>Welcome to InternPro</h1>
      <p>Your gateway to amazing internship opportunities</p>
      {!user ? (
        <div style={{ marginTop: '30px' }}>
          <Link to="/login" style={{ padding: '10px 20px', background: '#007bff', color: 'white', textDecoration: 'none', marginRight: '10px' }}>
            Login
          </Link>
          <Link to="/register" style={{ padding: '10px 20px', background: '#28a745', color: 'white', textDecoration: 'none' }}>
            Register
          </Link>
        </div>
      ) : (
        <div style={{ marginTop: '30px' }}>
          <Link to="/internships" style={{ padding: '10px 20px', background: '#007bff', color: 'white', textDecoration: 'none' }}>
            Browse Internships
          </Link>
        </div>
      )}
    </div>
  );
};

export default Home;
