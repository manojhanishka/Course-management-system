import React, { useState } from "react";
import { useLocation } from "react-router-dom";  // ✅ Import useLocation
import axios from "axios";
import "./css/AddAssignment.css";
const AddAssignment = () => {
    const location = useLocation();
    const courseId = location.state?.courseId;
console.log("📌 Received Course ID:", courseId); // Debugging


    // Handle case where courseId is missing
    if (!courseId) {
        return <p style={{ color: "red", fontWeight: "bold" }}>Error: No course selected!</p>;
    }

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [dueDate, setDueDate] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
    
        // Ensure courseId exists before sending request
        if (!courseId) {
            setError("Error: No course selected!");
            setLoading(false);
            return;
        }
    
        const payload = {
            course_id: String(courseId), // ✅ Ensure it's a string
            title,
            description,
            due_date: dueDate, // ✅ Ensure correct format
        };
    
        console.log("🚀 Sending Payload:", JSON.stringify(payload, null, 2)); // ✅ Debugging Output
    
        try {
            const response = await axios.post(
                "https://course-management-system-wrp5.onrender.com/assignments/create/",
                payload,
                {
                    headers: { 
                        "Authorization": `Bearer ${localStorage.getItem("accessToken")}`,
                        "Content-Type": "application/json",
                    },
                }
            );
    
            console.log("✅ Response:", response.data);  
            alert("Assignment added successfully!");
            setTitle("");
            setDescription("");
            setDueDate("");
        } catch (err) {
            console.error("❌ Error Response:", err.response?.data);
            setError(err.response?.data?.error || "Failed to add assignment.");
        }
    
        setLoading(false);
    };
    

    return (
        <div className="assignment-form">
            <h2>Add Assignment</h2>
            {error && <p className="error-text">{error}</p>}
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />
                <textarea
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                />
                <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    required
                />
                <button type="submit" disabled={loading}>
                    {loading ? "Adding..." : "Add Assignment"}
                </button>
            </form>
        </div>
    );
};

export default AddAssignment;
