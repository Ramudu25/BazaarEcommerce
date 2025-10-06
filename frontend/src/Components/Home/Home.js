import React, { useEffect, useState } from "react";
import Navbar from "../Navbar/Navbar";
import Categories from "../Categories/Categories";
import Curosel from "../Curosel/Curosel";
import Smarphone from "../Smartphones/Smarphone";
import Threedeals from "../Threedeals/Threedeals";
import Dealsonappliances from "../Dealsonappliances/Dealsonappliances";
import Homedeals from "../Homedeals/Homedeals";
import Secondbanner from "../SecondBanner/Secondbanner";
import Footer from "../Footer/Footer";
import { createContext } from "react";
import CarttextProvider from "../Cartcontext/Cartcontect";
import axios from "axios";

// Create context
export const MyContext = createContext();



const Home = () => {
  const [catregoryid, setcategoryid] = useState({ id: "" });
//   useEffect(()=>{
//   const fecthuser=async()=>{
//     const response=await axios.get("http://localhost:6664/home");
  

//   }
//   fecthuser()

// },[])

  return (
    <CarttextProvider>
      <MyContext.Provider value={{ catregoryid, setcategoryid }}>
        <Navbar />
        <Categories />
        <Curosel />
        <Smarphone />
        <Threedeals />
        <Dealsonappliances />
        <Secondbanner />
        <Homedeals />
        <Footer />
      </MyContext.Provider>
    </CarttextProvider>
  );
};

export default Home;
