import React, { useEffect, useState } from "react";
import Navbar from "../component/Navbar";
import { useParams } from "react-router-dom";
import Product from "../component/Product";
import { api } from "../api/api";
import Footer from "../component/Footer";

const SingleProduct = () => {
  let params = useParams();
  const [product, setProduct] = useState([]);

  useEffect(() => {
    const getData = async () => {
      const data = await fetch(`${api}/product/${params.id}`);
      const response = await data.json();
      setProduct(response.data);
    };
    getData();
  }, [params.id]);
  return (
    <>
      <Navbar />
      <Product product={product} setProduct={setProduct}/>
      {/* <Footer /> */}
    </>
  );
};

export default SingleProduct;
