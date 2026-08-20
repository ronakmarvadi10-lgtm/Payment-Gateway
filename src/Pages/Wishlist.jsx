import "./Wishlist.css";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

import { useSelector, useDispatch } from "react-redux";

import { removeWishlist } from "../Redux/WishlistSlice";
import { addToCart } from "../Redux/CartSlice";

function Wishlist() {

  const dispatch = useDispatch();

  const wishlist = useSelector(
    (state) => state.wishlist.wishlistItems
  );

  const handleCart = (item) => {

    dispatch(
      addToCart({
        ...item,
        selectedSize: item.size[0],
        quantity: 1,
      })
    );

    alert("Added To Cart");

  };

  return (
    <>

      <Navbar />

      <div className="wishlist-page">

        <h1>My Wishlist </h1>

        {
          wishlist.length === 0 ? (

            <h2>Your Wishlist is Empty</h2>

          ) : (

            wishlist.map((item) => (

              <div
                className="wishlist-card"
                key={item.id}
              >

                <img
                  src={item.image}
                  alt={item.name}
                />

                <div>

                  <h2>{item.name}</h2>

                  <h3>₹ {item.price}</h3>

                  <p> {item.rating}</p>

                  <button
                    className="cart-btn"
                    onClick={() =>
                      handleCart(item)
                    }
                  >
                    Add To Cart
                  </button>

                  <button
                    className="remove-btn"
                    onClick={() =>
                      dispatch(removeWishlist(item.id))
                    }
                  >
                    Remove
                  </button>

                </div>

              </div>

            ))

          )
        }

      </div>

      <Footer />

    </>
  );
}

export default Wishlist;