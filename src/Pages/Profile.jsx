import "./Profile.css";
import { useNavigate } from "react-router-dom";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

function Profile() {

  const navigate = useNavigate();

  const user =
    JSON.parse(localStorage.getItem("user")) || {};

  return (
    <>
      <Navbar />

      <div className="profile-page">

        <div className="profile-card">

          <div className="profile-header">

            <div className="profile-img">
              {user.name
                ? user.name.charAt(0).toUpperCase()
                : "G"}
            </div>

            <h2>{user.name || "Guest User"}</h2>

            <p className="welcome">
              Welcome Back 👋
            </p>

          </div>

          <div className="profile-info">

            <div className="info-box">
              <span>Username</span>
              <h4>{user.username || "Not Available"}</h4>
            </div>

            <div className="info-box">
              <span>Full Name</span>
              <h4>{user.name || "Guest User"}</h4>
            </div>

          </div>

          <div className="profile-btns">

            <button
              className="order-btn"
              onClick={() => navigate("/orders")}
            >
              My Orders
            </button>

           
          </div>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Profile;