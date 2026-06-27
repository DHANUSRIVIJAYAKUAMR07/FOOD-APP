import React from 'react';
import s from '../styles/styles';

function Logo({ onClick }) {
  return (
    <div style={s.logo} onClick={onClick}>
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <rect x="4" y="4" width="40" height="40" rx="8" stroke="#222" strokeWidth="2" fill="none" />
        <ellipse cx="24" cy="30" rx="12" ry="4" stroke="#222" strokeWidth="2" fill="none" />
        <path d="M12 26 Q24 16 36 26" stroke="#222" strokeWidth="2" fill="none" />
        <rect x="18" y="12" width="12" height="4" rx="2" stroke="#222" strokeWidth="2" fill="none" />
        <line x1="24" y1="16" x2="24" y2="22" stroke="#222" strokeWidth="2" />
      </svg>
    </div>
  );
}

export default Logo;
