import React, { useContext, useEffect, useState } from "react";
import { MyContext } from "../Home/Home";
import Categories from "../Categories/Categories";
import Navbar from "../Navbar/Navbar";
import axios from "axios";
import Footer from "../Footer/Footer";
import { useNavigate } from "react-router-dom";
import { Carttext } from "../Cartcontext/Cartcontect";
import "./selectedcategory.css"

const Selectedcategory = () => {
  const [topdeals, settopdeals] = useState([]);
  const [filteredDeals, setFilteredDeals] = useState([]);
  const [categoryid, setcategoryid] = useState({ id: "" });

  // filter states
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minRating, setMinRating] = useState("");

  const { addToCart, getCartItem, increment, decrement } = useContext(Carttext);
  const navigate = useNavigate();

  // fetch data
  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get(
        `http://localhost:6664/topdeals?category_id=${categoryid.id}`
      );
      settopdeals(response.data);
      setFilteredDeals(response.data); // default → show all
    };
    fetchData();
  }, [categoryid]);

  // apply filters
  const applyFilters = () => {
    let deals = [...topdeals];

    if (minPrice) deals = deals.filter((p) => p.price >= parseFloat(minPrice));
    if (maxPrice) deals = deals.filter((p) => p.price <= parseFloat(maxPrice));
    if (minRating) deals = deals.filter((p) => p.rating >= parseFloat(minRating));

    setFilteredDeals(deals);
  };

  const resetFilters = () => {
    setMinPrice("");
    setMaxPrice("");
    setMinRating(""); 
    setFilteredDeals(topdeals);
  };

  return (
    <MyContext.Provider value={{ categoryid, setcategoryid }}>
      <Navbar />
      <Categories />

      <h3 className="section-title">🎊🎊Great Deals 🎊🎊</h3>

      <div className="bothsectioncontainer">
      <div  className="left_side_filter">
        <h4>Filter</h4>
        <div className="minpricebox">
          <label>Min Price: </label>
          <input
            type="number"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />
        </div>
        <div className="maxpricebox">
          <label>Max Price: </label>
          <input
            type="number"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </div>
        <div className="ratingbox">
          <label>Min Rating: </label>
          <select
            value={minRating}
            onChange={(e) => setMinRating(e.target.value)}
          >
            <option value="">Any</option>
            {[1, 2, 3, 4, 5].map((r) => (
              <option key={r} value={r}>
               Above  {"".padStart(Math.floor(r), "⭐")}
              </option>
            ))}
          </select>
        </div>
        <button onClick={applyFilters} className="apply_btn">Apply</button>
        <button onClick={resetFilters} className="reset_btn">Reset</button>
      </div>

     
      <div className="cards_container selectedcategoryscard">
        {filteredDeals.length > 0 ? (
          filteredDeals.map((item) => {
            const tableName = item.table_name || "products";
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
                  <span className="price">Rs:{item.price}</span>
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
          })
        ) : (
          <p style={{ margin: "20px" }}>No products match your filters.</p>
        )}
      </div>
      </div>

      <Footer />
    </MyContext.Provider>
  );
};

export default Selectedcategory;
