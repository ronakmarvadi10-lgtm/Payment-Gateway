import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../Redux/CartSlice";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import API from "../Services/api";

import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();

  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    getProduct();
  }, []);

  const getProduct = async () => {
    try {
      const response = await API.get(`/products/${id}`);
      setProduct(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleCart = () => {
    if (!selectedSize) {
      alert("Please Select Size");
      return;
    }

    dispatch(
      addToCart({
        ...product,
        selectedSize,
        quantity,
      })
    );

    alert("Product Added To Cart");
  };

  if (!product) {
    return <h2>Loading...</h2>;
  }

  return (
    <>
      <Navbar />

      <div className="details">

        {/* LEFT SIDE */}

        <div className="details-left">

          <div className="image-grid">

            {product.images && product.images.length > 0 ? (

              product.images.map((img, index) =>

                img !== "" ? (

                  <div
                    className="image-box"
                    key={index}
                  >
                    <img
                      src={img}
                      alt={product.name}
                    />
                  </div>

                ) : null

              )

            ) : (

              <div className="image-box">

                <img
                  src={product.image}
                  alt={product.name}
                />

              </div>

            )}

          </div>

        </div>

        {/* RIGHT SIDE */}

        <div className="details-right">

          <p className="brand">
            {product.brand}
          </p>

          <h1>{product.name}</h1>

          <h2>₹ {product.price}</h2>

          <p className="rating">
             {product.rating}
          </p>

          

          <p className="stock">
            In Stock : {product.stock}
          </p>

          <h3>Select Size</h3>

          <div className="size-box">

            {product.size.map((size) => (

              <button
                key={size}
                className={
                  selectedSize === size
                    ? "size-btn active-size"
                    : "size-btn"
                }
                onClick={() =>
                  setSelectedSize(size)
                }
              >
                {size}
              </button>

            ))}

          </div>

          <h3>Quantity</h3>

          <div className="qty-box">

            <button
              onClick={() =>
                quantity > 1 &&
                setQuantity(quantity - 1)
              }
            >
              -
            </button>

            <span>{quantity}</span>

            <button
              onClick={() =>
                setQuantity(quantity + 1)
              }
            >
              +
            </button>

          </div>

          <button
            className="cart-btn"
            onClick={handleCart}
          >
            ADD TO CART
          </button>

          <div className="product-info">

            <h3>Product Details</h3>

            <p>
              Category :
              <b> {product.category}</b>
            </p>

            <p>
              Color :
              <b> {product.color}</b>
            </p>

            <p>
              Gender :
              <b> {product.gender}</b>
            </p>

            <p>
              Section :
              <b> {product.section}</b>
            </p>

          </div>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default ProductDetails;