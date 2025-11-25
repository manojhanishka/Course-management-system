import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { FaUserGraduate, FaChalkboardTeacher } from "react-icons/fa";
import { IoClose } from "react-icons/io5"; // Close icon for modal

const UserSelection = () => {
  const navigate = useNavigate();
  const [isModalOpen, setModalOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState("");

  const handleSelection = (role) => {
    setSelectedRole(role);
    setModalOpen(true); // Open the login popup
  };

  const handleLoginConfirm = () => {
    navigate("/login", { state: { role: selectedRole } });
  };

  return (
    <div className="relative flex flex-col justify-center items-center min-h-screen overflow-hidden bg-gradient-to-r from-purple-700 via-indigo-600 to-blue-500 animate-gradient-move p-4">
      {/* Heading Section */}
      <h2 className="text-5xl font-extrabold text-white mb-12 text-center drop-shadow-lg animate-fade-in">
        Choose Your Role
      </h2>

      {/* Role Selection Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 px-4 sm:px-16">
        {/* Student Card */}
        <div
          className="group flex flex-col items-center justify-center bg-white bg-opacity-20 backdrop-blur-lg rounded-3xl shadow-2xl p-10 cursor-pointer transform transition-all duration-500 hover:scale-110 hover:shadow-xl hover:bg-opacity-40 border border-white relative"
          onClick={() => handleSelection("student")}
        >
          <FaUserGraduate className="text-6xl text-blue-300 drop-shadow-md mb-6 group-hover:text-blue-500 transition-all duration-300" />
          <p className="text-2xl font-semibold text-white group-hover:text-blue-300 transition-all duration-300">
            Student
          </p>
          {/* Glow Effect */}
          <div className="absolute inset-0 rounded-3xl bg-blue-400 opacity-0 group-hover:opacity-20 blur-3xl transition-all duration-500"></div>
        </div>

        {/* Teacher Card */}
        <div
          className="group flex flex-col items-center justify-center bg-white bg-opacity-20 backdrop-blur-lg rounded-3xl shadow-2xl p-10 cursor-pointer transform transition-all duration-500 hover:scale-110 hover:shadow-xl hover:bg-opacity-40 border border-white relative"
          onClick={() => handleSelection("teacher")}
        >
          <FaChalkboardTeacher className="text-6xl text-green-300 drop-shadow-md mb-6 group-hover:text-green-500 transition-all duration-300" />
          <p className="text-2xl font-semibold text-white group-hover:text-green-300 transition-all duration-300">
            Teacher
          </p>
          {/* Glow Effect */}
          <div className="absolute inset-0 rounded-3xl bg-green-400 opacity-0 group-hover:opacity-20 blur-3xl transition-all duration-500"></div>
        </div>
      </div>

      {/* Footer */}
      <p className="text-white text-lg mt-12 opacity-70 animate-fade-in">
        Join our platform and start learning today! 🚀
      </p>

      {/* Modal for Login Confirmation */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-md z-50">
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-96 text-center animate-popup">
            <button
              className="absolute top-3 right-3 text-gray-600 hover:text-red-500 text-2xl"
              onClick={() => setModalOpen(false)}
            >
              <IoClose />
            </button>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Login as {selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)}?
            </h2>
            <p className="text-gray-600 mb-6">
              Proceed to the login page as a {selectedRole}.
            </p>
            <button
              onClick={handleLoginConfirm}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold shadow-md transition-all duration-300"
            >
              Confirm
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserSelection;
