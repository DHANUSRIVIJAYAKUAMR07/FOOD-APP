import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Logo from './Logo';
import s from '../styles/styles';

function Navbar({ cartCount }) {
  const navigate = useNavigate();
  const location = useLocation();
  const path = location.pathname;

  return (
    <nav style={s.nav}>
      <Logo onClick={() => navigate('/')} />
      <div style={s.navLinks}>
        <span style={s.navLink(path === '/')} onClick={() => navigate('/')}>
          Home
        </span>
        <span style={s.navLink(path === '/help')} onClick={() => navigate('/help')}>
          Help
        </span>
        <span style={s.navLink(path === '/search')} onClick={() => navigate('/search')}>
          Search{' '}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </span>
        <span style={s.navLink(path === '/cart')} onClick={() => navigate('/cart')}>
          Cart{' '}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <rect x="3" y="3" width="18" height="18" rx="2" />
          </svg>
          {cartCount > 0 && (
            <span
              style={{
                background: '#fc8019',
                color: '#fff',
                borderRadius: '50%',
                fontSize: 11,
                width: 18,
                height: 18,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginLeft: -4,
              }}
            >
              {cartCount}
            </span>
          )}
        </span>
      </div>
    </nav>
  );
}

export default Navbar;
