import axios from "axios";
import React, { useEffect, useState } from "react";
import "./homedeals.css";
import { useNavigate } from "react-router-dom";

const Homedeals = () => {
  const [homedeals, sethomedeals] = useState([]);
  const [btnstatus, setbtnstatus] = useState("left");
  const [range, setrange] = useState(5);

  const navigate=useNavigate()

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get(
        `http://localhost:6664/homedeals?LIMIT=${range}`
      );
      const responsedata = response.data;
      sethomedeals(responsedata);
    };
    fetchData();
  }, [range]);

  function increase() {
    setrange(range + 5);
    setbtnstatus("right");
  }

  function decrease() {
    setrange(range - 5);
    setbtnstatus("left");
  }

  return (
    <div className="homedealsbuttonscont">
      <button
        className="leftarrow"
        onClick={() => decrease()}
        disabled={btnstatus == "left"}
      >
        <i className="bi bi-chevron-left"></i>
      </button>
      <div className="homedealscontainer">
        {homedeals.map((item) => {
          return (
            <div className="cardsforhome" key={item.deal_id}>
              <img
                src={item.image_url}
                alt={item.product_name}
                className="homedealimages"
                onClick={()=>navigate(`/singleproduct/home_deals/${item.deal_id}`)}
              />
              <p className="product-title textmiddle">{item.title}</p>
              <h6 className="textmiddle"> From Rs:{item.price}</h6>
            </div>
          );
        })}
      </div>
      <button
        className="rightarrow"
        onClick={() => increase()}
        disabled={btnstatus == "right"}
      >
        <i className="bi bi-chevron-right"></i>
      </button>
    </div>
  );
};

export default Homedeals;
