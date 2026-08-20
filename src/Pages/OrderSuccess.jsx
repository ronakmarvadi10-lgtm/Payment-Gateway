import "./OrderSuccess.css";

import { useNavigate } from "react-router-dom";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

function OrderSuccess() {

  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <div className="success-page">

      

        <h2>Order Placed Successfully</h2>

        <p>
          Thank You For Shopping With Us.
        </p>

        <button
          onClick={() => navigate("/")}
        >
          Continue Shopping
        </button>

      </div>

      <Footer />
    </>
  );
}

export default OrderSuccess;