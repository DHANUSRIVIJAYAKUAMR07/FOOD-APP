import React from 'react';

const styles = {
  card: {
    cursor: 'pointer',
    borderRadius: 8,
    overflow: 'hidden',
  },
  img: {
    width: '100%',
    height: 200,
    objectFit: 'cover',
    display: 'block',
    borderRadius: 8,
  },
  name: {
    fontSize: 17,
    fontWeight: 700,
    marginTop: 10,
  },
  tags: {
    fontSize: 13,
    color: '#777',
    marginTop: 2,
  },
  price: {
    fontSize: 13,
    color: '#777',
    marginTop: 4,
  },
  divider: {
    border: 'none',
    borderTop: '1px solid #eee',
    margin: '8px 0',
  },
  meta: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  rating: {
    background: '#48c479',
    color: '#fff',
    fontSize: 13,
    fontWeight: 600,
    padding: '3px 10px',
    borderRadius: 4,
  },
  time: {
    fontSize: 13,
    color: '#555',
  },
  addBtn: {
    marginTop: 10,
    background: '#fc8019',
    color: '#fff',
    border: 'none',
    borderRadius: 6,
    padding: '8px 18px',
    fontSize: 14,
    fontWeight: 600,
    cursor: 'pointer',
    width: '100%',
  },
};

function RestaurantCard({ restaurant, addToCart }) {
  return (
    <div style={styles.card}>
      <img src={restaurant.img} alt={restaurant.name} style={styles.img} />
      <p style={styles.name}>{restaurant.name}</p>
      <p style={styles.tags}>{restaurant.tags}</p>
      <p style={styles.price}>{restaurant.price}</p>
      <hr style={styles.divider} />
      <div style={styles.meta}>
        <span style={styles.rating}>{restaurant.rating} Rating</span>
        <span style={styles.time}>{restaurant.time}</span>
      </div>
      {addToCart && (
        <button style={styles.addBtn} onClick={() => addToCart(restaurant)}>
          Add to Cart
        </button>
      )}
    </div>
  );
}

export default RestaurantCard;
