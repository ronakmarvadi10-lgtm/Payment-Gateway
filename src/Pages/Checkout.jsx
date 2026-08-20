import "./Checkout.css";

import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

import { clearCart } from "../Redux/CartSlice";

function Checkout() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.cartItems
  );

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    payment: "COD",
  });

  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [paymentStep, setPaymentStep] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // =========================
  // VALIDATION
  // =========================

  const validateForm = () => {
    if (
      form.name.trim() === "" ||
      form.mobile.trim() === "" ||
      form.email.trim() === "" ||
      form.address.trim() === "" ||
      form.city.trim() === "" ||
      form.state.trim() === "" ||
      form.pincode.trim() === ""
    ) {
      alert("Please Fill All Details");
      return false;
    }

    if (!/^[0-9]{10}$/.test(form.mobile)) {
      alert("Please Enter Valid 10 Digit Mobile Number");
      return false;
    }

    if (!/^[0-9]{6}$/.test(form.pincode)) {
      alert("Please Enter Valid 6 Digit Pincode");
      return false;
    }

    return true;
  };

  // =========================
  // GENERATE PAYMENT ID
  // =========================

  const generatePaymentId = () => {
    return (
      "PAY_" +
      Date.now() +
      "_" +
      Math.floor(Math.random() * 10000)
    );
  };

  // =========================
  // SAVE PAYMENT
  // =========================

  const savePayment = ({
    orderId,
    paymentId,
    status,
    method,
  }) => {
    const payments =
      JSON.parse(
        localStorage.getItem("payments")
      ) || [];

    const newPayment = {
      id: Date.now(),
      orderId: orderId,
      paymentId: paymentId,
      amount: total,
      method: method,
      status: status,
      date: new Date().toLocaleString(),
      customerName: form.name,
      customerEmail: form.email,
      customerMobile: form.mobile,
      refundStatus: "Not Refunded",
    };

    payments.push(newPayment);

    localStorage.setItem(
      "payments",
      JSON.stringify(payments)
    );
  };

  // =========================
  // SAVE ORDER
  // =========================

  const saveOrder = ({
    paymentStatus,
    paymentId,
    orderId,
  }) => {
    const orders =
      JSON.parse(
        localStorage.getItem("orders")
      ) || [];

    const newOrder = {
      id: orderId,

      items: [...cartItems],

      total: total,

      date: new Date().toLocaleString(),

      address: {
        ...form,
      },

      payment: form.payment,

      paymentMethod:
        form.payment === "COD"
          ? "Cash On Delivery"
          : paymentMethod,

      paymentStatus: paymentStatus,

      paymentId: paymentId,

      orderStatus:
        paymentStatus === "Paid"
          ? "Confirmed"
          : "Pending",
    };

    orders.push(newOrder);

    localStorage.setItem(
      "orders",
      JSON.stringify(orders)
    );

    dispatch(clearCart());

    navigate("/order-success");
  };

  // =========================
  // COD ORDER
  // =========================

  const handleCOD = () => {
    const orderId =
      "ORD" + Date.now();

    savePayment({
      orderId,
      paymentId: "COD-" + Date.now(),
      status: "Pending",
      method: "Cash On Delivery",
    });

    saveOrder({
      orderId,
      paymentId: "COD-" + Date.now(),
      paymentStatus: "Pending",
    });
  };

  // =========================
  // ONLINE PAYMENT
  // =========================

  const handleOnlinePayment = () => {
    setPaymentLoading(true);

    setTimeout(() => {
      setPaymentLoading(false);
      setPaymentStep(true);
    }, 800);
  };

  // =========================
  // PAYMENT SUCCESS
  // =========================

  const handlePaymentSuccess = () => {
    const orderId =
      "ORD" + Date.now();

    const paymentId =
      generatePaymentId();

    savePayment({
      orderId,
      paymentId,
      status: "Success",
      method: paymentMethod,
    });

    saveOrder({
      orderId,
      paymentId,
      paymentStatus: "Paid",
    });
  };

  // =========================
  // PAYMENT FAILED
  // =========================

  const handlePaymentFailed = () => {
    const orderId =
      "ORD" + Date.now();

    const paymentId =
      generatePaymentId();

    savePayment({
      orderId,
      paymentId,
      status: "Failed",
      method: paymentMethod,
    });

    setPaymentStep(false);

    alert(
      "Payment Failed. Please Try Again."
    );
  };

  // =========================
  // PAYMENT CANCEL
  // =========================

  const handlePaymentCancel = () => {
    setPaymentStep(false);

    alert("Payment Cancelled");
  };

  // =========================
  // MAIN ORDER
  // =========================

  const handleOrder = () => {
    if (cartItems.length === 0) {
      alert("Your Cart Is Empty");
      return;
    }

    if (!validateForm()) {
      return;
    }

    if (form.payment === "COD") {
      handleCOD();
      return;
    }

    handleOnlinePayment();
  };

  return (
    <>
      <Navbar />

      <div className="checkout-page">

        {/* ================= LEFT ================= */}

        <div className="checkout-left">

          <h2>Delivery Address</h2>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            type="text"
            name="mobile"
            placeholder="Mobile Number"
            maxLength="10"
            value={form.mobile}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
          />

          <textarea
            name="address"
            placeholder="Full Address"
            value={form.address}
            onChange={handleChange}
          />

          <input
            type="text"
            name="city"
            placeholder="City"
            value={form.city}
            onChange={handleChange}
          />

          <input
            type="text"
            name="state"
            placeholder="State"
            value={form.state}
            onChange={handleChange}
          />

          <input
            type="text"
            name="pincode"
            placeholder="Pincode"
            maxLength="6"
            value={form.pincode}
            onChange={handleChange}
          />

          {/* ================= PAYMENT ================= */}

          <h2>Payment Method</h2>

          <div className="payment-options">

            <label className="payment-option">

              <input
                type="radio"
                name="payment"
                value="COD"
                checked={
                  form.payment === "COD"
                }
                onChange={handleChange}
              />

              <span>
                💵 Cash On Delivery
              </span>

            </label>

            <label className="payment-option">

              <input
                type="radio"
                name="payment"
                value="UPI"
                checked={
                  form.payment === "UPI"
                }
                onChange={handleChange}
              />

              <span>
                📱 UPI / Online Payment
              </span>

            </label>

            <label className="payment-option">

              <input
                type="radio"
                name="payment"
                value="Card"
                checked={
                  form.payment === "Card"
                }
                onChange={handleChange}
              />

              <span>
                💳 Credit / Debit Card
              </span>

            </label>

          </div>

          {/* ================= ONLINE PAYMENT ================= */}

          {form.payment !== "COD" && (
            <div className="online-payment-box">

              <h3>
                Secure Online Payment
              </h3>

              <p>
                Choose your payment method
              </p>

              <div className="online-methods">

                <button
                  type="button"
                  className={
                    paymentMethod === "UPI"
                      ? "online-method active"
                      : "online-method"
                  }
                  onClick={() =>
                    setPaymentMethod("UPI")
                  }
                >
                  📱
                  <span>UPI</span>
                </button>

                <button
                  type="button"
                  className={
                    paymentMethod === "Card"
                      ? "online-method active"
                      : "online-method"
                  }
                  onClick={() =>
                    setPaymentMethod("Card")
                  }
                >
                  💳
                  <span>Card</span>
                </button>

                <button
                  type="button"
                  className={
                    paymentMethod ===
                    "Net Banking"
                      ? "online-method active"
                      : "online-method"
                  }
                  onClick={() =>
                    setPaymentMethod(
                      "Net Banking"
                    )
                  }
                >
                  🏦
                  <span>
                    Net Banking
                  </span>
                </button>

              </div>

              <div className="payment-amount">

           

                <strong>
                  ₹ {total}
                </strong>

              </div>

              

            </div>
          )}

        </div>

        {/* ================= RIGHT ================= */}

        <div className="checkout-right">

          <h2>
            Order Summary
          </h2>

          <hr />

          {cartItems.map((item) => (

            <div
              key={
                item.id +
                item.selectedSize
              }
              className="summary-item"
            >

              <div>

                <p>
                  {item.name}
                </p>

                <small>
                  Size:{" "}
                  {item.selectedSize}
                  {" × "}
                  {item.quantity}
                </small>

              </div>

              <p>
                ₹{" "}
                {item.price *
                  item.quantity}
              </p>

            </div>

          ))}

          <hr />

          <div className="summary-total">

            <span>
              Total
            </span>

            <strong>
              ₹ {total}
            </strong>

          </div>

          <button
            className="order-btn"
            onClick={handleOrder}
            disabled={paymentLoading}
          >

            {paymentLoading
              ? "PROCESSING..."
              : form.payment === "COD"
              ? "PLACE ORDER"
              : "PAY NOW"}

          </button>

        </div>

      </div>

      {/* ================= PAYMENT MODAL ================= */}

      {paymentStep && (

        <div className="payment-overlay">

          <div className="payment-modal">

            <button
              className="payment-close"
              onClick={
                handlePaymentCancel
              }
            >
              ×
            </button>

            <div className="payment-logo">
              R
            </div>

            <h2>
              Payment Gateway
            </h2>

            <p className="payment-subtitle">
              Complete your payment
            </p>

            <div className="modal-amount">
              ₹ {total}
            </div>

            <div className="modal-info">

              <p>
                <strong>
                  Payment Method:
                </strong>
              </p>

              <p>
                {paymentMethod}
              </p>

            </div>

            {paymentMethod === "UPI" && (

              <input
                className="payment-input"
                type="text"
                placeholder="Enter UPI ID"
              />

            )}

            {paymentMethod === "Card" && (

              <>

                <input
                  className="payment-input"
                  type="text"
                  placeholder="Card Number"
                  maxLength="16"
                />

                <div className="card-row">

                  <input
                    className="payment-input"
                    type="text"
                    placeholder="MM/YY"
                  />

                  <input
                    className="payment-input"
                    type="password"
                    placeholder="CVV"
                    maxLength="3"
                  />

                </div>

              </>

            )}

            {paymentMethod ===
              "Net Banking" && (

              <select className="payment-input">

                <option>
                  Select Bank
                </option>

                <option>
                  State Bank of India
                </option>

                <option>
                  HDFC Bank
                </option>

                <option>
                  ICICI Bank
                </option>

                <option>
                  Axis Bank
                </option>

              </select>

            )}

            <button
              className="confirm-payment"
              onClick={
                handlePaymentSuccess
              }
            >
              PAY ₹ {total}
            </button>

            <button
              className="failed-payment"
              onClick={
                handlePaymentFailed
              }
            >
              Simulate Payment Failed
            </button>


          </div>

        </div>

      )}

      <Footer />
    </>
  );
}

export default Checkout;