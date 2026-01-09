# API Documentation - Restaurant Reservation System

## Base URL

```
http://localhost:5000
```

## Content-Type

All requests and responses use:

```
Content-Type: application/json
```

---

## Authentication Endpoints

### 1. Signup (Create New Account)

**Endpoint:** `POST /api/auth/signup`

**Description:** Create a new user account with email and password.

**Request Body:**

```json
{
  "email": "user@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Validation Rules:**

- Email is required
- Password is required (minimum 6 characters)
- Confirm password must match password
- Email must be unique (not already registered)

**Success Response (201 Created):**

```json
{
  "message": "User registered successfully",
  "userId": "507f1f77bcf86cd799439011",
  "email": "user@example.com"
}
```

**Error Response (400 Bad Request):**

```json
{
  "message": "All fields are required"
}
```

**Error Response (400 - Email Exists):**

```json
{
  "message": "Email already registered"
}
```

**Example using Fetch:**

```javascript
fetch("/api/auth/signup", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    email: "test@example.com",
    password: "password123",
    confirmPassword: "password123",
  }),
})
  .then((res) => res.json())
  .then((data) => console.log(data));
```

---

### 2. Login (User Authentication)

**Endpoint:** `POST /api/auth/login`

**Description:** Authenticate user with email and password.

**Request Body:**

```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Validation Rules:**

- Email is required
- Password is required
- Email must exist in database
- Password must match stored password

**Success Response (200 OK):**

```json
{
  "message": "Login successful",
  "userId": "507f1f77bcf86cd799439011",
  "email": "user@example.com"
}
```

**Error Response (400 Bad Request):**

```json
{
  "message": "Email and password required"
}
```

**Error Response (401 Unauthorized):**

```json
{
  "message": "Invalid email or password"
}
```

**Example using Fetch:**

```javascript
fetch("/api/auth/login", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    email: "test@example.com",
    password: "password123",
  }),
})
  .then((res) => res.json())
  .then((data) => {
    if (data.userId) {
      console.log("Login successful");
    }
  });
```

---

## Reservation Endpoints

### 3. Create Reservation

**Endpoint:** `POST /api/reservations`

**Description:** Create a new table reservation.

**Request Body:**

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "date": "2026-01-25",
  "time": "19:00",
  "guests": 4,
  "userId": "507f1f77bcf86cd799439011"
}
```

**Field Descriptions:**

- `name` (String, required): Guest name
- `email` (String, required): Guest email
- `phone` (String, required): Guest phone number
- `date` (String, required): Reservation date (YYYY-MM-DD format)
- `time` (String, required): Reservation time (HH:mm format)
- `guests` (Number, required): Number of guests
- `userId` (String, optional): ID of logged-in user

**Success Response (201 Created):**

```json
{
  "message": "Reservation created successfully",
  "reservation": {
    "_id": "607f1f77bcf86cd799439012",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "date": "2026-01-25",
    "time": "19:00",
    "guests": 4,
    "userId": "507f1f77bcf86cd799439011",
    "createdAt": "2026-01-07T10:30:00.000Z",
    "updatedAt": "2026-01-07T10:30:00.000Z"
  }
}
```

**Error Response (400 Bad Request):**

```json
{
  "message": "All fields are required"
}
```

---

### 4. Get All Reservations

**Endpoint:** `GET /api/reservations`

**Description:** Retrieve all table reservations.

**Request:** No body required

**Query Parameters:** None

**Success Response (200 OK):**

```json
{
  "message": "Reservations fetched successfully",
  "reservations": [
    {
      "_id": "607f1f77bcf86cd799439012",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "9876543210",
      "date": "2026-01-25",
      "time": "19:00",
      "guests": 4,
      "createdAt": "2026-01-07T10:30:00.000Z",
      "updatedAt": "2026-01-07T10:30:00.000Z"
    },
    {
      "_id": "607f1f77bcf86cd799439013",
      "name": "Jane Smith",
      "email": "jane@example.com",
      "phone": "9876543211",
      "date": "2026-01-26",
      "time": "20:00",
      "guests": 2,
      "createdAt": "2026-01-07T11:00:00.000Z",
      "updatedAt": "2026-01-07T11:00:00.000Z"
    }
  ]
}
```

**Example using Fetch:**

```javascript
fetch("/api/reservations")
  .then((res) => res.json())
  .then((data) => console.log(data.reservations));
```

---

### 5. Get Single Reservation

**Endpoint:** `GET /api/reservations/:id`

**Description:** Retrieve a specific reservation by ID.

**URL Parameters:**

- `id` (String, required): MongoDB reservation ID

**Success Response (200 OK):**

```json
{
  "message": "Reservation fetched successfully",
  "reservation": {
    "_id": "607f1f77bcf86cd799439012",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "date": "2026-01-25",
    "time": "19:00",
    "guests": 4,
    "createdAt": "2026-01-07T10:30:00.000Z",
    "updatedAt": "2026-01-07T10:30:00.000Z"
  }
}
```

**Error Response (404 Not Found):**

```json
{
  "message": "Reservation not found"
}
```

**Error Response (400 Bad Request):**

```json
{
  "message": "Invalid reservation ID"
}
```

**Example using Fetch:**

```javascript
const id = "607f1f77bcf86cd799439012";
fetch(`/api/reservations/${id}`)
  .then((res) => res.json())
  .then((data) => console.log(data.reservation));
