import React, { useContext, useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { Carttext } from "../Cartcontext/Cartcontect";
import axios from "axios";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";

const SearchResults = () => {
  const { addToCart, getCartItem, increment, decrement } = useContext(Carttext);
  const [results, setResults] = useState([]);
  const location = useLocation();
  const query = new URLSearchParams(location.search).get("query");

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const res = await axios.get(
          `http://localhost:6664/search?name=${query}`
        );
        setResults(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    if (query) fetchResults();
  }, [query]);

  return (
    <>
      <Navbar />
      <div style={{ padding: "20px" }}>
        <h2>Search results for "{query}"</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "20px",
          }}
        >
          {results.length > 0 ? (
            results.map((item) => {
              const cartItem = getCartItem(item.product_id, item.table_name);

              return (
                <div
                  key={`${item.table_name}-${item.product_id}`}
                  style={{ border: "1px solid #ccc", padding: "10px" }}
                >
                  <img
                    src={item.image_url}
                    alt={item.product_name}
                    style={{
                      width: "100%",
                      height: "150px",
                      objectFit: "contain",
                    }}
                  />
                  <h4>
                    {item.product_name.length >= 18
                      ? item.product_name.slice(0, 18) + "..."
                      : item.product_name}
                  </h4>
                  <p>₹{item.price}</p>

                  {/* Cart buttons just like Singleproduct */}
                  {cartItem ? (
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                      }}
                    >
                      <button
                        onClick={() => decrement(cartItem)}
                        className="decrease"
                      >
                        -
                      </button>
                      <span>{cartItem.quantity}</span>
                      <button
                        onClick={() => increment(cartItem)}
                        className="increase"
                      >
                        +
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() =>
                        addToCart(item.product_id, item.table_name)
                      }
                      className="add-to-cart-btn"
                    >
                      Add to Cart
                    </button>
                  )}

                  <Link
                    to={`/singleproduct/${item.table_name}/${item.product_id}`}
                  >
                    <button
                      style={{
                        backgroundColor: "#ffcc00", // bright yellow
                        color: "#333", // dark text for contrast
                        border: "none",
                        padding: "8px 14px",
                        marginTop: "10px",
                        borderRadius: "6px",
                        cursor: "pointer",
                        transition: "all 0.3s ease",
                        width: "100%",
                      }}
                    >
                      View Details
                    </button>
                  </Link>
                </div>
              );
            })
          ) : (
            <p>No products found</p>
          )}
        </div>
      </div>
      <Footer/>
    </>
  );
};

export default SearchResults;
