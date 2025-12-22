import React from "react";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ item }) => {
  let navigate = useNavigate();
  const handleClick = (id) => {
    navigate(`/shop/${id}`);
  };
  return (
    <>
      <div
        style={{
          backgroundColor: "lightgray",
          borderRadius: "10px",
          margin: "10px",
          height: "200px",
          width: "180px",
          cursor: "pointer",
        }}
        onClick={() => handleClick(item._id)}
      >
        <img
          src={item.image}
          alt={item.name}
          style={{
            width: "100%",
            height: "150px",
            objectFit: "contain",
            borderRadius: "10px",
          }}
        />
        <h5 style={{ padding: "5px" }}>{item.name}</h5>
        <h6 style={{ padding: " 0px 5px", marginBottom: "5px" }}>
          Rs.{item.price}
        </h6>
      </div>
    </>
  );
};

export default ProductCard;
