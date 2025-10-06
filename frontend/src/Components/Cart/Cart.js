import React, { useEffect, useState } from "react";
import axios from "axios";
import "./cart.css";
import Navbar from "../Navbar/Navbar";

const Cart = () => {
  const [cart, setCart] = useState([]);
  const totalBill = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  function getCookie(name) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(";").shift();
}


  useEffect(() => {
    const fetchData = async () => {
      try {
        let token = localStorage.getItem("token");
        if (!token) token = getCookie("token");
        if (!token) {
          console.log("No token found, user not logged in");
          return;
        }
        const response = await axios.get("http://localhost:6664/cart", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        console.log("24", token);
        const responsedata = response.data;
        console.log("13", responsedata);
        setCart(responsedata);
      } catch (error) {
        console.log("error fetching cart", error);
      }
    };

    fetchData();
  }, []);

  const handleDelete = (id) => {
    axios
      .delete(`http://localhost:6664/cart/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then(() => setCart(cart.filter((item) => item.cart_id !== id)))
      .catch((err) => console.log(err));
  };

  const handleQuantity = (id, action) => {
    setCart((prev) =>
      prev.flatMap((item) => {
        if (item.cart_id === id) {
          let newQty = action === "inc" ? item.quantity + 1 : item.quantity - 1;
          if (newQty <= 0) {
            // Call delete API
            axios.delete(`http://localhost:6664/cart/${id}`, {
              headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
              },
            });
            return []; // remove from cart state
          }
          return [{ ...item, quantity: newQty }];
        }
        return [item];
      })
    );
  };
  console.log("51 crt", cart);

  return (
    <>
      <Navbar />
      <div className="cart-container">
        <h2 className="cart-title">Shopping Cart</h2>

        {cart.map((item) => (
          <div key={item.cart_id} className="cart-item">
            <img
              src={item.image_url}
              alt={item.name}
              className="cart-item-img"
            />

            <div className="cart-item-details">
              <h3>{item.name}</h3>
              <p className="stock-status">In stock</p>
              <p className="cart-item-meta">
                <strong>product Name:</strong> {item.product_name} <br />
              </p>

              <div className="cart-actions">
                <div className="quantity-control">
                  <button
                    onClick={() => handleQuantity(item.cart_id, "dec")}
                    className="increase"
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() => handleQuantity(item.cart_id, "inc")}
                    className="decrease"
                  >
                    +
                  </button>
                </div>

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(item.cart_id)}
                >
                  Delete
                </button>
                <button className="save-btn">Save for later</button>
              </div>
            </div>

            <div className="cart-item-price">
              <span className="current-price">
                ₹{item.price * item.quantity}
              </span>
              <span className="old-price">₹399</span>
              <span className="discount">-20%</span>
            </div>
          </div>
        ))}

        {/* Cart Total Section */}
        {cart.length > 0 && (
          <div className="cart-summary">
            <h3>Price Details</h3>
            <div className="summary-row">
              <span>Items ({cart.length})</span>
              <span>₹{totalBill}</span>
            </div>
            <div className="summary-row total">
              <span>Total Amount</span>
              <span>₹{totalBill}</span>
            </div>
            <button className="checkout-btn">Proceed to Checkout</button>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;
