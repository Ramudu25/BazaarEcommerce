import React, { useContext, useEffect, useState } from "react";
import "./navbar.css";
import { useNavigate } from "react-router-dom";
import { Carttext } from "../Cartcontext/Cartcontect";
import axios, { Axios } from "axios";
// import imahe from "../../../../server/uploads/"
const Navbar = () => {
  const navigate = useNavigate();
  const { cart } = useContext(Carttext);
  const [hide, setHide] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const cookie = document.cookie;
    function getCookie(name) {
      const cookies = document.cookie.split("; ");
      for (let cookie of cookies) {
        const [key, value] = cookie.split("=");
        if (key === name) return value;
      }
      return null;
    }

    const token = getCookie("token");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else if (token) {
      axios
        .get("http://localhost:6664/token", {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => {
          // console.log("34",res.data[0][0])
          setUser(res.data[0][0]);
        })
        .catch((err) => {
          console.error("Error fetching user from token", err);
        });
    }
  }, []);

  // Calculate total items in cart
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  // const handleLogout = async () => {
  //   localStorage.removeItem("token");

  //   const response = await axios.get("http://localhost:6664/logout");
  //   console.log("51", response);
  //   // navigate("/login");
  // };

  // In your Navbar component
  const handleLogout = async () => {
    try {
      const response = await fetch("http://localhost:6664/logout", {
        method: "GET",
        credentials: "include", // ✅ This is crucial for sending cookies
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        // Clear frontend state
        localStorage.removeItem("user");
        localStorage.removeItem("token");

        // Redirect to login
        window.location.href = "/login";
      } else {
        console.error("Logout failed");
      }
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  function handlesearch(e) {
    if (searchTerm.trim() !== "") {
      navigate(`/search?query=${encodeURIComponent(searchTerm)}`);
      setSearchTerm(""); // clear input after search
    }
  }

  function toggleUserInfo() {
    setHide((prev) => !prev);
  }
  return (
    <>
      <div id="navbar_container">
        <div className="blinkit_logo">
          <img
            src="https://template.getbazaar.io/assets/images/logo.svg"
            alt="logo"
          />
        </div>

        <div className="search_container">
          <input
            type="text"
            placeholder="search products here..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button onClick={() => handlesearch()}>search</button>
        </div>

        <div
          className="cart_container"
          onClick={() => navigate("/cart")}
          style={{ cursor: "pointer" }}
        >
          <div className="inner_cart">
            <i className="bi bi-cart3"></i>
            <span>
              {totalItems} item{totalItems !== 1 ? "s" : ""}
            </span>
          </div>
        </div>

        <div
          className="profile_container"
          onClick={toggleUserInfo}
          style={{ cursor: "pointer" }}
        >
          <div className="profile_icon">
            <i className="bi bi-person"></i>
          </div>
        </div>
      </div>

      <div className={`user_info ${hide ? "active" : ""}`}>
        {user ? (
          <div>
            <img
              className="user_image me-2"
              style={{ height: "60px", width: "60px", borderRadius: "50%" }}
              src={
                user.profile_image
                  ? user.profile_image.startsWith("http")
                    ? user.profile_image // social login URL
                    : `/uploads/${user.name}/${user.profile_image}` // manual login from server
                  : "/default-avatar.png" // fallback
              }
              alt="User"
            />
            <strong id="user_name">{user.name}</strong>
            <br />
            <strong className="user_email">{user.email}</strong>
            <div className="logout_div">
              <button
                className="btn btn-danger me-2"
                id="logout"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          </div>
        ) : (
          <p>Please log in</p>
        )}
      </div>
    </>
  );
};

export default Navbar;
