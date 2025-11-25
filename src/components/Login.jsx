import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGoogle, faFacebook } from "@fortawesome/free-brands-svg-icons";
import axios from "axios";
import "./css/Login.css"; // Import CSS file

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const role = location.state?.role || "student"; // Default role is student

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMessage(""); // Clear previous errors
    setLoading(true);

    try {
      const response = await axios.post("https://course-management-system-wrp5.onrender.com/login/", credentials);

      if (response.status === 200) {
        const { access, refresh } = response.data;
        console.log(response.data)
        localStorage.setItem("accessToken", access);
        localStorage.setItem("refreshToken", refresh);
        localStorage.setItem("username", credentials.username);

        // Redirect based on role
        navigate( "/dashboard" );
      }
    } catch (err) {
      console.error("Login Error:", err);
      setErrorMessage(err.response?.data?.error || "Invalid Username or Password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Left Section - Login Form */}
      <div className="left-section flex flex-col justify-center items-center w-1/2 p-12 bg-white rounded-l-3xl shadow-lg">
        <h2 className="login-title text-4xl font-bold text-white-900 mb-6">Login</h2>

        <form className="w-full max-w-sm" onSubmit={handleLogin}>
          {/* Username Input */}
          <input
            type="text"
            placeholder="Username"
            className="input-field w-full p-3 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            value={credentials.username}
            onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
            required
          />

          {/* Password Input */}
          <input
            type="password"
            placeholder="Password"
            className="input-field w-full p-3 mb-6 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            value={credentials.password}
            onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
            required
          />

          {/* Error Message */}
          {errorMessage && <p className="text-red-500 text-center mb-4">{errorMessage}</p>}

          {/* Login Button */}
          <button
            type="submit"
            className="login-button w-full bg-green-700 text-white p-3 rounded-md font-semibold hover:bg-green-800 transition"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Sign Up Link */}
        <p className="signup-text text-gray-700 mt-4">
          Don’t have an account?{" "}
          <Link to="/register" className="signup-link text-green-700 font-semibold hover:underline">
            Sign up
          </Link>
        </p>

      

      </div>

      {/* Right Section - Image */}
      <div
        className="right-section"
        style={{
          backgroundImage: "url('/images/exaple.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "100vh",
          width: "50%",
          borderTopLeftRadius: "50px" 
        }}
      ></div>
    </div>
  );
};

export default Login;
