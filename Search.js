import React, { useState } from 'react';
import { restaurants } from '../data/restaurants';
import s from '../styles/styles';

function Search() {
  const [query, setQuery] = useState("");

  const filtered = query.trim()
    ? restaurants.filter(
        (r) =>
          r.name.toLowerCase().includes(query.toLowerCase()) ||
          r.tags.toLowerCase().includes(query.toLowerCase())
      )
    : restaurants;

  return (
    <div style={s.searchPage}>
      <div style={s.searchInputWrap}>
        <input
          autoFocus
          style={s.searchInput}
          placeholder=""
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <span style={s.searchIcon}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </span>
      </div>
      {filtered.map((r) => (
        <div key={r.id} style={s.searchResult}>
          <img src={r.img} alt={r.name} style={s.searchThumb} />
          <span style={s.searchName}>{r.name}</span>
        </div>
      ))}
    </div>
  );
}

export default Search;
