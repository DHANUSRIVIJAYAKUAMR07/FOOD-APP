import React, { useState } from 'react';
import { topChains } from '../data/restaurants';
import s from '../styles/styles';

const VISIBLE = 5;

function TopChains() {
  const [chainOffset, setChainOffset] = useState(0);

  return (
    <div>
      <div style={s.sectionHeader}>
        <h2 style={{ margin: 0, fontSize: 22, fontWeight: 700 }}>
          Top restaurant chains in Noida
        </h2>
        <div style={s.arrowsRow}>
          <button
            style={s.arrowBtn}
            onClick={() => setChainOffset((p) => Math.max(0, p - 1))}
          >
            ‹
          </button>
          <button
            style={s.arrowBtn}
            onClick={() =>
              setChainOffset((p) => Math.min(topChains.length - VISIBLE, p + 1))
            }
          >
            ›
          </button>
        </div>
      </div>
      <hr style={s.divider} />
      <div style={s.chainsWrapper}>
        <div style={{ display: 'flex', gap: 24, flex: 1, overflow: 'hidden' }}>
          {topChains.slice(chainOffset, chainOffset + VISIBLE).map((c) => (
            <div key={c.id} style={s.chainCard}>
              <img src={c.img} alt={c.name} style={s.chainImg} />
              <p style={s.chainName}>{c.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TopChains;
