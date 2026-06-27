import React from 'react';
import { useNavigate } from 'react-router-dom';
import s from '../styles/styles';

function StoveIllustration() {
  return (
    <svg width="220" height="220" viewBox="0 0 220 220" fill="none" style={{ marginBottom: 24 }}>
      {/* outer grid lines */}
      <rect x="30" y="20" width="160" height="160" fill="none" stroke="#ccc" strokeWidth="1" />
      <line x1="110" y1="20" x2="110" y2="180" stroke="#ccc" strokeWidth="1" />
      <line x1="30" y1="100" x2="190" y2="100" stroke="#ccc" strokeWidth="1" />
      {/* hood */}
      <rect x="65" y="25" width="90" height="30" rx="2" fill="#d0d0d0" />
      <rect x="75" y="33" width="10" height="10" rx="2" fill="#bbb" />
      <rect x="90" y="35" width="40" height="6" rx="1" fill="#bbb" />
      {/* chimney */}
      <rect x="98" y="10" width="24" height="18" rx="2" fill="#c8c8c8" />
      {/* stove body */}
      <rect x="50" y="115" width="120" height="50" rx="4" fill="#d8d8d8" />
      {/* burner flames */}
      {[70, 90, 110, 130, 150].map((x, i) => (
        <polygon key={i} points={`${x},115 ${x - 5},125 ${x + 5},125`} fill="#bbb" />
      ))}
      {/* pan */}
      <ellipse cx="110" cy="115" rx="45" ry="12" fill="#c0c0c0" />
      <ellipse cx="110" cy="110" rx="40" ry="10" fill="#d5d5d5" />
      {/* food dots */}
      {[95, 110, 125].map((x, i) => (
        <circle key={i} cx={x} cy="108" r="5" fill="#b0b0b0" />
      ))}
      {/* spoon */}
      <line x1="140" y1="90" x2="155" y2="115" stroke="#aaa" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="140" cy="88" rx="8" ry="5" fill="#aaa" />
      {/* pan handle */}
      <rect x="155" y="106" width="30" height="8" rx="4" fill="#b0b0b0" />
    </svg>
  );
}

function Cart() {
  const navigate = useNavigate();

  return (
    <div style={s.cartPage}>
      <StoveIllustration />
      <div style={s.emptyCartTitle}>Your Cart is empty</div>
      <div style={s.emptyCartSub}>You can go to home page to view more restaurants</div>
      <button style={s.ctaBtn} onClick={() => navigate('/')}>
        See restaurants near you
      </button>
    </div>
  );
}

export default Cart;
