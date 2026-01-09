// ============================================================
// NOTES REST API - Assignment 3 (Evaluation 2)
// Web Technology - 2nd Year BE Computer Science
//
// Description: Backend API for CRUD operations on Blog/Notes
// Technologies: Node.js, Express.js
// ============================================================

const express = require("express");
const bodyParser = require("body-parser");

// Initialize Express application
const app = express();
const PORT = 3000;

// ============================================================
// MIDDLEWARE SETUP
// ============================================================

// Parse incoming request bodies as JSON
app.use(bodyParser.json());

// Middleware 1: Custom Logging Middleware
// Logs every incoming request with timestamp, method, and path
app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.path}`);
  next();
});

// Middleware 2: Optional Token-based Authentication Middleware
// Simple authentication check - token can be passed in headers
const authMiddleware = (req, res, next) => {
  // Skip auth for health check endpoint
  if (req.path === "/health") {
    return next();
  }

  // For protected routes, check if token is provided
  const token = req.headers["authorization"];
  const VALID_TOKEN = "Bearer secret-token-12345"; // Simple token for demo

  // If token-based auth is required, uncomment the code below
  // if (token !== VALID_TOKEN) {
  //   return res.status(401).json({ message: 'Unauthorized. Invalid or missing token.' });
  // }

  next();
};

app.use(authMiddleware);

// Middleware 3: Request Validation Middleware
// Validates that request body is not empty for POST and PUT requests
const validateRequestBody = (req, res, next) => {
  if (["POST", "PUT"].includes(req.method)) {
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({
        message: "Request body cannot be empty",
        error: "Validation failed",
      });
    }
  }
  next();
};

app.use(validateRequestBody);

// ============================================================
// IN-MEMORY DATA STORAGE
// ============================================================

// Array to store notes/blog posts (in-memory storage)
// Each note object has: id, title, content, createdAt, updatedAt
let notes = [
  {
    id: 1,
    title: "Getting Started with REST APIs",
    content:
      "REST APIs are a fundamental concept in web development. They allow different clients to communicate with a server using HTTP methods.",
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
  {
    id: 2,
    title: "Understanding Express Middleware",
    content:
      "Middleware functions are functions that have access to the request object, response object, and the next function in the request-response cycle.",
    createdAt: new Date("2024-01-02"),
    updatedAt: new Date("2024-01-02"),
  },
];

// Global counter for generating unique note IDs
let nextId = 3;

// ============================================================
// CRUD ROUTE HANDLERS
// ============================================================

/**
 * ROUTE 1: GET /api/notes
 * Purpose: Retrieve all notes
 * Returns: Array of all notes
 * Status Code: 200 OK
 */
app.get("/api/notes", (req, res) => {
  res.status(200).json({
    message: "All notes retrieved successfully",
    count: notes.length,
    data: notes,
  });
});

/**
 * ROUTE 2: GET /api/notes/:id
 * Purpose: Retrieve a single note by ID
 * Parameters: id (note ID)
 * Returns: Single note object or error message
 * Status Code: 200 OK or 404 Not Found
 */
app.get("/api/notes/:id", (req, res) => {
  const noteId = parseInt(req.params.id);

  // Find the note with the given ID
  const note = notes.find((n) => n.id === noteId);

  if (!note) {
    return res.status(404).json({
      message: `Note with ID ${noteId} not found`,
      error: "Not Found",
    });
  }

  res.status(200).json({
    message: "Note retrieved successfully",
    data: note,
  });
});

/**
 * ROUTE 3: POST /api/notes
 * Purpose: Create a new note
 * Request Body: { title: string, content: string }
 * Returns: Created note object with ID and timestamps
 * Status Code: 201 Created
 * Validation: Title and content must not be empty
 */
app.post("/api/notes", (req, res) => {
  const { title, content } = req.body;

  // Validate that title and content are provided and not empty
  if (!title || !title.trim()) {
    return res.status(400).json({
      message: "Title is required and cannot be empty",
      error: "Validation failed",
    });
  }

  if (!content || !content.trim()) {
    return res.status(400).json({
      message: "Content is required and cannot be empty",
      error: "Validation failed",
    });
  }

  // Create new note object
  const newNote = {
    id: nextId++,
    title: title.trim(),
    content: content.trim(),
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  // Add note to the array
  notes.push(newNote);

  res.status(201).json({
    message: "Note created successfully",
    data: newNote,
  });
});

/**
 * ROUTE 4: PUT /api/notes/:id
 * Purpose: Update an existing note
 * Parameters: id (note ID)
 * Request Body: { title?: string, content?: string }
 * Returns: Updated note object
 * Status Code: 200 OK or 404 Not Found
 * Validation: At least one field (title or content) must be provided
 */
app.put("/api/notes/:id", (req, res) => {
  const noteId = parseInt(req.params.id);
  const { title, content } = req.body;

  // Find the note with the given ID
  const note = notes.find((n) => n.id === noteId);

  if (!note) {
    return res.status(404).json({
      message: `Note with ID ${noteId} not found`,
      error: "Not Found",
    });
  }

  // Update note fields if provided
  if (title && title.trim()) {
    note.title = title.trim();
  }

  if (content && content.trim()) {
    note.content = content.trim();
  }

  // Update the timestamp
  note.updatedAt = new Date();

  res.status(200).json({
    message: "Note updated successfully",
    data: note,
  });
});

/**
 * ROUTE 5: DELETE /api/notes/:id
 * Purpose: Delete a note by ID
 * Parameters: id (note ID)
 * Returns: Confirmation message with deleted note details
 * Status Code: 200 OK or 404 Not Found
 */
app.delete("/api/notes/:id", (req, res) => {
  const noteId = parseInt(req.params.id);

  // Find the index of the note
  const noteIndex = notes.findIndex((n) => n.id === noteId);

  if (noteIndex === -1) {
    return res.status(404).json({
      message: `Note with ID ${noteId} not found`,
      error: "Not Found",
    });
  }

  // Remove the note from the array
  const deletedNote = notes.splice(noteIndex, 1);

  res.status(200).json({
    message: "Note deleted successfully",
    data: deletedNote[0],
  });
});

// ============================================================
// BONUS ROUTES
// ============================================================

/**
 * ROUTE 6: GET /health
 * Purpose: Health check endpoint - useful for testing server availability
 * Returns: Server status information
 * Status Code: 200 OK
 */
app.get("/health", (req, res) => {
  res.status(200).json({
    message: "Server is running",
    timestamp: new Date(),
    environment: "Development",
  });
});

/**
 * ROUTE 7: GET /api/notes/stats/count
 * Purpose: Get statistics about stored notes
 * Returns: Total count of notes
 * Status Code: 200 OK
 */
app.get("/api/notes/stats/count", (req, res) => {
  res.status(200).json({
    message: "Statistics retrieved successfully",
    totalNotes: notes.length,
    nextId: nextId,
  });
});

// ============================================================
// ERROR HANDLING
// ============================================================

/**
 * 404 Error Handler
 * Handles requests to undefined routes
 */
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
    error: "The requested endpoint does not exist",
    path: req.path,
    method: req.method,
  });
});

/**
 * Global Error Handler
 * Catches any server errors
 */
app.use((err, req, res, next) => {
  console.error("Server Error:", err);
  res.status(500).json({
    message: "Internal Server Error",
    error: err.message || "Something went wrong",
  });
});

// ============================================================
// SERVER STARTUP
// ============================================================

// Start the Express server
app.listen(PORT, () => {
  console.log("");
  console.log("╔════════════════════════════════════════════════════════╗");
  console.log("║       NOTES REST API - Assignment 3 (Evaluation 2)     ║");
  console.log("║              Web Technology - Backend API              ║");
  console.log("╚════════════════════════════════════════════════════════╝");
  console.log("");
  console.log(`✓ Server is running on http://localhost:${PORT}`);
  console.log("");
  console.log("📝 Available Endpoints:");
  console.log(
    `   GET    http://localhost:${PORT}/api/notes              - Get all notes`
  );
  console.log(
    `   GET    http://localhost:${PORT}/api/notes/:id          - Get single note`
  );
  console.log(
    `   POST   http://localhost:${PORT}/api/notes              - Create new note`
  );
  console.log(
    `   PUT    http://localhost:${PORT}/api/notes/:id          - Update note`
  );
  console.log(
    `   DELETE http://localhost:${PORT}/api/notes/:id          - Delete note`
  );
  console.log("");
  console.log("🔧 Bonus Endpoints:");
  console.log(
    `   GET    http://localhost:${PORT}/health                 - Server health check`
  );
  console.log(
    `   GET    http://localhost:${PORT}/api/notes/stats/count  - Get statistics`
  );
  console.log("");
  console.log("💡 Testing Instructions:");
  console.log("   1. Use Postman or VS Code REST Client");
  console.log("   2. Test each CRUD operation");
  console.log("   3. Test validation middleware (send empty body)");
  console.log("   4. Check request logging in console");
  console.log("");
  console.log("Press Ctrl+C to stop the server");
  console.log("");
});

// ============================================================
// MODULE EXPORT (for testing purposes)
// ============================================================
module.exports = app;
