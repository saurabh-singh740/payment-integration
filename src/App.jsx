import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
import PaymentButton from "./Paymentbutton";

const App = () => {
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/products/getitem")
      .then((response) => {
        setProduct(response.data.product);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="container">
      {product ? (
        <div className="card">
          <img
            src={product.Image}
            alt={product.title}
            className="product-image"
          />
          <div className="card-content">
            <h2 className="product-title">{product.title}</h2>
            <p className="product-description">{product.description}</p>

            {/* ✅ Correct price */}
            <p className="product-price">
              ₹ {(product.price.amount/100).toLocaleString()}
            </p>

          

            {/* ✅ Razorpay button */}
            <PaymentButton />
          </div>
        </div>
      ) : (
        <p className="loading">Loading product...</p>
      )}
    </div>
  );
};

export default App;
