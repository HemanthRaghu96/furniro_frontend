import React from "react";
import logo from "../assets/Meubel House_Logos-05.png";
import { IoPersonOutline } from "react-icons/io5";
import { CiSearch } from "react-icons/ci";
import { CiHeart } from "react-icons/ci";
import { IoCartOutline } from "react-icons/io5";
import { Link } from "react-router-dom";
const Navbar = () => {
  return (
    <>
      <nav
        style={{
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
          padding: "5px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            cursor: "pointer",
          }}
        >
          <img
            src={logo}
            alt="logo"
            style={{ width: "40px", height: "40px", objectFit: "contain" }}
          />
          <h1>Furniro</h1>
        </div>
        <ul style={{ listStyleType: "none", display: "flex" }}>
          <li style={{ padding: "0px 15px", cursor: "pointer" }}>
            <Link to="/" style={{ textDecoration: "none", color: "black" }}>
              Home
            </Link>
          </li>
          <li style={{ padding: "0px 15px", cursor: "pointer" }}>
            {" "}
            <Link to="/shop" style={{ textDecoration: "none", color: "black" }}>
              Shop
            </Link>
          </li>
          <li style={{ padding: "0px 15px", cursor: "pointer" }}>
            {" "}
            <Link
              to="/about"
              style={{ textDecoration: "none", color: "black" }}
            >
              About
            </Link>
          </li>
          <li style={{ padding: "0px 15px", cursor: "pointer" }}>
            {" "}
            <Link
              to="/contact"
              style={{ textDecoration: "none", color: "black" }}
            >
              Contact
            </Link>
          </li>
        </ul>
        <ul style={{ listStyleType: "none", display: "flex" }}>
          <li style={{ padding: "0px 15px", cursor: "pointer" }}>
            <IoPersonOutline />
          </li>
          <li style={{ padding: "0px 15px", cursor: "pointer" }}>
            <CiSearch />
          </li>
          <li style={{ padding: "0px 15px", cursor: "pointer" }}>
            <CiHeart />
          </li>
          <li style={{ padding: "0px 15px", cursor: "pointer" }}>
            <Link to="/cart" style={{ textDecoration: "none", color: "black" }}>
              <IoCartOutline />
            </Link>
          </li>
        </ul>
      </nav>
    </>
  );
};

export default Navbar;