```

---

### 6. Update Reservation

**Endpoint:** `PUT /api/reservations/:id`

**Description:** Update an existing reservation.

**URL Parameters:**

- `id` (String, required): MongoDB reservation ID

**Request Body:**

```json
{
  "name": "John Doe Updated",
  "email": "john.updated@example.com",
  "phone": "9876543210",
  "date": "2026-01-26",
  "time": "20:00",
  "guests": 5
}
```

**Validation Rules:**

- All fields are required
- ID must be valid MongoDB ID
- Reservation must exist

**Success Response (200 OK):**

```json
{
  "message": "Reservation updated successfully",
  "reservation": {
    "_id": "607f1f77bcf86cd799439012",
    "name": "John Doe Updated",
    "email": "john.updated@example.com",
    "phone": "9876543210",
    "date": "2026-01-26",
    "time": "20:00",
    "guests": 5,
    "createdAt": "2026-01-07T10:30:00.000Z",
    "updatedAt": "2026-01-07T11:45:00.000Z"
  }
}
```

**Error Response (404 Not Found):**

```json
{
  "message": "Reservation not found"
}
```

**Error Response (400 Bad Request):**

```json
{
  "message": "All fields are required"
}
```

**Example using Fetch:**

```javascript
const id = "607f1f77bcf86cd799439012";
fetch(`/api/reservations/${id}`, {
  method: "PUT",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    name: "Jane Doe",
    email: "jane@example.com",
    phone: "9876543210",
    date: "2026-01-27",
    time: "21:00",
    guests: 3,
  }),
})
  .then((res) => res.json())
  .then((data) => console.log(data.reservation));
```

---

### 7. Delete Reservation

**Endpoint:** `DELETE /api/reservations/:id`

**Description:** Delete a reservation.

**URL Parameters:**

- `id` (String, required): MongoDB reservation ID

**Request:** No body required

**Success Response (200 OK):**

```json
{
  "message": "Reservation deleted successfully",
  "reservation": {
    "_id": "607f1f77bcf86cd799439012",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "date": "2026-01-25",
    "time": "19:00",
    "guests": 4,
    "createdAt": "2026-01-07T10:30:00.000Z",
    "updatedAt": "2026-01-07T10:30:00.000Z"
  }
}
```

**Error Response (404 Not Found):**

```json
{
  "message": "Reservation not found"
}
```

**Error Response (400 Bad Request):**

```json
{
  "message": "Invalid reservation ID"
}
```

**Example using Fetch:**

```javascript
const id = "607f1f77bcf86cd799439012";
fetch(`/api/reservations/${id}`, {
  method: "DELETE",
})
  .then((res) => res.json())
  .then((data) => console.log("Deleted:", data.reservation));
```

---

## Error Handling

### Standard HTTP Status Codes Used:

- **200 OK** - Successful GET/PUT request
- **201 Created** - Successful POST request (resource created)
- **400 Bad Request** - Invalid input or validation error
- **401 Unauthorized** - Authentication failed (login)
- **404 Not Found** - Resource doesn't exist
- **500 Internal Server Error** - Server error

### Error Response Format:

```json
{
  "message": "Error description here",
  "error": "Optional error details"
}
```

---

## Testing the APIs

### Using Postman or Thunder Client:

1. **Signup:**

   - Method: POST
   - URL: `http://localhost:5000/api/auth/signup`
   - Body (JSON):
     ```json
     {
       "email": "test@example.com",
       "password": "password123",
       "confirmPassword": "password123"
     }
     ```

2. **Login:**

   - Method: POST
   - URL: `http://localhost:5000/api/auth/login`
   - Body (JSON):
     ```json
     {
       "email": "test@example.com",
       "password": "password123"
     }
     ```

3. **Create Reservation:**
   - Method: POST
   - URL: `http://localhost:5000/api/reservations`
   - Body (JSON):
     ```json
     {
       "name": "Test User",
       "email": "test@example.com",
       "phone": "1234567890",
       "date": "2026-01-25",
       "time": "19:00",
       "guests": 4,
       "userId": "copy-user-id-from-login"
     }
     ```

---

## Rate Limiting

Currently, there is no rate limiting. For production, implement rate limiting to prevent abuse.

---

## Security Notes

**Note:** This is a beginner project for college evaluation. For production:

- Hash passwords using bcrypt
- Implement JWT tokens
- Add HTTPS
- Implement rate limiting
- Add request validation middleware
- Implement proper authentication middleware

---

## Support

For issues or questions, refer to the main README.md file.
