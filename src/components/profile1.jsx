import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate for redirection
import axios from "axios";
import "./css/Profile1.css";

const Profile1 = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate(); // Initialize navigation

  useEffect(() => {
    const token = localStorage.getItem("accessToken");

    if (!token) {
      alert("No access token found!");
      setLoading(false);
      return;
    }

    axios
      .get("https://course-management-system-wrp5.onrender.com/profile/", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((response) => {
        console.log("API Response:", response.data);
        setUser(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching user profile:", error);
        setLoading(false);
      });
  }, []);

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("accessToken"); // Remove token
    navigate("/login"); // Redirect to login page
  };

  if (loading) return <h2>Loading profile...</h2>;
  if (!user) return <h2>Error: User data not available</h2>;

  const imageUrl =
    user.profile_pic && user.profile_pic !== "/default-avatar.png"
      ? user.profile_pic.startsWith("http")
        ? user.profile_pic
        : `https://course-management-system-wrp5.onrender.com${user.profile_pic}`
      : "/default-avatar.png";

  return (
    <div className="profile-container">
      <div className="profile-header">
        <img
          src={imageUrl}
          alt="Profile"
          className="profile-picture"
          onError={(e) => (e.target.src = "/default-avatar.png")}
        />
        <h2>{user.username || "Unknown User"}</h2>
        <p>{user.bio || "No bio available"}</p>
        <p><strong>Role:</strong> {user.role || "N/A"}</p>

        {/* 🔹 Logout Button */}
        <button className="logout-button" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="profile-details">
        <div className="profile-item"><strong>Email:</strong> {user.email || "N/A"}</div>
        <div className="profile-item"><strong>Mobile Number:</strong> {user.mobile_number || "N/A"}</div>
      </div>

      {user.role === "Teacher" && user.teacher_details && (
        <div className="role-details teacher-details">
          <h3>Teacher Information</h3>
          <div className="profile-item"><strong>Experience:</strong> {user.teacher_details.experience} years</div>
          <div className="profile-item"><strong>Qualifications:</strong> {user.teacher_details.qualifications}</div>
          <div className="profile-item"><strong>Subjects Taught:</strong> {user.teacher_details.subjects_taught}</div>
          <div className="profile-item"><strong>Joining Date:</strong> {user.teacher_details.joining_date}</div>
        </div>
      )}

      {user.role === "Student" && user.student_details && (
        <div className="role-details student-details">
          <h3>Student Information</h3>
          <div className="profile-item"><strong>Enrollment Year:</strong> {user.student_details.enrollment_year}</div>
          <div className="profile-item"><strong>Grade:</strong> {user.student_details.grade}</div>
          <div className="profile-item"><strong>Section:</strong> {user.student_details.section}</div>
          <div className="profile-item"><strong>Parent Contact:</strong> {user.student_details.parent_contact}</div>
        </div>
      )}
    </div>
  );
};

export default Profile1;
