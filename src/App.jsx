import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SplashScreen from "./components/SplashScreen";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";
import Profile1 from "./components/profile1";
import Settings from "./components/Settings";
import UploadCourse  from "./components/UploadCourse";
import CourseDetails from "./components/CourseDetails";
import AddAnnouncement from "./components/AddAnnouncement"; 
import AddAssignment from "./components/AddAssignment";
import UploadCourseFiles from "./components/CourseFileUpload";
import GreetingCard from "./components/GreetingCard";

function App() {
  return (
    
      <Routes>
        <Route path="/" element={<SplashScreen />} /> {/* ✅ Splash Screen */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/greeting-card" element={<GreetingCard />} />
        <Route path="/course/:course_id" element={<CourseDetails />} />
        <Route path="/upload-course" element={<UploadCourse />} />
        <Route path="/add-announcement" element ={<AddAnnouncement/>} />
        <Route path="/add-assignment" element ={<AddAssignment/>} />
        <Route path="/course-file-upload" element ={<UploadCourseFiles/>} />
        <Route path="/profile1" element={<Profile1 />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
   
  );
}

export default App;
