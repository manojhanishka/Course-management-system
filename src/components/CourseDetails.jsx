import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "./css/CourseDetails.css";

const CourseDetails = () => {
  const { course_id } = useParams();
  const [course, setCourse] = useState(null);
  const [isTeacher, setIsTeacher] = useState(false);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [canEdit, setCanEdit] = useState(false);

  const navigate = useNavigate();
  const token = localStorage.getItem("accessToken");

  useEffect(() => {
    axios
      .get(`https://course-management-system-wrp5.onrender.com/courses/${course_id}/`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((response) => {
        setCourse(response.data);
        setIsTeacher(response.data.edit);
        setCanEdit(response.data.edit);
        setIsEnrolled(response.data.files !== undefined);
        console.log(response.data)
      })
      .catch((error) => console.error("Error fetching course details:", error));
  }, [course_id, token]);

  const handleEnroll = () => {
    axios
      .post(
        "https://course-management-system-wrp5.onrender.com/enroll/",
        { course: course_id },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      .then(() => {
        alert("Enrolled successfully!");
        setIsEnrolled(true);
      })
      .catch((error) => console.error("Error enrolling:", error));
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      axios
        .delete(`https://course-management-system-wrp5.onrender.com/course/delete/${course_id}/`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then(() => {
          alert("Course deleted successfully!");
          navigate("/");
        })
        .catch((error) => console.error("Error deleting course:", error));
    }
  };

  const handleAnnouncementSubmit = () => {
    navigate("/add-announcement");
  };

  const handleAssignmentSubmit = () => {
    navigate("/add-assignment", { state: { courseId: course_id } });
  };

  const handleUploadFile = () => {
    navigate("/course-file-upload", { state: { courseId: course_id } });
  };

  const handleDeleteFile = (fileId) => {
    if (window.confirm("Are you sure you want to delete this file?")) {
      axios
        .delete(`https://course-management-system-wrp5.onrender.com/course-file/delete/${fileId}/`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then(() => {
          alert("File deleted successfully!");
          setCourse((prevCourse) => ({
            ...prevCourse,
            files: prevCourse.files.filter((file) => file.id !== fileId),
          }));
        })
        .catch((error) => console.error("Error deleting file:", error));
    }
  };

  const handleDeleteAssignment = (assignmentId) => {
    if (window.confirm("Are you sure you want to delete this assignment?")) {
      axios
        .delete(`https://course-management-system-wrp5.onrender.com/assignments/${assignmentId}/`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then(() => {
          alert("Assignment deleted successfully!");
          setCourse((prevCourse) => ({
            ...prevCourse,
            assignments: prevCourse.assignments.filter(
              (assignment) => assignment.id !== assignmentId
            ),
          }));
        })
        .catch((error) => console.error("Error deleting assignment:", error));
    }
  };

  return (
    <div className="course-details">
      {course ? (
        <>
          <h2>{course.title}</h2>
          <p>{course.description}</p>

          <div className="course-meta">
            <p><strong>🏛 University:</strong> MVT University</p>
            <p><strong>👨‍🏫 Instructor:</strong> {course.teacher_name}</p>
            <p><strong>⭐ Rating:</strong> 4.7 (8,981 reviews)</p>
            <p><strong>⚡ Difficulty Level:</strong> Medium</p>
            <p><strong>⏳ Duration:</strong> {course.start_date} - {course.end_date}</p>
          </div>

          {canEdit && (
            <div className="teacher-options">
              <button onClick={() => navigate("/upload-course", { state: { course } })}>
                Edit Course
              </button>

              <button onClick={handleDelete} className="delete-btn">
                Delete Course
              </button>

              <label className="upload-label">
                Upload Course File
                <button onClick={handleUploadFile} />
              </label>
            </div>
          )}

          {!isTeacher && !isEnrolled && (
            <button onClick={handleEnroll} className="enroll-btn">
              Enroll in Course
            </button>
          )}

          {canEdit && (
            <div className="upload-section">
              
              <h3>📚 Upload Assignment</h3>
              <button onClick={handleAssignmentSubmit}>Upload Assignment</button>
            </div>
          )}

          {isEnrolled && (
            <>

              <h3>📚 Assignments</h3>
              <ul>
                {course.assignments?.map((assignment) => (
                  <li key={assignment.id}>
                    {assignment.title} - {assignment.description}
                    {canEdit && (
                      <button
                        className="delete-assignment-btn"
                        onClick={() => handleDeleteAssignment(assignment.id)}
                      >
                        ❌ Delete
                      </button>
                    )}
                  </li>
                ))}
              </ul>

              <h3>📂 Course Files</h3>
              <ul>
  {course.files?.map((file) => (
    <li key={file.id}>
      <a 
        href={`https://course-management-system-wrp5.onrender.com${file.file}`} 
        target="_blank" 
        rel="noopener noreferrer"
      >
        {file.title}
      </a>
      {canEdit && (
        <button className="delete-file-btn" onClick={() => handleDeleteFile(file.id)}>
          ❌ Delete
        </button>
      )}
    </li>
  ))}
</ul>

            </>
          )}
        </>
      ) : (
        <p>Loading course details...</p>
      )}
    </div>
  );
};

export default CourseDetails;
