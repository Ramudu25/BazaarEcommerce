import React, { useEffect, useState, useContext } from "react";
import Navbar from "../Navbar/Navbar";
import { useParams } from "react-router-dom";
import axios from "axios";
import "./singleproduct.css"; // custom styles
import { Carttext } from "../Cartcontext/Cartcontect";

const Singleproduct = () => {
  const params = useParams();
  const { addToCart, getCartItem, increment, decrement } = useContext(Carttext);

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState({ rating: 5, comment: "" });

  const tableName = params.table;

  // Fetch product
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `http://localhost:6664/singleproduct/${params.table}/${params.id}`
        );
        setProduct(response.data[0]);
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };
    fetchData();
  }, [params.table, params.id]);

  // Fetch reviews
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await axios.get(
          `http://localhost:6664/reviews/${params.table}/${params.id}`
        );
        setReviews(response.data);
      } catch (err) {
        console.log("Error fetching reviews:", err);
      }
    };
    fetchReviews();
  }, [params.table, params.id]);

  const handleAddReview = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:6664/reviews", {
        table_name: tableName,
        product_id: params.id,
        rating: newReview.rating,
        comment: newReview.comment,
      });
      setNewReview({ rating: 5, comment: "" });

      const res = await axios.get(
        `http://localhost:6664/reviews/${params.table}/${params.id}`
      );
      setReviews(res.data);
    } catch (error) {
      console.error("Error adding review:", error);
    }
  };

  if (!product) {
    return (
      <>
        <Navbar />
        <h2 style={{ textAlign: "center", marginTop: "50px" }}>Loading...</h2>
      </>
    );
  }

  // Get cart item for this product
  const cartItem = getCartItem(product.product_id, tableName);

  return (
    <>
      <Navbar />
      <div className="single-product-container">
        {/* Left Section */}
        <div className="product-left">
          <img
            src={product.image_url}
            alt={product.product_name}
            className="product-image"
          />
          <div className="product-buttons">
            {cartItem ? (
              <div className="quantity-control">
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
                className="add-to-cart-btn"
                onClick={() => addToCart(product.product_id, tableName)}
              >
                🛒 ADD TO CART
              </button>
            )}
            <button className="btn-buy">⚡ BUY NOW</button>
          </div>
        </div>

        {/* Right Section */}
        <div className="product-right">
          <h2 className="product-title">
            {product.name || product.product_name || product.description}
          </h2>
          <div className="product-rating">
            ⭐ {product.rating || 4.5} &nbsp;
            <span className="reviews">
              {product.reviews || "93,913 Ratings & 5,824 Reviews"}
            </span>
          </div>
          <p className="special-price">Special price</p>
          <div className="product-price">
            Rs:{Math.floor((product.price / 100) * 80)}
            <span className="old-price"> ₹{product.price} </span>
            <span className="discount">20% off</span>
          </div>

          <div className="offers">
            <h4>Available offers</h4>
            <ul>
              <li>💳 Bank Offer 10% Off on Supermoney UPI</li>
              <li>💳 Bank Offer 5% cashback on Flipkart SBI Credit Card</li>
              <li>
                💳 Bank Offer 5% cashback on Axis Bank Flipkart Debit Card
              </li>
              <li>🏷️ Special Price Get extra 3% off</li>
            </ul>
          </div>

          <div className="product-reviews">
            <h3>Customer Reviews</h3>
            {reviews.length === 0 ? (
              <p>No reviews yet</p>
            ) : (
              reviews.map((rev) => (
                <div key={rev.review_id} className="review">
                  ⭐ {rev.rating}/5
                  <p>{rev.comment}</p>
                  <small>{new Date(rev.created_at).toLocaleDateString()}</small>
                </div>
              ))
            )}
          </div>

          <form onSubmit={handleAddReview} className="add-review-form">
            <h4>Add a Review</h4>
            <label>
              Rating:
              <select
                value={newReview.rating}
                onChange={(e) =>
                  setNewReview({ ...newReview, rating: e.target.value })
                }
              >
                {[1, 2, 3, 4, 5].map((num) => (
                  <option key={num} value={num}>
                    {num}
                  </option>
                ))}
              </select>
            </label>
            <textarea
              placeholder="Write your review..."
              value={newReview.comment}
              onChange={(e) =>
                setNewReview({ ...newReview, comment: e.target.value })
              }
              required
            />
            <button type="submit">Submit Review</button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Singleproduct;
