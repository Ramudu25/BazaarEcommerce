import React, { useContext, useEffect, useState } from "react";
import "./categories.css";

import axios from "axios";
import { MyContext } from "../Home/Home";
import { useNavigate } from "react-router-dom";

const Categories = () => {
  const [items, setitems] = useState([]);
  const { catregoryid, setcategoryid } = useContext(MyContext);

 const navigate= useNavigate()
  // console.log("10", catregoryid, setcategoryid);
  useEffect(() => {
    const fectchData = async () => {
      const response = await axios.get("http://localhost:6664/categories");
      const responseData = response.data;

      // console.log("15", responseData);
      setitems(responseData);
    };

    fectchData();
  }, []);

  function handleclick(item){
    setcategoryid((prev) => ({ ...prev, id: item.category_id }))
    navigate("/selectedcategory")
  }


  return (
    <div className="category-strip">
      {items.map((item) => (
        <div
          key={item.category_id}
          className="category-item"
          onClick={() =>handleclick(item)  
          }
        >
          <div className="icon-box">
            <img src={item.image_url} alt={item.category_name} />
          </div>
          <p className="cat-label">{item.category_name}</p>
        </div>
      ))}
    </div>
  );
};

export default Categories;
