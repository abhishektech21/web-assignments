# Notes REST API - Assignment 3 (Evaluation 2)

## Project Overview

A simple RESTful API for managing Blog posts/Notes using Node.js and Express.js. This project demonstrates fundamental backend concepts including CRUD operations, middleware, validation, and REST principles.

**Subject:** Web Technology  
**Student Level:** 2nd Year BE Computer Science  
**Assignment:** Evaluation 2

---

## Features Implemented

✅ **RESTful Routes:** Proper HTTP methods (GET, POST, PUT, DELETE)  
✅ **CRUD Operations:** Create, Read (all & single), Update, Delete notes  
✅ **Middleware for Validation:** Request body and field validation  
✅ **Middleware for Logging:** Console logging of incoming requests  
✅ **Optional Authentication:** Simple token-based check (commented out)  
✅ **In-Memory Storage:** Array-based data storage (no database)  
✅ **Error Handling:** Comprehensive error responses with proper HTTP status codes  
✅ **Bonus Features:** Health check & statistics endpoints

---

## Technologies Used

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework for routing and middleware
- **body-parser** - Middleware for parsing JSON request bodies

---

## Project Structure

```
Notes REST API/
│
├── server.js           # Main application file with all route handlers
├── package.json        # Project dependencies and metadata
└── README.md          # This file - documentation and testing guide
```

---

## Installation & Setup

### Step 1: Install Dependencies

```bash
npm install
```

This will install:

- express (web framework)
- body-parser (request parsing)

### Step 2: Run the Server

```bash
npm start
```

Or directly:

```bash
node server.js
```

You should see:

```
✓ Server is running on http://localhost:3000

📝 Available Endpoints:
   GET    http://localhost:3000/api/notes              - Get all notes
   GET    http://localhost:3000/api/notes/:id          - Get single note
   POST   http://localhost:3000/api/notes              - Create new note
   PUT    http://localhost:3000/api/notes/:id          - Update note
   DELETE http://localhost:3000/api/notes/:id          - Delete note
```

---

## API Endpoints

### 1. **GET /api/notes** - Retrieve All Notes

Fetches all notes stored in the system.

**Request:**

```http
GET http://localhost:3000/api/notes
```

**Response (200 OK):**

```json
{
  "message": "All notes retrieved successfully",
  "count": 2,
  "data": [
    {
      "id": 1,
      "title": "Getting Started with REST APIs",
      "content": "REST APIs are a fundamental concept...",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    },
    {
      "id": 2,
      "title": "Understanding Express Middleware",
      "content": "Middleware functions are functions that have access...",
      "createdAt": "2024-01-02T00:00:00.000Z",
      "updatedAt": "2024-01-02T00:00:00.000Z"
    }
  ]
}
```

---

### 2. **GET /api/notes/:id** - Retrieve Single Note

Fetches a specific note by its ID.

**Request:**

```http
GET http://localhost:3000/api/notes/1
```

**Response (200 OK):**

```json
{
  "message": "Note retrieved successfully",
  "data": {
    "id": 1,
    "title": "Getting Started with REST APIs",
    "content": "REST APIs are a fundamental concept...",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

**Response (404 Not Found):**

```json
{
  "message": "Note with ID 999 not found",
  "error": "Not Found"
}
```

---

### 3. **POST /api/notes** - Create New Note

Creates a new note with title and content.

**Request:**

```http
POST http://localhost:3000/api/notes
Content-Type: application/json

