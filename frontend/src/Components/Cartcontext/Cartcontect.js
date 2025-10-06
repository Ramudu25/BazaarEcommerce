import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

// Create context
export const Carttext = createContext();

const CarttextProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const baseURL = "http://localhost:6664";

  function getCookie(name) {
    const cookies = document.cookie.split("; ");
    for (let cookie of cookies) {
      const [key, value] = cookie.split("=");
      if (key === name) return value;
    }
    return null;
  }
  const fetchData = async () => {
    try {
      const token = localStorage.getItem("token") || getCookie("token");

      // const tokens = getCookie("token");
      const response = await axios.get(`${baseURL}/cart`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setCart(response.data);
      // fetchData();
    } catch (err) {
      console.error("Cart fetch error:", err);
    }
  };

  useEffect(() => {
    // Only fetch cart if token exists (user is logged in)
    const token =
      localStorage.getItem("token") ||
      (typeof document !== "undefined" &&
        document.cookie.split("; ").find((row) => row.startsWith("token=")));
    if (token) {
      fetchData();
    }
  }, []);

  // Add to cart or update quantity
  const addToCart = async (product_id, table_name, quantity = 1) => {
    try {
      const token = localStorage.getItem("token") || getCookie("token");
      await axios.post(
        `${baseURL}/cart`,
        { table_name, product_id, quantity },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      fetchData(); // Refresh cart after adding
    } catch (err) {
      console.error("Add to cart error:", err);
    }
  };

  // Increment quantity by 1
  const increment = (cartItem) => {
    if (!cartItem) return;
    addToCart(cartItem.product_id, cartItem.table_name, 1);
  };

  // Decrement quantity by 1, remove if quantity <= 1
  const decrement = async (cartItem) => {
    if (!cartItem) return;
    if (cartItem.quantity > 1) {
      await addToCart(cartItem.product_id, cartItem.table_name, -1);
    } else {
      await removeFromCart(cartItem.cart_id);
    }
    fetchData();
  };

  // Remove item completely from cart
  const removeFromCart = async (cart_id) => {
    try {
      await axios.delete(`${baseURL}/cart/${cart_id}`);
      fetchData();
    } catch (err) {
      console.error("Remove from cart error:", err);
    }
  };

  // Get cart item by product id & table name
  const getCartItem = (product_id, table_name) => {
    return cart.find(
      (item) => item.product_id === product_id && item.table_name === table_name
    );
  };

  return (
    <Carttext.Provider
      value={{
        cart,
        fetchData,
        addToCart,
        increment,
        decrement,
        removeFromCart,
        getCartItem,
      }}
    >
      {children}
    </Carttext.Provider>
  );
};

export default CarttextProvider;
