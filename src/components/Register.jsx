import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./css/Register.css";

const Register = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState("student");
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    mobile_number: "",
    password: "",
    profile_pic: null,
    experience: "",
    qualifications: "",
    subjects_taught: "",
    joining_date: "",
    enrollment_year: "",
    grade: "",
    section: "",
    parent_contact: "",
  });

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle file input
  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (file && !file.type.startsWith("image/")) {
      setError("Only image files are allowed!");
      return;
    }

    setError(null);
    setFormData({ ...formData, profile_pic: file });
  };

  // Validate input fields before submission
  const validateForm = () => {
    if (!formData.username || !formData.email || !formData.password || !formData.mobile_number) {
      setError("All required fields must be filled!");
      return false;
    }

    if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      setError("Invalid email format!");
      return false;
    }

    if (!/^\d{10}$/.test(formData.mobile_number)) {
      setError("Invalid mobile number (must be 10 digits)!");
      return false;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long!");
      return false;
    }

    return true;
  };

  // Handle registration form submission
  const handleRegister = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage("");
  
    if (!validateForm()) return;
  
    setLoading(true);
  
    try {
      const formDataToSend = new FormData();
      Object.keys(formData).forEach((key) => {
        if (formData[key]) {
          formDataToSend.append(key, formData[key]);
        }
      });
  
      formDataToSend.append("role", role);
  
      // ✅ Debugging: Check if profile_pic is correctly set
      console.log("Profile Pic:", formData.profile_pic);
      console.log("FormData Entries:");
      for (let pair of formDataToSend.entries()) {
        console.log(pair[0], pair[1]);
      }
  
      const response = await axios.post("https://course-management-system-wrp5.onrender.com/register/", formDataToSend, {
        headers: { "Content-Type": "multipart/form-data" },
      });
  
      if (response.status === 201 || response.status === 200) {
        localStorage.setItem("role", role);
        setSuccessMessage("Registration successful! Redirecting to login...");
        setTimeout(() => navigate("/login"), 2000);
      } else {
        setError("Registration failed. Please try again.");
      }
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };
  
  

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Left Side Image */}
      <div
        className="register-image bg-cover bg-center rounded-l-3xl"
        style={{ backgroundImage: "url('/images/exaple.png')", width: "50%", borderTopRightRadius: "50px" }}
      ></div>

      {/* Right Side Form */}
      <div className="w-1/2 flex flex-col justify-center items-center p-12 bg-white rounded-r-3xl shadow-lg relative">
        <h2 className="register-title text-3xl font-bold text-gray-800 mb-6">Create Account</h2>

        {error && <p className="text-red-500">{error}</p>}
        {successMessage && <p className="text-green-500">{successMessage}</p>}

        <form className="w-full max-w-md mt-10 space-y-6" onSubmit={handleRegister} encType="multipart/form-data">
          {/* Role Selection */}
          <select name="role" value={role} onChange={(e) => setRole(e.target.value)} className="register-input">
            <option value="student">Student</option>
            <option value="teacher">Teacher</option>
          </select>

          {/* Common Fields */}
          <input type="text" name="username" placeholder="Username" value={formData.username} onChange={handleChange} className="register-input" required />
          <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} className="register-input" required />
          <input type="text" name="mobile_number" placeholder="Mobile Number" value={formData.mobile_number} onChange={handleChange} className="register-input" required />
          <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} className="register-input" required />
          <input type="file" name="profile_pic" accept="image/*" onChange={handleFileChange} className="register-input" />

          {/* Teacher-Specific Fields */}
          {role === "teacher" && (
            <>
              <input type="number" name="experience" placeholder="Experience (Years)" value={formData.experience} onChange={handleChange} className="register-input" />
              <input type="text" name="qualifications" placeholder="Qualifications" value={formData.qualifications} onChange={handleChange} className="register-input" />
              <input type="text" name="subjects_taught" placeholder="Subjects Taught" value={formData.subjects_taught} onChange={handleChange} className="register-input" />
              <input type="date" name="joining_date" value={formData.joining_date} onChange={handleChange} className="register-input" />
            </>
          )}

          {/* Student-Specific Fields */}
          {role === "student" && (
            <>
              <input type="number" name="enrollment_year" placeholder="Enrollment Year" value={formData.enrollment_year} onChange={handleChange} className="register-input" />
              <input type="text" name="grade" placeholder="Grade" value={formData.grade} onChange={handleChange} className="register-input" />
              <input type="text" name="section" placeholder="Section" value={formData.section} onChange={handleChange} className="register-input" />
              <input type="text" name="parent_contact" placeholder="Parent Contact" value={formData.parent_contact} onChange={handleChange} className="register-input" />
            </>
          )}

          {/* Submit Button */}
          <button type="submit" className="w-full bg-blue-600 text-white p-3 rounded-md hover:bg-blue-700 transition duration-300" disabled={loading}>
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        {/* Login Redirect */}
        <p className="mt-4 text-sm text-gray-600">
          Already have an account?{" "}
          <span onClick={() => navigate("/login")} className="text-blue-500 hover:underline font-medium cursor-pointer">
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default Register;
