import React from 'react';
import s from '../styles/styles';

function Footer() {
  return (
    <footer style={s.footer}>
      <div>
        <div style={s.footerTitle}>Food</div>
      </div>
      <div>
        <div style={s.footerColTitle}>Company</div>
        {['About', 'Carrers', 'Team', 'Food One', 'Food Corporate'].map((l) => (
          <span key={l} style={s.footerLink}>{l}</span>
        ))}
      </div>
      <div>
        <div style={s.footerColTitle}>Contact us</div>
        {['Help & Support', 'Partner with us', 'Ride with us'].map((l) => (
          <span key={l} style={s.footerLink}>{l}</span>
        ))}
        <div style={{ ...s.footerColTitle, marginTop: 24 }}>Legal</div>
        {['Terms & Conditions', 'Cookie Policy', 'Privacy Policy'].map((l) => (
          <span key={l} style={s.footerLink}>{l}</span>
        ))}
      </div>
      <div>
        <div style={s.footerColTitle}>We deliver to:</div>
        {['Bangalore', 'Gurgaon', 'Hyderabad', 'Delhi', 'Mumbai', 'Pune'].map((l) => (
          <span key={l} style={s.footerLink}>{l}</span>
        ))}
      </div>
    </footer>
  );
}

export default Footer;
