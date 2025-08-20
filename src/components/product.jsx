import React, { useState } from 'react';
import './product.css';

const ProductList = () => {
  const products = [
    {
      id: 1,
      title: 'Wireless Headphones',
      price: 59.99,
      image: 'https://via.placeholder.com/150',
    },
    {
      id: 2,
      title: 'Smart Watch',
      price: 99.99,
      image: 'https://via.placeholder.com/150',
    },
    {
      id: 3,
      title: 'Bluetooth Speaker',
      price: 29.99,
      image: 'https://via.placeholder.com/150',
    },
  ];

  const [quantities, setQuantities] = useState({});

  const increment = (id) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  const decrement = (id) => {
    setQuantities((prev) => {
      const newQty = Math.max((prev[id] || 0) - 1, 0);
      return { ...prev, [id]: newQty };
    });
  };

  return (
    <div className="product-list-container">
      <h2>Products</h2>
      <div className="product-grid">
        {products.map(({ id, title, price, image }) => (
          <div key={id} className="product-card">
            <img src={image} alt={title} className="product-image" />
            <h3 className="product-title">{title}</h3>
            <p className="product-price">${price}</p>

            {quantities[id] > 0 ? (
              <div className="quantity-controls">
                <button onClick={() => decrement(id)} className="qty-btn">−</button>
                <span className="qty-count">{quantities[id]}</span>
                <button onClick={() => increment(id)} className="qty-btn">+</button>
              </div>
            ) : (
              <button className="add-to-cart-btn" onClick={() => increment(id)}>
                Add to Cart
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
