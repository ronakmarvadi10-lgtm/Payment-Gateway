import "./Navbar.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

import { FiSearch, FiUser } from "react-icons/fi";
import { FaRegHeart } from "react-icons/fa";
import { HiOutlineShoppingBag } from "react-icons/hi";

import logo from "../Assets/images-removebg-preview.png";

function Navbar() {

  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  const cartCount = useSelector(
    (state) => state.cart.cartItems.length
  );

  const wishlistCount = useSelector(
    (state) => state.wishlist.wishlistItems.length
  );

  const handleLogout = () => {

    localStorage.removeItem("user");

    alert("Logout Successful");

    navigate("/");

    window.location.reload();

  };

  const handleSearch = (e) => {

    if (e.key === "Enter") {

      if (search.trim() !== "") {

        navigate(`/products/search/${search}`);

      } else {

        navigate("/products");

      }

    }

  };

  return (

    <nav className="navbar">

      <div className="left">

        <img
          src={logo}
          alt="logo"
          className="logo"
          onClick={() => navigate("/")}
        />
<ul className="nav-links">

  <li onClick={() => navigate("/")}>HOME</li>

  <li onClick={() => navigate("/products/type/new")}>NEW</li>

  <li onClick={() => navigate("/products/section/Sports")}>SPORTS</li>

  <li onClick={() => navigate("/products/gender/Men")}>MEN</li>

  <li onClick={() => navigate("/products/gender/Women")}>WOMEN</li>

  <li onClick={() => navigate("/products/section/Motorsport")}>MOTORSPORT</li>

  <li onClick={() => navigate("/products/section/Lifestyle")}>LIFESTYLE</li>

  <li onClick={() => navigate("/products/gender/Kids")}>KIDS</li>

  <li onClick={() => navigate("/products/type/sale")}>SALE</li>

</ul>

      </div>

      <div className="right">

        <div className="search-box">

          <FiSearch className="search-icon" />

          <input
            type="text"
            placeholder="SEARCH"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={handleSearch}
          />

        </div>

        <div
          style={{ position: "relative", cursor: "pointer" }}
          onClick={() => navigate("/wishlist")}
        >

          <FaRegHeart className="icon" />

          <span
            style={{
              position: "absolute",
              top: "-8px",
              right: "-8px",
              background: "red",
              color: "white",
              borderRadius: "50%",
              width: "18px",
              height: "18px",
              fontSize: "11px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {wishlistCount}
          </span>

        </div>

        <div
          style={{ position: "relative", cursor: "pointer" }}
          onClick={() => navigate("/cart")}
        >

          <HiOutlineShoppingBag className="icon" />

          <span
            style={{
              position: "absolute",
              top: "-8px",
              right: "-8px",
              background: "red",
              color: "white",
              borderRadius: "50%",
              width: "18px",
              height: "18px",
              fontSize: "11px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {cartCount}
          </span>

        </div>

        {user ? (
          <>
           <span
  onClick={() => navigate("/profile")}
  style={{
    color: "white",
    fontWeight: "bold",
    marginRight: "10px",
    cursor: "pointer",
  }}
>
  {user.username}
</span>

            <button
  onClick={handleLogout}
  style={{
    padding: "10px 22px",
    background: "#fff",
    color: "#000",
    border: "2px solid #000",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "15px",
    fontWeight: "600",
    transition: "0.3s ease",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  }}
>
  Logout
</button>
          </>
        ) : (
          <FiUser
            className="icon"
            onClick={() => navigate("/login")}
          />
        )}

      </div>

    </nav>

  );
}

export default Navbar;