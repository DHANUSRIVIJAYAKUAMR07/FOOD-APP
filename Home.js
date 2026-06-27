import React from 'react';
import TopChains from '../components/TopChains';
import Footer from '../components/Footer';
import { restaurants } from '../data/restaurants';
import s from '../styles/styles';

function Home() {
  return (
    <div style={s.body}>
      {/* Top Chains Carousel */}
      <TopChains />

      {/* Restaurant Grid */}
      <div style={s.sectionHeader}>
        <h2 style={{ margin: 0, fontSize: 22, fontWeight: 700 }}>
          Restaurants with online food delivery in Noida
        </h2>
      </div>
      <hr style={s.divider} />
      <div style={s.grid}>
        {restaurants.map((r) => (
          <div key={r.id} style={s.restCard}>
            <img src={r.img} alt={r.name} style={s.restImg} />
            <p style={s.restName}>{r.name}</p>
            <p style={s.restTags}>{r.tags}</p>
            <p style={s.restPrice}>{r.price}</p>
            <hr style={{ border: 'none', borderTop: '1px solid #eee', margin: '8px 0' }} />
            <div style={s.restMeta}>
              <span style={s.ratingBadge}>{r.rating} Rating</span>
              <span style={s.timeText}>{r.time}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Home;
