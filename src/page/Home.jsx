import React from "react";
import homeBanner from "../assets/homeBanner.jpg";
import Navbar from "../component/Navbar";
import FurnitureType from "../component/FurnitureType";
import OurProducts from "../component/OurProducts";
import Footer from "../component/Footer";

const Home = () => {
  return (
    <>
      <Navbar />
      <img
        src={homeBanner}
        alt="homeBanner"
        style={{ objectFit: "fill", width: "100%", height: "500px" }}
      />
      <FurnitureType />
      <h1 style={{ textAlign: "center" }}>Our Products</h1>

      <OurProducts />
      <Footer />
    </>
  );
};

export default Home;
