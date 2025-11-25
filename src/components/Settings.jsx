import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMoon, faSun, faLock, faBell, faTrash, faUser, faSignOutAlt, faGlobe,
  faDownload, faUpload, faCloud, faCamera, faShieldAlt
} from "@fortawesome/free-solid-svg-icons";
import "./css/Settings.css";

const Settings = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [language, setLanguage] = useState("English");

  const toggleDarkMode = () => setDarkMode(!darkMode);
  const toggleNotifications = () => setNotifications(!notifications);
  const toggleEmailNotifications = () => setEmailNotifications(!emailNotifications);
  const changeLanguage = (e) => setLanguage(e.target.value);

  return (
    <div className={`settings-container ${darkMode ? "dark-mode" : ""}`}>
      <h2 className="settings-title">⚙️ Settings</h2>

      {/* Profile Settings */}
      <div className="settings-section">
        <h3><FontAwesomeIcon icon={faUser} /> Profile Settings</h3>
        <input type="text" placeholder="Update Name" />
        <input type="email" placeholder="Update Email" />
        <input type="password" placeholder="Change Password" />
        <label className="file-upload">
          <FontAwesomeIcon icon={faCamera} /> Upload Profile Picture
          <input type="file" />
        </label>
        <button className="save-btn">Save Changes</button>
      </div>

      {/* Theme Settings */}
      <div className="settings-section">
        <h3><FontAwesomeIcon icon={darkMode ? faSun : faMoon} /> Theme</h3>
        <button className="toggle-btn" onClick={toggleDarkMode}>
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>

      {/* Notification Settings */}
      <div className="settings-section">
        <h3><FontAwesomeIcon icon={faBell} /> Notifications</h3>
        <label>
          <input type="checkbox" checked={notifications} onChange={toggleNotifications} /> Enable In-App Notifications
        </label>
        <label>
          <input type="checkbox" checked={emailNotifications} onChange={toggleEmailNotifications} /> Enable Email Notifications
        </label>
      </div>

      {/* Privacy & Security */}
      <div className="settings-section">
        <h3><FontAwesomeIcon icon={faLock} /> Privacy & Security</h3>
        <button className="secure-btn"><FontAwesomeIcon icon={faShieldAlt} /> Enable Two-Factor Authentication</button>
      </div>

      {/* Language Preferences */}
      <div className="settings-section">
        <h3><FontAwesomeIcon icon={faGlobe} /> Language Preferences</h3>
        <select value={language} onChange={changeLanguage} className="language-select">
          <option>English</option>
          <option>Spanish</option>
          <option>French</option>
          <option>German</option>
          <option>Chinese</option>
        </select>
      </div>

      {/* App Settings */}
      <div className="settings-section">
        <h3>🛠 App Settings</h3>
        <button className="clear-btn">Clear Cache</button>
        <button className="reset-btn">Reset Preferences</button>
      </div>

      {/* Backup & Restore */}
      <div className="settings-section">
        <h3><FontAwesomeIcon icon={faCloud} /> Backup & Restore</h3>
        <button className="backup-btn"><FontAwesomeIcon icon={faUpload} /> Backup to Cloud</button>
        <button className="restore-btn"><FontAwesomeIcon icon={faDownload} /> Restore Settings</button>
      </div>

      {/* Download Account Data */}
      <div className="settings-section">
        <h3><FontAwesomeIcon icon={faDownload} /> Download Account Data</h3>
        <button className="download-btn">Export Data</button>
      </div>

      {/* Account Actions */}

    </div>
  );
};

export default Settings;