{
  "title": "My First Note",
  "content": "This is the content of my first note."
}
```

**Response (201 Created):**

```json
{
  "message": "Note created successfully",
  "data": {
    "id": 3,
    "title": "My First Note",
    "content": "This is the content of my first note.",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Validation Errors (400 Bad Request):**

Empty title:

```json
{
  "message": "Title is required and cannot be empty",
  "error": "Validation failed"
}
```

Empty content:

```json
{
  "message": "Content is required and cannot be empty",
  "error": "Validation failed"
}
```

---

### 4. **PUT /api/notes/:id** - Update Existing Note

Updates the title and/or content of an existing note.

**Request:**

```http
PUT http://localhost:3000/api/notes/1
Content-Type: application/json

{
  "title": "Updated Title",
  "content": "Updated content here"
}
```

**Response (200 OK):**

```json
{
  "message": "Note updated successfully",
  "data": {
    "id": 1,
    "title": "Updated Title",
    "content": "Updated content here",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-15T10:35:00.000Z"
  }
}
```

**Partial Update (update only title):**

```http
PUT http://localhost:3000/api/notes/1
Content-Type: application/json

{
  "title": "New Title Only"
}
```

**Response (404 Not Found):**

```json
{
  "message": "Note with ID 999 not found",
  "error": "Not Found"
}
```

---

### 5. **DELETE /api/notes/:id** - Delete a Note

Deletes a specific note by its ID.

**Request:**

```http
DELETE http://localhost:3000/api/notes/1
```

**Response (200 OK):**

```json
{
  "message": "Note deleted successfully",
  "data": {
    "id": 1,
    "title": "Getting Started with REST APIs",
    "content": "REST APIs are a fundamental concept...",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

**Response (404 Not Found):**

```json
{
  "message": "Note with ID 999 not found",
  "error": "Not Found"
}
```

---

## Bonus Endpoints

### 6. **GET /health** - Server Health Check

Checks if the server is running and available.

**Request:**

```http
GET http://localhost:3000/health
```

**Response (200 OK):**

```json
{
  "message": "Server is running",
  "timestamp": "2024-01-15T10:40:00.000Z",
  "environment": "Development"
}
```

---

### 7. **GET /api/notes/stats/count** - Get Statistics

Retrieves statistics about stored notes.

**Request:**

```http
GET http://localhost:3000/api/notes/stats/count
```

**Response (200 OK):**

```json
{
  "message": "Statistics retrieved successfully",
  "totalNotes": 2,
  "nextId": 3
}
```

---

## Middleware Explanation

### 1. **Logging Middleware**

```javascript
app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.path}`);
  next();
});
```

**Purpose:** Logs every incoming request with timestamp, HTTP method, and request path.

**Console Output Example:**

```
[10:30:45 AM] GET /api/notes
[10:31:02 AM] POST /api/notes
[10:31:15 AM] PUT /api/notes/1
```

---

### 2. **Request Validation Middleware**

```javascript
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
```

**Purpose:** Validates that POST and PUT requests have a non-empty request body.

---

### 3. **Authentication Middleware (Optional)**

```javascript
const authMiddleware = (req, res, next) => {
  const token = req.headers["authorization"];
  const VALID_TOKEN = "Bearer secret-token-12345";

  // Uncomment to enable authentication
  // if (token !== VALID_TOKEN) {
  //   return res.status(401).json({ message: 'Unauthorized' });
  // }

  next();
};
```

**Purpose:** Optional simple token-based authentication. Currently disabled by default.

**To Enable:** Uncomment the validation code and send token in request headers:

```http
GET http://localhost:3000/api/notes
Authorization: Bearer secret-token-12345
```

---

## Testing with Postman

### Setup:

1. Open Postman
2. Create a new request
3. Use the endpoints listed above

### Example Test Cases:

**Test 1: Get All Notes**

- Method: GET
- URL: `http://localhost:3000/api/notes`
- Expected Status: 200

**Test 2: Create New Note**

- Method: POST
- URL: `http://localhost:3000/api/notes`
- Headers: `Content-Type: application/json`
- Body (raw JSON):
  ```json
  {
    "title": "Test Note",
    "content": "This is a test note"
  }
  ```
- Expected Status: 201

**Test 3: Update Note**

- Method: PUT
- URL: `http://localhost:3000/api/notes/1`
- Headers: `Content-Type: application/json`
- Body:
  ```json
  {
    "title": "Updated Test Note",
    "content": "Updated content"
  }
  ```
- Expected Status: 200

**Test 4: Delete Note**

- Method: DELETE
- URL: `http://localhost:3000/api/notes/1`
- Expected Status: 200

**Test 5: Validation Test (Empty Body)**

- Method: POST
- URL: `http://localhost:3000/api/notes`
- Body: `{}`
- Expected Status: 400
- Expected Response: Validation error message

---

## Testing with cURL (Command Line)

### Get All Notes:

```bash
curl http://localhost:3000/api/notes
```

### Create New Note:

```bash
curl -X POST http://localhost:3000/api/notes \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Note","content":"Test content"}'
```

### Get Single Note:

```bash
curl http://localhost:3000/api/notes/1
```

### Update Note:

```bash
curl -X PUT http://localhost:3000/api/notes/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Updated","content":"Updated content"}'
```

### Delete Note:

```bash
curl -X DELETE http://localhost:3000/api/notes/1
```

---

## Data Model

Each Note object has the following structure:

```javascript
{
  id: Number,              // Unique identifier (auto-generated)
  title: String,           // Note title (required, non-empty)
  content: String,         // Note content (required, non-empty)
  createdAt: Date,         // Creation timestamp
  updatedAt: Date          // Last update timestamp
}
```

**Example:**

```json
{
  "id": 1,
  "title": "Getting Started with REST APIs",
  "content": "REST APIs are a fundamental concept in web development...",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-15T10:35:00.000Z"
}
```

---

## Code Architecture

### File: server.js

**Structure:**

1. **Imports & Setup** - Express and middleware initialization
2. **Global Middleware** - Logging, validation, and auth
3. **Data Storage** - In-memory array and ID counter
4. **CRUD Routes** - All 5 REST operations
5. **Bonus Routes** - Health check and statistics
6. **Error Handling** - 404 and global error handlers
7. **Server Startup** - Listen on port 3000

**Key Design Principles:**

- ✅ Beginner-friendly code with detailed comments
- ✅ Clear separation of concerns (routes, middleware, data)
- ✅ Proper HTTP status codes (200, 201, 400, 404, 500)
- ✅ Consistent JSON response format
- ✅ Comprehensive error messages
- ✅ RESTful naming conventions

---

## Learning Outcomes

After completing this assignment, you should understand:

1. **RESTful API Design** - HTTP methods and their purposes
2. **Express Routing** - How to define and handle routes
3. **Middleware** - Request processing pipeline
4. **CRUD Operations** - Create, Read, Update, Delete patterns
5. **Validation** - Input validation and error handling
6. **HTTP Status Codes** - When and how to use them
7. **JSON Response Format** - Consistent API responses
8. **Backend Architecture** - Basic server structure

---

## Challenges Addressed

1. **API Routing and Middleware Logic:**

   - Implemented 5 RESTful routes with proper HTTP methods
   - Created reusable middleware for validation and logging
   - Proper middleware execution order and flow control

2. **Data Validation:**

   - Middleware validates request bodies
   - Field-level validation for title and content
   - Error responses with meaningful messages

3. **Error Handling:**
   - 404 responses for not found resources
   - 400 responses for validation failures
   - 201 responses for successful resource creation

---

## Future Enhancements

While keeping it beginner-friendly, possible improvements include:

- Use a database (MongoDB or SQLite) instead of in-memory storage
- Add pagination to GET /api/notes endpoint
- Implement proper JWT authentication
- Add search and filter functionality
- Create separate files for routes and middleware
- Add unit tests with Jest
- Deploy to cloud services (Heroku, AWS, etc.)

---

## Notes for Lab Evaluation

**Easy to Explain:**

- Show the console output with logging middleware
- Demonstrate each CRUD operation in Postman
- Show validation by sending empty body
- Explain the code structure (routes, middleware, data storage)

**Key Points to Highlight:**

1. RESTful design with proper HTTP methods
2. Middleware pattern for cross-cutting concerns
3. Validation before processing requests
4. Proper error handling and status codes
5. In-memory data structure with unique IDs

---

## Troubleshooting

**Port Already in Use:**

```bash
# Change PORT in server.js to 3001 or another available port
```

**Module Not Found Error:**

```bash
# Make sure to run: npm install
```

**CORS Issues (when calling from frontend):**

```bash
# Add CORS middleware (optional)
# npm install cors
# Then: const cors = require('cors'); app.use(cors());
```

---

## References

- [Express.js Documentation](https://expressjs.com/)
- [REST API Best Practices](https://restfulapi.net/)
- [HTTP Status Codes](https://httpwg.org/specs/rfc9110.html#status.codes)
- [Node.js Documentation](https://nodejs.org/docs/)

---

**Assignment Version:** 1.0  
**Last Updated:** January 2026  
**Status:** Ready for Evaluation
