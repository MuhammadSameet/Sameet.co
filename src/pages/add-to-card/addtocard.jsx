import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import "./addtocard.css";

const AddToCard = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);

  const removeFromCart = (id) => {
    const updatedCart = cartItems.filter((item) => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem("cartData", JSON.stringify(updatedCart));
  };

  const handleCheckout = () => {
    const checkOutData = {
      cartItems,
      totalAmount,
    };
    localStorage.setItem("cartData", JSON.stringify(checkOutData));
    navigate("/checkout");
  };

  useEffect(() => {
    const storedDataRaw = localStorage.getItem("cartData");
    let storedData = [];

    try {
      storedData = JSON.parse(storedDataRaw);
    } catch (e) {
      storedData = [];
    }

    // If storedData is object with cartItems key, use it
    if (storedData && typeof storedData === "object" && !Array.isArray(storedData)) {
      storedData = storedData.cartItems || [];
    }

    if (!Array.isArray(storedData)) {
      storedData = [];
    }

    setCartItems(storedData);

    const sumTotalAmount = storedData.reduce((sum, item) => sum + (item.price || 0), 0);
    setTotalAmount(sumTotalAmount);
  }, []);

  return (
    <section className="cart-section">
      <h2>🛍️ Your Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <p className="empty">No items in cart.</p>
      ) : (
        <>
          <div className="cart-grid">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-card">
                <img src={item.image} alt={item.title} />
                <div className="cart-info">
                  <h3>{item.title}</h3>
                  <p className="price">${item.price.toFixed(2)}</p>
                  <button onClick={() => removeFromCart(item.id)}>Remove</button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-total">
            <h3>Total Amount:</h3>
            <p>${totalAmount.toFixed(2)}</p>

            <button className="checkout-btn" onClick={handleCheckout}>
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </section>
  );
};

export default AddToCard;
