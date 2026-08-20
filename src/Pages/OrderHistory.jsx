import "./OrderHistory.css";

import { useState } from "react";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

function OrderHistory() {

  const [orders, setOrders] = useState(
    JSON.parse(localStorage.getItem("orders")) || []
  );

  const deleteOrder = (id) => {

    const updatedOrders = orders.filter(
      (order) => order.id !== id
    );

    setOrders(updatedOrders);

    localStorage.setItem(
      "orders",
      JSON.stringify(updatedOrders)
    );

    alert("Order Deleted Successfully");

  };

  return (
    <>
      <Navbar />

      <div className="orders-page">

        <h1>My Orders</h1>

        {orders.length === 0 ? (

          <div className="empty-order">

            <h2>No Orders Found</h2>

          </div>

        ) : (

          orders.map((order) => (

            <div
              className="order-card"
              key={order.id}
            >

              <div className="order-top">

                <div>

                  <p className="order-date">
                    Order Date : {order.date}
                  </p>

                  <h3 className="order-total">
                    ₹ {order.total}
                  </h3>

                </div>

                <span className="order-status">
                  Delivered
                </span>

              </div>

              {order.items.map((item) => (

                <div
                  className="order-item"
                  key={
                    item.id +
                    item.selectedSize
                  }
                >

                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <div className="item-details">

                    <h4>{item.name}</h4>

                    <p>
                      Size :
                      {" "}
                      {item.selectedSize}
                    </p>

                    <p>
                      Quantity :
                      {" "}
                      {item.quantity}
                    </p>

                    <p>
                      Price :
                      ₹ {item.price}
                    </p>

                  </div>

                </div>

              ))}

              <div className="order-buttons">

                

                <button
                  className="delete-btn"
                  onClick={() =>
                    deleteOrder(order.id)
                  }
                >
                  Delete Order
                </button>

              </div>

            </div>

          ))

        )}

      </div>

      <Footer />
    </>
  );
}

export default OrderHistory;