import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useState } from "react";
import './App.css';
import Header from "./Header";
import Login from "./Login";
import Signup from "./Signup";
import Events from "./Events";
import MyRegistrations from "./MyRegistrations";

function AppWrapper() {
  const location = useLocation();
  const [userName, setUserName] = useState("");

  const handleLogout = () => {
    setUserName(""); // Clear logged-in user
  };

  return (
    <div className="app-container">
      {/* Show header ONLY on /events page */}
      {location.pathname === "/events" && (
        <Header userName={userName} onLogout={handleLogout} />
      )}

      <Routes>
        <Route path="/" element={<Login onLogin={setUserName} />} />
        <Route path="/login" element={<Login onLogin={setUserName} />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/events" element={<Events />} />
        <Route path="/my-events" element={<MyRegistrations />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppWrapper />
    </BrowserRouter>
  );
}