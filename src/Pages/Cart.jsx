import React from 'react';
import './Cart.css';

function Cart({ cart, removeFromCart, updateQuantity }) {
  const cartItems = cart.reduce((acc, item) => {
    const existingItem = acc.find((i) => i.id === item.id);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      acc.push({ ...item, quantity: 1 });
    }
    return acc;
  }, []);

  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-container">
      <h2 className="cart-title">Shopping Cart</h2>
      {cart.length === 0 ? (
        <p className="cart-empty">Your cart is empty.</p>
      ) : (
        <>
          <ul className="cart-list">
            {cartItems.map((item) => (
              <li key={item.id} className="cart-item">
                <img src={item.image} alt={item.title} />
                <div className="cart-item-details">
                  <p className="cart-item-title">{item.title}</p>
                  <p className="cart-item-price">${item.price}</p>
                  <div className="cart-item-quantity">
                    <span>Quantity: {item.quantity}</span>
                    {/* Add buttons to update quantity and remove item */}
                    {/* These would call updateQuantity and removeFromCart */}
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="cart-total">
            <span className="cart-total-label">Total:</span>
            <span className="cart-total-amount">${total.toFixed(2)}</span>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
