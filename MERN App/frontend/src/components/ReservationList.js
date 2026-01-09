import React from "react";
import "../styles/ReservationList.css";

// ===========================
// Reservation List Component
// Displays all reservations in a table
// ===========================
function ReservationList({ reservations, onEdit, onDelete }) {
  // Format date for display
  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "short", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  if (reservations.length === 0) {
    return (
      <div className="empty-list">
        <p>No reservations found. Create one to get started!</p>
      </div>
    );
  }

  return (
    <div className="list-container">
      <h2>All Reservations ({reservations.length})</h2>

      <table className="reservations-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Date</th>
            <th>Time</th>
            <th>Guests</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {reservations.map((reservation) => (
            <tr key={reservation._id}>
              <td>{reservation.name}</td>
              <td>{reservation.email}</td>
              <td>{reservation.phone}</td>
              <td>{formatDate(reservation.date)}</td>
              <td>{reservation.time}</td>
              <td>{reservation.guests}</td>
              <td className="actions">
                <button
                  onClick={() => onEdit(reservation)}
                  className="edit-btn"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(reservation._id)}
                  className="delete-btn"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ReservationList;
