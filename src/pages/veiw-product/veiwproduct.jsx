import React from "react";
import "./ViewProduct.css";
import {useLocation, useNavigate} from "react-router"

const ViewProduct = () => {

  const { state } = useLocation();
  const navigate = useNavigate();
  const product = state?.product


  if (!product) {
    return <h2 style={{ textAlign: "center", marginTop: "50px" }}>Product Not Found 😔</h2>;
  }

  const AddToCart = () => {
    const exsitingCart = JSON.parse(localStorage.getItem("cartData")) || [];

  const alreadyExitingCard = exsitingCart.some((item) => item.id === product.id)

  if (!alreadyExitingCard) {
    const updatedCart = [...exsitingCart , product]
    localStorage.setItem("cartData", JSON.stringify(updatedCart))
    alert("Add To Cart success")
  } else {
    alert("Already Add To Cart")
     navigate("/addtocard")
  }

  navigate("/addtocard")
  }

  return (
    <section className="product-page">
      <div className="product-container">
        {/* Left Image */}
        <div className="product-image">
          <img src={product.image} alt={product.title} />
        </div>

        {/* Right Side */}
        <div className="product-details">
          <h1 className="product-title">{product.title}</h1>
          <p className="product-description">{product.description}</p>

          <div className="product-price">${product.price}</div>

          <div className="section">
            <h3>Category</h3>
            <p>{product.category}</p>
          </div>

          <button className="add-to-cart" onClick={AddToCart}>Add to Cart</button>
        </div>
      </div>
    </section>
  );
};

export default ViewProduct;
