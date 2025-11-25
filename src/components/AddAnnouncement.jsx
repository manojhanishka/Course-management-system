import React, { useState } from "react";
import axios from "axios";

const AddAnnouncement = ({ courseId }) => {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await axios.post(
        "https://course-management-system-wrp5.onrender.com/announcements/create/",
        { course: courseId, title, message },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      alert("Announcement added successfully!");
      setTitle("");
      setMessage("");
    } catch (err) {
      setError("Failed to add announcement. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div>
      <h2>Add Announcement</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add Announcement"}
        </button>
      </form>
    </div>
  );
};

export default AddAnnouncement;
