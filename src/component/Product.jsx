import React, { useState } from "react";
import { GoPlus } from "react-icons/go";
import { FiMinus } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import {
  addCart,
  addQuantity,
  subQuantity,
  removeCart,
} from "../slice/cartSclice";

const Product = ({ product }) => {
  const dispatch = useDispatch();

  const cartItem = useSelector((state) =>
    state.cart.cartList.find((item) => item._id === product._id)
  );

  const [localQty, setLocalQty] = useState(1);

  const handleAddToCart = () => {
    dispatch(addCart({ ...product, quantity: localQty }));
  };

  return (
    <div
      style={{
        display: "flex",
        gap: "30px",
        width: "900px",
        margin: "40px auto",
        padding: "20px",
        backgroundColor: "#fff",
        // borderRadius: "12px",
        // boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
      }}
    >
      {/* Product Image */}
      <img
        src={product.image}
        alt={product.name}
        style={{
          width: "300px",
          height: "auto",
          borderRadius: "10px",
          objectFit: "cover",
        }}
      />

      {/* Product Info */}
      <div style={{ flex: 1 }}>
        <h2
          style={{
            fontSize: "26px",
            fontWeight: "600",
            marginBottom: "10px",
            color: "#1f2937",
          }}
        >
          {product.name}
        </h2>

        <p
          style={{
            fontSize: "20px",
            fontWeight: "500",
            color: "#16a34a",
            marginBottom: "20px",
          }}
        >
          ₹ {product.price}
        </p>

        {/* Quantity Controller */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            width: "120px",
            justifyContent: "space-between",
            border: "1px solid #e5e7eb",
            borderRadius: "6px",
            padding: "6px 10px",
            marginBottom: "20px",
          }}
        >
          <FiMinus
            style={{ cursor: "pointer" }}
            onClick={() => {
              if (cartItem) {
                dispatch(subQuantity(product._id));
              } else if (localQty > 1) {
                setLocalQty(localQty - 1);
              }
            }}
          />

          <span
            style={{
              fontSize: "16px",
              fontWeight: "500",
            }}
          >
            {cartItem ? cartItem.quantity : localQty}
          </span>

          <GoPlus
            style={{ cursor: "pointer" }}
            onClick={() => {
              if (cartItem) {
                dispatch(addQuantity(product._id));
              } else {
                setLocalQty(localQty + 1);
              }
            }}
          />
        </div>

        {/* Action Button */}
        {!cartItem ? (
          <button
            onClick={handleAddToCart}
            style={{
              padding: "10px 20px",
              fontSize: "16px",
              borderRadius: "6px",
              backgroundColor: "#2563eb",
              color: "#fff",
              border: "none",
              cursor: "pointer",
            }}
          >
            Add To Cart
          </button>
        ) : (
          <button
            onClick={() => dispatch(removeCart(product._id))}
            style={{
              padding: "10px 20px",
              fontSize: "16px",
              borderRadius: "6px",
              backgroundColor: "#dc2626",
              color: "#fff",
              border: "none",
              cursor: "pointer",
            }}
          >
            Remove From Cart
          </button>
        )}
      </div>
    </div>
  );
};

export default Product;
