import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../Redux/CartSlice";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

import API from "../Services/api";

import FilterBar from "../Components/FilterBar";
import "../Pages/Products.css";

function Products() {

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { type, value } = useParams();

  const [products, setProducts] = useState([]);
  const [sort, setSort] = useState("");
  const [category, setCategory] = useState("");
const [gender, setGender] = useState("");
const [price, setPrice] = useState("");
const [size, setSize] = useState("");
const [discount, setDiscount] = useState("");

useEffect(() => {
  getProducts();
}, [
  type,
  value,
  sort,
  category,
  gender,
  price,
  size,
  discount,
]);

  const getProducts = async () => {

    try {

      const response = await API.get("/products");

      let data = [...response.data];

      if (type === "gender") {
        data = data.filter(
          (item) => item.gender === value
        );
      }

      if (type === "section") {
        data = data.filter(
          (item) => item.section === value
        );
      }

      if (type === "type") {

        if (value === "new") {
          data = data.filter(
            (item) => item.isNew === true
          );
        }

        if (value === "sale") {
          data = data.filter(
            (item) => item.isSale === true
          );
        }

      }
if (type === "search") {
  data = data.filter((item) =>
    item.name
      .toLowerCase()
      .includes(value.toLowerCase())
  );
}

// Category
if (category !== "") {
  data = data.filter(
    (item) => item.category === category
  );
}

// Gender
if (gender !== "") {
  data = data.filter(
    (item) => item.gender === gender
  );
}

// Price
if (price === "below3000") {
  data = data.filter((item) => item.price < 3000);
}

if (price === "3000to6000") {
  data = data.filter(
    (item) =>
      item.price >= 3000 &&
      item.price <= 6000
  );
}

if (price === "above6000") {
  data = data.filter((item) => item.price > 6000);
}

// Size
if (size !== "") {
  data = data.filter((item) =>
    item.size.includes(Number(size))
  );
}

// Discount
if (discount !== "") {
  data = data.filter(
    (item) =>
      item.discount >= Number(discount)
  );
}

      if (sort === "low") {
        data.sort((a, b) => a.price - b.price);
      }

      if (sort === "high") {
        data.sort((a, b) => b.price - a.price);
      }

      if (sort === "rating") {
        data.sort((a, b) => b.rating - a.rating);
      }

      setProducts(data);

    } catch (error) {

      console.log(error);

    }
    

  };

  const handleCart = (product) => {

    dispatch(
      addToCart({
        ...product,
        selectedSize: product.size[0],
        quantity: 1,
      })
    );

    alert("Product Added Successfully");

  };

  return (
    <>

      <Navbar />
    <FilterBar
  category={category}
  setCategory={setCategory}

  gender={gender}
  setGender={setGender}

  price={price}
  setPrice={setPrice}

  size={size}
  setSize={setSize}

  discount={discount}
  setDiscount={setDiscount}

  sort={sort}
  setSort={setSort}
/>

      <div className="products">


       
       <div className="product-container">

  {products.map((item) => (

    <div
      className="product-card"
      key={item.id}
      onClick={() => navigate(`/product/${item.id}`)}
    >

      

      <div className="product-img">
        <img
          src={item.image}
          alt={item.name}
        />
      </div>

      <div className="product-info">

        <p className="colors">
          {item.colors || "3 COLORS"}
        </p>

        <h3 className="product-title">
          {item.name}
        </h3>

        <div className="price-row">

          <span className="new-price">
            ₹{item.price}
          </span>

          <span className="old-price">
            ₹
            {Math.round(
              item.price +
              item.price * item.discount / 100
            )}
          </span>

        </div>

        <p className="offer">
          Extra 15% auto-applied at checkout
        </p>

      </div>

    </div>

  ))}

</div>

      </div>

      <Footer />

    </>
  );
}

export default Products;