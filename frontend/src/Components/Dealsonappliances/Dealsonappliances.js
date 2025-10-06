import { useContext, useEffect, useState } from "react";
import axios from "axios";
import "./dealsonappliances.css";
import { MyContext } from "../Home/Home";
import { useNavigate } from "react-router-dom";
import { Carttext } from "../Cartcontext/Cartcontect";


const Dealsonappliances = () => {
  const { addToCart, getCartItem, increment, decrement } = useContext(Carttext);
  const [topdeals, settopdeals] = useState([]);

 const {catregoryid}= useContext(MyContext)
  const navigate=useNavigate()

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get(
        `http://localhost:6664/dealsonappliances`
      );

      const responseData = response.data;
      // console.log("27",responseData)
      settopdeals(responseData);
    };
    fetchData();
  }, [catregoryid]);

  return (
    <div className="deals_container">
      <h3 className="section-title">🎊🎊Deals on Appliances 🎊🎊</h3>
      <div className="cards_container">
        {topdeals.map((item) => {
          const tableName = item.table_name || "appliance_deals";
            const cartItem = getCartItem(item.product_id, tableName);
          return (
            <div className="cards" key={item.product_id}>
              <img src={item.image_url} alt={item.product_name}  onClick={()=>navigate(`/singleproduct/appliance_deals/${item.deal_id}`)}/>
              <h3 className="product-description">{item.deal_description}</h3>
              <div className="price-rating">
                <span className="price oldprice">Rs:{item.deal_price}</span>
                <span className="discount">
                  {Math.floor((item.deal_price / 100) * 80)}
                </span>
              </div>
              {/* <button className="add-to-cart-btn" onClick={() => addToCart(item.product_id,tableName)}>ADD TO CART</button> */}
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
    </div>
  );
};

export default Dealsonappliances;
