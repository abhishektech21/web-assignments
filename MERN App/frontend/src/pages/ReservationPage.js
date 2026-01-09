import React, { useState, useEffect } from "react";
import "../styles/Reservation.css";
import ReservationForm from "../components/ReservationForm";
import ReservationList from "../components/ReservationList";

// ===========================
// Reservation Page Component
// Main page for managing reservations
// ===========================
function ReservationPage({ currentUser, onLogout }) {
  const [reservations, setReservations] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch reservations on page load
  useEffect(() => {
    fetchReservations();
  }, []);

  // Fetch all reservations from backend
  const fetchReservations = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/reservations");
      const data = await response.json();

      if (response.ok) {
        setReservations(data.reservations);
        setError("");
      } else {
        setError("Failed to load reservations");
      }
    } catch (err) {
      setError("Error connecting to server");
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  // Handle new reservation creation
  const handleAddReservation = async (formData) => {
    try {
      const response = await fetch("/api/reservations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          userId: currentUser.userId,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Add new reservation to list
        setReservations([data.reservation, ...reservations]);
        setError("");
        return true;
      } else {
        setError(data.message || "Failed to create reservation");
        return false;
      }
    } catch (err) {
      setError("Error connecting to server");
      console.error("Create error:", err);
      return false;
    }
  };

  // Handle reservation update
  const handleUpdateReservation = async (id, formData) => {
    try {
      const response = await fetch(`/api/reservations/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        // Update reservation in list
        setReservations(
          reservations.map((res) => (res._id === id ? data.reservation : res))
        );
        setEditingId(null);
        setError("");
        return true;
      } else {
        setError(data.message || "Failed to update reservation");
        return false;
      }
    } catch (err) {
      setError("Error connecting to server");
      console.error("Update error:", err);
      return false;
    }
  };

  // Handle reservation deletion
  const handleDeleteReservation = async (id) => {
    if (window.confirm("Are you sure you want to delete this reservation?")) {
      try {
        const response = await fetch(`/api/reservations/${id}`, {
          method: "DELETE",
        });

        if (response.ok) {
          // Remove from list
          setReservations(reservations.filter((res) => res._id !== id));
          setError("");
        } else {
          setError("Failed to delete reservation");
        }
      } catch (err) {
        setError("Error connecting to server");
        console.error("Delete error:", err);
      }
    }
  };

  return (
    <div className="reservation-page">
      {/* Header with logout button */}
      <header className="page-header">
        <div className="header-content">
          <h1>Restaurant Table Reservations</h1>
          <div className="user-info">
            <span>Welcome, {currentUser.email}</span>
            <button onClick={onLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <div className="page-content">
        {error && <div className="error-message">{error}</div>}

        {/* Reservation form for creating/editing */}
        <div className="form-section">
          <ReservationForm
            onSubmit={
              editingId
                ? (data) => handleUpdateReservation(editingId, data)
                : handleAddReservation
            }
            isEditing={editingId !== null}
            onCancel={() => setEditingId(null)}
          />
        </div>

        {/* Reservations list */}
        <div className="list-section">
          {loading ? (
            <p className="loading">Loading reservations...</p>
          ) : (
            <ReservationList
              reservations={reservations}
              onEdit={(reservation) => setEditingId(reservation._id)}
              onDelete={handleDeleteReservation}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default ReservationPage;
