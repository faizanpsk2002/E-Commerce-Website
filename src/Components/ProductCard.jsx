import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';

function ProductCard({ product, addToCart }) {
  const handleAddToCart = (e) => {
    // Prevent the click from navigating to the product details page
    e.preventDefault();
    addToCart(product);
    // You could add a more sophisticated notification here
    alert(`${product.title} has been added to the cart.`);
  };

  return (
    <Link to={`/product/${product.id}`} className="product-card-link">
      <div className="product-card">
        <img src={product.image} alt={product.title} className="product-card-image" />
        <div className="product-card-info">
          <h3 className="product-card-title">{product.title}</h3>
          <p className="product-card-price">${product.price.toFixed(2)}</p>
        </div>
        <button className="product-card-btn" onClick={handleAddToCart}>Add to Cart</button>
      </div>
    </Link>
  );
}

export default ProductCard;