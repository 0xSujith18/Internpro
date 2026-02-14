import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav style={{ background: '#333', padding: '15px', color: 'white' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none', fontSize: '20px', fontWeight: 'bold' }}>
          InternPro
        </Link>
        <div>
          <Link to="/internships" style={{ color: 'white', textDecoration: 'none', marginRight: '20px' }}>
            Internships
          </Link>
          {user ? (
            <>
              <Link to="/dashboard" style={{ color: 'white', textDecoration: 'none', marginRight: '20px' }}>
                Dashboard
              </Link>
              {user.role === 'admin' && (
                <Link to="/admin" style={{ color: 'white', textDecoration: 'none', marginRight: '20px' }}>
                  Admin
                </Link>
              )}
              <span style={{ marginRight: '20px' }}>Hi, {user.name}</span>
              <button onClick={logout} style={{ background: '#dc3545', color: 'white', border: 'none', padding: '5px 15px' }}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={{ color: 'white', textDecoration: 'none', marginRight: '20px' }}>
                Login
              </Link>
              <Link to="/register" style={{ color: 'white', textDecoration: 'none' }}>
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
