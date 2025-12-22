import React from "react";
import ProductCard from "./ProductCard";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchProduct } from "../slice/productSlice";

const OurProducts = () => {
  const dispatch = useDispatch();
  const { productList, status, error } = useSelector((state) => state.products);
  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProduct());
    }
  }, [status, dispatch]);
  if (status === "loading") return <h1>Loading...</h1>;
  if (status === "error") return <h1>{error}</h1>;
  console.log( productList, status, error)
  return (
    <>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyItems: "center",
          alignItems: "center",
          margin: "30px 50px ",
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            width: "800px",
            marginTop: "10px",
          }}
        >
          {productList?.map((item) => {
            return <ProductCard key={item._id} item={item} />;
          })}
        </div>
      </div>
    </>
  );
};

export default OurProducts;
