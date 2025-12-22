import React, { useState } from "react";
import ProductContext from "./ProductContext";
import { useEffect } from "react";
import { api } from "../api/api";

const ProductProvider = ({ children }) => {
  const [productList, setProductList] = useState([]);
  const [cartList, setCartList] = useState([]);
  useEffect(() => {
    const getData = async () => {
      const data = await fetch(`${api}/product`);
      const response = await data.json();
      setProductList(response.data);
    };
    getData();
  }, []);
  return (
    <ProductContext.Provider
      value={{ productList, setProductList, cartList, setCartList }}
    >
      {children}
    </ProductContext.Provider>
  );
};
export default ProductProvider;
