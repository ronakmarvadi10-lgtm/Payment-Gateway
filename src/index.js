import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";

import { Provider } from "react-redux";
import store from "./Redux/Store";

// Cart & Wishlist 
store.subscribe(() => {

  localStorage.setItem(
    "cart",
    JSON.stringify(store.getState().cart.cartItems)
  );

  localStorage.setItem(
    "wishlist",
    JSON.stringify(store.getState().wishlist.wishlistItems)
  );

});

const root = ReactDOM.createRoot(
  document.getElementById("root")
);

root.render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);

reportWebVitals();