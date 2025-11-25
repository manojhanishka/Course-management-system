import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import "./css/UploadCourse.css";

const UploadCourse = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const existingCourse = location.state?.course || null; // Get course from navigation state

  const [formData, setFormData] = useState({
    title: existingCourse?.title || "",
    description: existingCourse?.description || "",
    start_date: existingCourse?.start_date || "",
    end_date: existingCourse?.end_date || "",
    total_lessons: existingCourse?.total_lessons || "",
    thumbnail: null, // Ensure file uploads work
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const isEditing = Boolean(existingCourse);
  const token = localStorage.getItem("accessToken");

  // Handle text input changes
  const handleChange = (e) => {
    if (e.target.name === "thumbnail") {
      setFormData({ ...formData, thumbnail: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!token) {
      setError("Authentication error. Please log in again.");
      setLoading(false);
      return;
    }

    // ✅ Correctly format FormData (text + file separately)
    const formDataToSend = new FormData();
    formDataToSend.append("title", formData.title);
    formDataToSend.append("description", formData.description);
    formDataToSend.append("start_date", formData.start_date);
    formDataToSend.append("end_date", formData.end_date);
    formDataToSend.append("total_lessons", formData.total_lessons);
    
    if (formData.thumbnail) {
      formDataToSend.append("thumbnail", formData.thumbnail); // ✅ Append file properly
    }

    try {
      const url = isEditing
        ? `https://course-management-system-wrp5.onrender.com/edit-course/${existingCourse.id}/`
        : "https://course-management-system-wrp5.onrender.com/upload-course/";

      const method = isEditing ? "PUT" : "POST";

      await axios({
        method,
        url,
        data: formDataToSend,
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",  // ✅ Ensure correct content type
        },
      });

      alert(isEditing ? "Course updated successfully!" : "Course uploaded successfully!");
      navigate("/dashboard");
    } catch (err) {
      setError("Failed to submit course. Please check your inputs.");
      console.error("Submission Error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload-container">
      <h2>{isEditing ? "Edit Course" : "Upload a New Course"}</h2>
      {error && <p className="error-message">{error}</p>}

      <form onSubmit={handleSubmit} className="upload-form">
        <input type="text" name="title" value={formData.title} placeholder="Course Title" onChange={handleChange} required />
        <textarea name="description" value={formData.description} placeholder="Course Description" onChange={handleChange} required></textarea>
        <input type="date" name="start_date" value={formData.start_date} onChange={handleChange} required />
        <input type="date" name="end_date" value={formData.end_date} onChange={handleChange} required />
        <input type="number" name="total_lessons" value={formData.total_lessons} placeholder="Total Lessons" onChange={handleChange} required />
        
        <label>Thumbnail:</label>
        <input type="file" name="thumbnail" accept="image/*" onChange={handleChange} />
        {isEditing && existingCourse.thumbnail && (
          <img src={existingCourse.thumbnail} alt="Current Thumbnail" width="150" />
        )}

        <button type="submit" disabled={loading}>{loading ? "Saving..." : isEditing ? "Update Course" : "Upload Course"}</button>
      </form>
    </div>
  );
};

export default UploadCourse;
