import React, { useState } from "react";
import "./App.css";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ReservationPage from "./pages/ReservationPage";

// ===========================
// Main App Component
// Manages overall application state and routing
// ===========================
function App() {
  // State to manage current page (login, signup, or reservations)
  const [currentPage, setCurrentPage] = useState("login");

  // State to store logged-in user information
  const [currentUser, setCurrentUser] = useState(null);

  // Handle successful login
  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    setCurrentPage("reservations");
  };

  // Handle signup - redirect to login
  const handleSignupSuccess = () => {
    setCurrentPage("login");
  };

  // Handle logout - clear user and go back to login
  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentPage("login");
  };

  // Render based on current page
  return (
    <div className="app">
      {currentPage === "login" && (
        <LoginPage
          onLoginSuccess={handleLoginSuccess}
          onSwitchToSignup={() => setCurrentPage("signup")}
        />
      )}

      {currentPage === "signup" && (
        <SignupPage
          onSignupSuccess={handleSignupSuccess}
          onSwitchToLogin={() => setCurrentPage("login")}
        />
      )}

      {currentPage === "reservations" && currentUser && (
        <ReservationPage currentUser={currentUser} onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;
