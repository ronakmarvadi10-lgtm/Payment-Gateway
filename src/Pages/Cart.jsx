import "./Cart.css";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  increment,
  decrement,
  removeItem,
} from "../Redux/CartSlice";

function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.cartItems);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handlePlaceOrder = () => {
    if (cartItems.length === 0) {
      alert("Your Cart is Empty");
      return;
    }

    const user = localStorage.getItem("user");

    if (!user) {
      alert("Please Login First");
      navigate("/login");
      return;
    }

    navigate("/checkout");
  };

  return (
    <>
      <Navbar />

      <div className="cart-page">

        <h1 className="cart-title">
          MY SHOPPING CART ({cartItems.length})
        </h1>

        {cartItems.length === 0 ? (
          <h2 className="empty-cart">
            Your Cart is Empty
          </h2>
        ) : (

          <div className="cart-wrapper">

            {/* Left */}

            <div className="cart-products">

              {cartItems.map((item) => (

                <div
                  className="cart-item"
                  key={`${item.id}-${item.selectedSize}`}
                >

                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <div className="cart-details">

                    <h2>{item.name}</h2>

                    <p>
                      <strong>Color :</strong>{" "}
                      {item.color}
                    </p>

                    <p>
                      <strong>Size :</strong>{" "}
                      {item.selectedSize}
                    </p>

                    <h3>₹ {item.price}</h3>

                    <div className="qty-box">

                      <button
                        onClick={() =>
                          dispatch(
                            decrement({
                              id: item.id,
                              selectedSize:
                                item.selectedSize,
                            })
                          )
                        }
                      >
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() =>
                          dispatch(
                            increment({
                              id: item.id,
                              selectedSize:
                                item.selectedSize,
                            })
                          )
                        }
                      >
                        +
                      </button>

                    </div>

                    <button
                      className="remove-btn"
                      onClick={() =>
                        dispatch(
                          removeItem({
                            id: item.id,
                            selectedSize:
                              item.selectedSize,
                          })
                        )
                      }
                    >
                      DELETE
                    </button>

                  </div>

                </div>

              ))}

            </div>

            {/* Right */}

            <div className="cart-summary">

              <h2>ORDER SUMMARY</h2>

              <div className="summary-row">

                <span>Subtotal</span>

                <span>₹ {total}</span>

              </div>

              <div className="summary-row">

                <span>Shipping</span>

                <span>FREE</span>

              </div>

              <hr />

              <div className="summary-total">

                <span>Total</span>

                <span>₹ {total}</span>

              </div>

              <button
                className="place-order"
                onClick={handlePlaceOrder}
              >
                CHECKOUT
              </button>

            </div>

          </div>

        )}

      </div>

      <Footer />
    </>
  );
}

export default Cart;