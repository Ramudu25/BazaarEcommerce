import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import "./smartphone.css";
import { MyContext } from "../Home/Home";
import { useNavigate } from "react-router-dom";
import { Carttext } from "../Cartcontext/Cartcontect";

const Smarphone = () => {
  const [topDeals, setTopDeals] = useState([]);
  const { catregoryid } = useContext(MyContext);
  const { addToCart, getCartItem, increment, decrement } = useContext(Carttext);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get(`http://localhost:6664/topdeals`);
      setTopDeals(response.data);
    };
    fetchData();
  }, [catregoryid]);

  return (
    <>
      <h3 className="section-title">🎊 Top Deals 🎊</h3>
      <div className="cards_container">
        {topDeals.map((item) => {
          const tableName = item.table_name || "products"; // dynamic table name
          const cartItem = getCartItem(item.product_id, tableName);

          return (
            <div className="cards" key={item.product_id}>
              <img
                src={item.image_url}
                alt={item.product_name}
                onClick={() =>
                  navigate(`/singleproduct/${tableName}/${item.product_id}`)
                }
              />
              <h3 className="product-name">{item.product_name}</h3>
              <div className="price-rating">
                <span className="price">Rs: {item.price}</span>
                <span className="rating">
                  {"".padStart(Math.floor(item.rating), "⭐")}
                  {item.rating}
                </span>
              </div>

              {/* Add to cart or quantity control */}
              {cartItem ? (
                <div className="quantity-control">
                  <button onClick={() => decrement(cartItem)} className="decrease">-</button>
                  <span>{cartItem.quantity}</span>
                  <button onClick={() => increment(cartItem)} className="increase">+</button>
                </div>
              ) : (
                <button
                  className="add-to-cart-btn"
                  onClick={() => addToCart(item.product_id, tableName)}
                >
                  ADD TO CART
                </button>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Smarphone;
