import React, { useState } from 'react';
import { faqData } from '../data/restaurants';
import s from '../styles/styles';

function Help() {
  const [openFaq, setOpenFaq] = useState({ "0-0": true });

  const toggle = (key) =>
    setOpenFaq((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div>
      <div style={s.helpBanner}>
        <div style={s.helpBannerTitle}>Help & Support</div>
        <div style={s.helpBannerSub}>Let's take a step ahead and help you better.</div>
      </div>
      <div style={s.helpContent}>
        <div style={s.helpCard}>
          {faqData.map((section, si) => (
            <div key={si} style={{ marginBottom: 32 }}>
              <div style={s.helpSection}>{section.section}</div>
              {section.items.map((item, ii) => {
                const key = `${si}-${ii}`;
                const isOpen = openFaq[key];
                return (
                  <div key={ii} style={s.faqItem}>
                    <div style={s.faqQ} onClick={() => toggle(key)}>
                      <span>{item.q}</span>
                      <span style={{ fontSize: 20, color: "#555" }}>
                        {isOpen ? "∧" : "∨"}
                      </span>
                    </div>
                    {isOpen && <div style={s.faqA}>{item.a}</div>}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Help;
