import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import "./checkout.css";

const Checkout = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);

  const [userData, setUserData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zip: "",
  });

  useEffect(() => {
    const storedDataRaw = localStorage.getItem("cartData");
    let storedData = [];

    try {
      storedData = JSON.parse(storedDataRaw);
    } catch (e) {
      storedData = [];
    }

    if (storedData && typeof storedData === "object" && !Array.isArray(storedData)) {
      storedData = storedData.cartItems || [];
    }

    if (!Array.isArray(storedData)) {
      storedData = [];
    }

    setCartItems(storedData);

    const total = storedData.reduce((acc, item) => acc + (item.price || 0), 0);
    setTotalAmount(total);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData({ ...userData, [name]: value });
  };

  const handlePurchase = () => {
    if (
      !userData.firstName ||
      !userData.lastName ||
      !userData.email ||
      !userData.phone ||
      !userData.address ||
      !userData.city ||
      !userData.zip
    ) {
      alert("⚠️ Please fill all the details!");
      return;
    }

    const orderDetails = {
      user: userData,
      items: cartItems,
      totalAmount,
      date: new Date().toLocaleString(),
    };

    // Save the order confirmation separately if needed
    localStorage.setItem("orderDetails", JSON.stringify(orderDetails));
    // Clear cart
    localStorage.removeItem("cartData");

    setCartItems([]);
    setTotalAmount(0);

    alert("✅ Order placed successfully!");
    navigate("/");
  };

  return (
    <section className="checkout-section">
      <h1 className="main-heading">🛍️ Complete Your Order</h1>
      <div className="checkout-container">
        {/* Left Side - Orders */}
        <div className="order-summary">
          <h2>Your Order</h2>
          {cartItems.length === 0 ? (
            <p>No items in your cart.</p>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="order-item">
                <img src={item.image} alt={item.title} />
                <div>
                  <h4>{item.title}</h4>
                  <p>Quantity: 1</p>
                  <p className="price">${item.price.toFixed(2)}</p>
                </div>
              </div>
            ))
          )}
          <div className="order-total">
            <h3>Total Amount</h3>
            <p>${totalAmount.toFixed(2)}</p>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="checkout-form">
          <h2>Customer Details</h2>

          <h3>Personal Info</h3>
          <div className="form-row">
            <input type="text" name="firstName" placeholder="First Name" onChange={handleChange} />
            <input type="text" name="lastName" placeholder="Last Name" onChange={handleChange} />
          </div>

          <div className="form-row">
            <input type="email" name="email" placeholder="Email" onChange={handleChange} />
            <input type="text" name="phone" placeholder="Phone No." onChange={handleChange} />
          </div>

          <h3>Shipping Address</h3>
          <div className="form-row">
            <input type="text" name="address" placeholder="Address Line" onChange={handleChange} />
            <input type="text" name="city" placeholder="City" onChange={handleChange} />
          </div>

          <div className="form-row">
            <input type="text" name="zip" placeholder="Zip Code" onChange={handleChange} />
          </div>

          <div className="checkout-buttons">
            <button className="cancel-btn" onClick={() => navigate("/cart")}>
              Cancel
            </button>
            <button className="purchase-btn" onClick={handlePurchase}>
              Place Order
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Checkout;
