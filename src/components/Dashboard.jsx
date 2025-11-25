import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./css/Dashboard.css"; // Ensure styles exist
import GreetingCard from "./GreetingCard"; 

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [courses, setCourses] = useState([]);
  const [allCourses, setAllCourses] = useState([]);
  const [showGreeting, setShowGreeting] = useState(false);

  const navigate = useNavigate();

  // ✅ Fetch user profile
  useEffect(() => {
    axios
      .get("https://course-management-system-wrp5.onrender.com/profile/", {
        headers: { Authorization: `Bearer ${localStorage.getItem("accessToken")}` },
      })
      .then((response) => {
        setUser(response.data);
        fetchCourses(response.data.role);
        console.log("User Data:", response.data); // Debugging user data
        console.log(response.data)
        const userId = response.data.id; // Assuming each user has a unique ID
        const storedUserId = localStorage.getItem("greetingUser");

        if (storedUserId !== userId.toString()) {
          setShowGreeting(true);
          localStorage.setItem("greetingUser", userId.toString()); // Store user ID to track login session
        }
      })
      
      .catch((error) => console.error("Error fetching user profile:", error));
  }, []);

  // ✅ Fetch user-specific courses
  const fetchCourses = (role) => {
    
    const endpoint = role === "Student" ? "/enrolled-courses/" : "/my-courses/";

    axios
      .get(`https://course-management-system-wrp5.onrender.com${endpoint}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("accessToken")}` },
      })
      .then((response) => setCourses(response.data))
      .catch((error) => console.error("Error fetching courses:", error));
  };

  // ✅ Fetch all available courses
  useEffect(() => {
    axios
      .get("https://course-management-system-wrp5.onrender.com/courses/")
      .then((response) => setAllCourses(response.data))
      .catch((error) => console.error("Error fetching all courses:", error));
  }, []);

  const handleCourseClick = (courseId) => {
    alert(courseId)
    navigate(`/course/${courseId}`); // Redirect to course details page
  };
  return (
    <div className={`dashboard-container ${showGreeting ? "blurred-bg" : ""}`}>
      {/* ✅ Greeting Card - Appears only once per login */}
      {showGreeting && user && <GreetingCard user={user} onClose={() => setShowGreeting(false)} />}

      {/* 🔹 Navbar */}
      <nav className="navbar">
        <h1 className="app-name">My Learning Hub</h1>
        <div className="navbar-right">
        <Link to="/profile1">
  {user?.profile_pic ? (
    <img 
      src={`https://course-management-system-wrp5.onrender.com${user.profile_pic}`} 
      alt="Profile" 
      className="profile-pic-navbar" 
    />
  ) : (
    <div className="default-avatar">👤</div>
  )}
</Link>

          <i className="fas fa-cog settings-icon" onClick={() => navigate("/settings")}></i>
        </div>
      </nav>

    
      {/* 🔹 Search Bar */}
      <div className="search-container">
  <input type="text" placeholder="Search courses..." className="search-bar" />
  <i className="fas fa-search search-icon"></i> {/* Search icon inside container */}
</div>


      {/* 🔹 Banner Image */}
      <div className="banner">
        <img src="/images/banner.jpg" alt="Learning Hub Banner" className="banner-image" />
       
      </div>
      <div className="welcome-message">
          <h1>Welcome to Learning Hub!</h1>
          <p>Your journey to knowledge starts here. Explore courses and expand your skills.</p>
        </div>

      {/* 🔹 Upload Course Button (Visible for Teachers) */}
      {user?.role === "Teacher" && (
        <div className="upload-course-btn">
          <button className="highlight-button" onClick={() => navigate("/upload-course")}>
            Upload Course
          </button>
        </div>
      )}

     {/* 🔹 User-Specific Courses */}
<div className="courses-section">
  <h2>{user?.role === "Student" ? "Enrolled Courses" : "My Courses"}</h2>
  <div className="course-cards">
    {courses.length > 0 ? (
      courses.map((course) => (
        <div key={course.id} className="course-card" onClick={() => handleCourseClick(course.course_id)}>
          
          {/* ✅ Corrected Thumbnail Rendering */}
          {course.thumbnail ? (
            <img 
              src={course.thumbnail.startsWith("http") ? course.thumbnail : `https://course-management-system-wrp5.onrender.com${course.thumbnail}`} 
              alt={course.title} 
              className="course-thumbnail" 
              onError={(e) => (e.target.src = "/default-thumbnail.png")} // Fallback Image
            />
          ) : (
            <div className="no-thumbnail">📚 No Thumbnail</div>
          )}

          <h3><strong>Title:</strong>{course.title}</h3>
          <p><strong>Description:</strong>{course.description}</p>
          <p><strong>Lessons:</strong> {course.total_lessons}</p>
          {user?.role === "Teacher" && <p><strong>Students:</strong> {course.total_students}</p>}
          
        </div>
      ))
    ) : (
      <p>No courses available.</p>
    )}
  </div>
</div>


      {/* 🔹 All Available Courses */}
      <div className="courses-section">
        <h2>All Available Courses</h2>
        <div className="course-cards">
          {allCourses.length > 0 ? (
            allCourses.map((course) => (
              <div key={course.id} className="course-card"   onClick={() => handleCourseClick(course.id)}>
               {course.thumbnail ? (
                  <img src={course.thumbnail} alt={course.title} className="course-thumbnail" />
                ) : (
                  <div className="no-thumbnail">📚 No Thumbnail</div>
                )}

                
                <h3>{course.title}</h3>
                <p>{course.description}</p>
                <p><strong>Lessons:</strong> {course.total_lessons}</p>
                <p><strong>Teacher ID:</strong> {course.teacher}</p>
              </div>
              
            ))
          ) : (
            <p>No courses available.</p>
          )}
        </div>{/* 🔹 Career Growth Section */}
<div className="career-growth-section">
  <h2>Invest in Your Career</h2>
  <div className="career-cards">
    <div className="career-card">
      <i className="fas fa-lightbulb career-icon"></i>
      <h3>Explore New Skills</h3>
      <p>Access 10,000+ courses in AI, business, technology, and more.</p>
    </div>

    <div className="career-card">
      <i className="fas fa-certificate career-icon"></i>
      <h3>Earn Valuable Credentials</h3>
      <p>Get certificates for every course you finish and boost your chances of getting hired after your trial ends at no additional cost.</p>
    </div>

    <div className="career-card">
      <i className="fas fa-user-graduate career-icon"></i>
      <h3>Learn from the Best</h3>
      <p>Take your skills to the next level with expert-led courses and Coursera Coach, your AI-powered guide.</p>
    </div>
  </div>
</div>
{/* 🔹 Second Banner Above Learning Section */}
<div className="banner-container">
  <img src="/images/banner1.jpg" alt="Inspiring Learning" className="banner-image" />
  
</div>

  </div>
{/* 🔹 Learning Focused on Your Goals - Card Container */}
<div className="learning-card-container">
  <h2 className="learning-title">Learning Focused on Your Goals</h2>

  <div className="learning-card-content">
    {/* 🔹 Left Section: Learning Benefits */}
    <div className="learning-left">
      <div className="learning-card">
        <i className="fas fa-chalkboard-teacher learning-icon"></i>
        <div>
          <h3>Hands-on Training</h3>
          <p>Upskill effectively with AI-powered coding exercises, practice tests, and quizzes.</p>
        </div>
      </div>

      <div className="learning-card">
        <i className="fas fa-award learning-icon"></i>
        <div>
          <h3>Certification Prep</h3>
          <p>Prep for industry-recognized certifications by solving real-world challenges and earning badges along the way.</p>
        </div>
      </div>
      

      <div className="learning-card">
        <i className="fas fa-chart-line learning-icon"></i>
        <div>
          <h3>Insights and Analytics</h3>
          <p><strong>Enterprise Plan:</strong> Fast-track goals with advanced insights plus a dedicated customer success team to help drive effective learning.</p>
        </div>
      </div>

      <div className="learning-card">
        <i className="fas fa-users learning-icon"></i>
        <div>
          <h3>Customizable Content</h3>
          <p><strong>Enterprise Plan:</strong> Create tailored learning paths for team and organization goals and even host your own content and resources.</p>
        </div>
      </div>
    </div>

    {/* 🔹 Right Section: Image Card with Shadow */}
    <div className="learning-right">
      <div className="image-card">
        <img src="/images/learning.jpg" alt="Learning Growth" className="learning-image" />
        <div className="image-card-overlay">
          <h3>Accelerate Your Learning Journey 🚀</h3>
          <p>Join thousands of learners taking their skills to the next level.</p>
        </div>
      </div>
    </div>
    
  </div>
  
</div>
<div className="start-journey">
        <h2>Start Your Journey Today</h2>
        <p>Take the first step toward mastering new skills and enhancing your career growth.</p>
      </div>
{/* Footer - Copyright */}
<footer className="dashboard-footer">
        <p>© {new Date().getFullYear()} Learning Hub. All rights reserved.</p>
        <p>Empowering learners with knowledge and skill-building opportunities.</p>
      </footer>
    </div>
    
  );
};

export default Dashboard;
