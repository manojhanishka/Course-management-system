import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import "./css/CourseFileUpload.css";
const UploadCourseFiles = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const course_id = location.state?.courseId; // Retrieve courseId from state
  const [files, setFiles] = useState([]);
  const [isTeacher, setIsTeacher] = useState(false);
  const [fileTitle, setFileTitle] = useState("");
  const token = localStorage.getItem("accessToken");

  useEffect(() => {
    if (!course_id) {
      alert("Invalid course. Redirecting...");
      navigate("/"); // Redirect if course_id is missing
      return;
    }

    axios
      .get(`https://course-management-system-wrp5.onrender.com/courses/${course_id}/`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((response) => {
        setFiles(response.data.files || []);
        setIsTeacher(response.data.edit);
      })
      .catch((error) => console.error("Error fetching course files:", error));
  }, [course_id, token, navigate]);

  const handleFileUpload = (event) => {
    if (!course_id) return;

    const formData = new FormData();
    formData.append("file", event.target.files[0]);
    formData.append("title", fileTitle);
    formData.append("course", course_id);

    axios
      .post("https://course-management-system-wrp5.onrender.com/upload-course-file/", formData, {
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" },
      })
      .then((response) => {
        alert("File uploaded successfully!");
        setFiles([...files, response.data]);
      })
      .catch((error) => console.error("Error uploading file:", error));
  };

  return (
    <div className="upload-course-files">
      <h2>📂 Course Files</h2>

      {isTeacher && (
        <div className="upload-section">
          <input
            type="text"
            placeholder="Enter file title"
            value={fileTitle}
            onChange={(e) => setFileTitle(e.target.value)}
          />
          <input type="file" onChange={handleFileUpload} />
        </div>
      )}

<ul className="file-list">
  {files.map((file) => {
    const fileUrl = file.file.startsWith("http")
      ? file.file
      : `https://course-management-system-wrp5.onrender.com${file.file}`;
      console.log("Final File URL:", fileUrl);

    return (
      <li key={file.id}>
        <a href={fileUrl} target="_blank" rel="noopener noreferrer">
          {file.title}
        </a>
      </li>
    );
  })}
</ul>

    </div>
  );
};

export default UploadCourseFiles;
