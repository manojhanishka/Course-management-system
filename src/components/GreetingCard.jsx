import React, { useEffect, useState } from "react";
import "./css/GreetingCard.css"; // Make sure to create this CSS file

const GreetingCard = ({ user, onClose }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 2000); // Show loading for 2 seconds
    setTimeout(onClose, 6000); // Auto-close after 6 seconds
  }, [onClose]);

  return (
    <div className="greeting-overlay">
      <div className="greeting-card">
        {loading ? (
          <div className="loading-spinner"></div>
        ) : (
          <>
            <img src={`https://course-management-system-wrp5.onrender.com${user.profile_pic}`} alt="Profile" className="profile-pic" />
            <h2>Welcome, {user.username}!</h2>
            <p>Role: <strong>{user.role}</strong></p>
            <p>Hope you have a great learning experience! 🚀</p>
          </>
        )}
      </div>
    </div>
  );
};

export default GreetingCard;
