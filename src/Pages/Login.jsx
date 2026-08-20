import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../Services/api";
import "./Login.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await API.get("/users");

      const user = res.data.find(
        (u) =>
          u.username === username &&
          u.password === password
      );

      if (user) {
        // Login user save
        localStorage.setItem("user", JSON.stringify(user));

        alert("Login Successful");

        navigate("/");
      } else {
        alert("Invalid Username or Password");
      }
    } catch (error) {
      console.log(error);
      alert("Server Error");
    }
  };

  return (
  <div className="login-container">

    <div className="login-left">
      <h1>PUMA</h1>
      <h2>FOREVER. FASTER.</h2>
      <p>
        Welcome back! Login to continue shopping the latest
        PUMA collections.
      </p>
    </div>

    <div className="login-right">

      <div className="login-box">

        <h2>Login</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>
          LOGIN
        </button>

      </div>

    </div>

  </div>
);
}

export default Login;