# API Contract Documentation

This document defines the API contract between the frontend and backend for the Cogninode Employee Monitoring System.

## Base URL

```
Production: https://api.cogninode.com/v1
Development: http://localhost:3001/api
```

## Authentication

All API requests (except login) require authentication using JWT tokens.

### Headers

```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

### Error Responses

All endpoints may return the following error responses:

| Status Code | Description |
|-------------|-------------|
| 400 | Bad Request - Invalid input data |
| 401 | Unauthorized - Missing or invalid token |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource doesn't exist |
| 500 | Internal Server Error |

**Error Response Format:**
```json
{
  "success": false,
  "error": "Error type",
  "message": "Human-readable error message",
  "status": 400
}
```

---

## Authentication Endpoints

### POST /auth/login

Authenticate user and receive JWT token.

**Request Body:**
```json
{
  "username": "sanjay",
  "password": "cogninode"
}
```

**Validation Rules:**
- `username`: Required, string, min 3 characters
- `password`: Required, string, min 6 characters

**Success Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "EMP001",
      "username": "sanjay",
      "fullName": "Sanjay Kumar",
      "role": "Senior Manager",
      "email": "sanjay.kumar@cogninode.com"
    }
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "error": "Authentication failed",
  "message": "Invalid username or password",
  "status": 401
}
```

### POST /auth/logout

Invalidate current JWT token.

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Logout successful"
}
```

---

## Employee Endpoints

### GET /employees

Fetch all employees with optional filtering and pagination.

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10, max: 100)
- `role` (optional): Filter by role
- `search` (optional): Search by name, email, or employee ID

**Example:**
```
GET /employees?page=1&limit=10&role=Developer&search=john
```

**Success Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "EMP001",
      "fullName": "Sanjay Kumar",
      "email": "sanjay.kumar@cogninode.com",
      "phone": "+91 98765 43210",
      "role": "Senior Manager",
      "employeeId": "EMP001",
      "baseSalary": 85000,
      "createdAt": "2024-01-15T00:00:00.000Z",
      "updatedAt": "2024-01-15T00:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 50,
    "totalPages": 5
  }
}
```

### POST /employees

Create a new employee.

**Request Body:**
```json
{
  "fullName": "John Doe",
  "email": "john.doe@cogninode.com",
  "phone": "+91 98765 43215",
  "role": "Developer",
  "employeeId": "EMP006",
  "baseSalary": 55000
}
```

**Validation Rules:**
- `fullName`: Required, string, min 3 characters, max 100 characters
- `email`: Required, valid email format, unique
- `phone`: Required, valid phone format
- `role`: Required, string
- `employeeId`: Required, string, unique, alphanumeric
- `baseSalary`: Required, number, positive

**Success Response (201):**
```json
{
  "success": true,
  "message": "Employee created successfully",
  "data": {
    "id": "EMP006",
    "fullName": "John Doe",
    "email": "john.doe@cogninode.com",
    "phone": "+91 98765 43215",
    "role": "Developer",
    "employeeId": "EMP006",
    "baseSalary": 55000,
    "createdAt": "2024-11-28T13:45:00.000Z"
  }
}
```

### PUT /employees/:id

Update an existing employee.

**URL Parameters:**
- `id`: Employee ID (e.g., EMP001)

**Request Body:**
```json
{
  "fullName": "John Doe Updated",
  "email": "john.updated@cogninode.com",
  "phone": "+91 98765 43216",
  "role": "Senior Developer",
  "baseSalary": 65000
}
```

**Validation Rules:**
- Same as POST /employees (all fields optional)
- At least one field must be provided

**Success Response (200):**
```json
{
  "success": true,
  "message": "Employee updated successfully",
  "data": {
    "id": "EMP006",
    "fullName": "John Doe Updated",
    "email": "john.updated@cogninode.com",
    "phone": "+91 98765 43216",
    "role": "Senior Developer",
    "baseSalary": 65000,
    "updatedAt": "2024-11-28T14:00:00.000Z"
  }
}
```

### DELETE /employees/:id

Delete an employee.

**URL Parameters:**
- `id`: Employee ID (e.g., EMP001)

**Success Response (200):**
```json
{
  "success": true,
  "message": "Employee deleted successfully"
}
```

---

## Attendance Endpoints

### GET /attendance

Fetch attendance records with filtering.

**Query Parameters:**
- `page` (optional): Page number
- `limit` (optional): Items per page
- `date` (optional): Filter by date (YYYY-MM-DD)
- `employeeId` (optional): Filter by employee
- `startDate` (optional): Date range start
- `endDate` (optional): Date range end

**Example:**
```
GET /attendance?date=2024-11-28&employeeId=EMP001
```

**Success Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "ATT001",
      "employeeId": "EMP001",
      "employeeName": "Sanjay Kumar",
      "date": "2024-11-28",
      "loginTime": "09:00",
      "logoutTime": "18:00",
      "duration": "9h 0m",
      "taskStatus": "Completed",
      "isPresent": true,
      "createdAt": "2024-11-28T09:00:00.000Z",
      "updatedAt": "2024-11-28T18:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "totalPages": 10
  }
}
```

### POST /attendance

Create attendance record.

**Request Body:**
```json
{
  "employeeId": "EMP001",
  "employeeName": "Sanjay Kumar",
  "date": "2024-11-28",
  "loginTime": "09:00",
  "logoutTime": "18:00",
  "taskStatus": "Completed",
  "isPresent": true
}
```

**Validation Rules:**
- `employeeId`: Required, must exist
- `employeeName`: Required, string
- `date`: Required, valid date (YYYY-MM-DD)
- `loginTime`: Optional, time format (HH:MM)
- `logoutTime`: Optional, time format (HH:MM)
- `taskStatus`: Required, enum: ['Pending', 'In Progress', 'Completed']
- `isPresent`: Required, boolean

**Success Response (201):**
```json
{
  "success": true,
  "message": "Attendance record created",
  "data": {
    "id": "ATT123",
    "employeeId": "EMP001",
    "employeeName": "Sanjay Kumar",
    "date": "2024-11-28",
    "loginTime": "09:00",
    "logoutTime": "18:00",
    "duration": "9h 0m",
    "taskStatus": "Completed",
    "isPresent": true,
    "createdAt": "2024-11-28T09:00:00.000Z"
  }
}
```

### PUT /attendance/:id

Update attendance record.

**URL Parameters:**
- `id`: Attendance ID

**Request Body:**
```json
{
  "loginTime": "09:15",
  "logoutTime": "18:30",
  "taskStatus": "In Progress",
  "isPresent": true
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Attendance updated successfully",
  "data": {
    "id": "ATT123",
    "loginTime": "09:15",
    "logoutTime": "18:30",
    "duration": "9h 15m",
    "taskStatus": "In Progress",
    "updatedAt": "2024-11-28T18:30:00.000Z"
  }
}
```

---

## Leave Request Endpoints

### GET /leave-requests

Fetch leave requests with filtering.

**Query Parameters:**
- `page` (optional): Page number
- `limit` (optional): Items per page
- `status` (optional): Filter by status (Pending, Approved, Declined)
- `employeeId` (optional): Filter by employee

**Example:**
```
GET /leave-requests?status=Pending&employeeId=EMP001
```

**Success Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "LR001",
      "employeeId": "EMP002",
      "employeeName": "Sravan Reddy",
      "startDate": "2024-12-05",
      "endDate": "2024-12-07",
      "reason": "Family function",
      "status": "Pending",
      "appliedDate": "2024-11-25",
      "createdAt": "2024-11-25T10:00:00.000Z",
      "updatedAt": "2024-11-25T10:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 20,
    "totalPages": 2
  }
}
```

### POST /leave-requests

Create a leave request.

**Request Body:**
```json
{
  "employeeId": "EMP001",
  "employeeName": "Sanjay Kumar",
  "startDate": "2024-12-01",
  "endDate": "2024-12-03",
  "reason": "Vacation"
}
```

**Validation Rules:**
- `employeeId`: Required, must exist
- `employeeName`: Required, string
- `startDate`: Required, valid date (YYYY-MM-DD)
- `endDate`: Required, valid date (YYYY-MM-DD), must be >= startDate
- `reason`: Required, string, min 10 characters, max 500 characters

**Success Response (201):**
```json
{
  "success": true,
  "message": "Leave request submitted",
  "data": {
    "id": "LR123",
    "employeeId": "EMP001",
    "employeeName": "Sanjay Kumar",
    "startDate": "2024-12-01",
    "endDate": "2024-12-03",
    "reason": "Vacation",
    "status": "Pending",
    "appliedDate": "2024-11-28",
    "createdAt": "2024-11-28T10:00:00.000Z"
  }
}
```

### PUT /leave-requests/:id

Update leave request status (approve/decline).

**URL Parameters:**
- `id`: Leave request ID

**Request Body:**
```json
{
  "status": "Approved"
}
```

**Validation Rules:**
- `status`: Required, enum: ['Approved', 'Declined']

**Success Response (200):**
```json
{
  "success": true,
  "message": "Leave request updated",
  "data": {
    "id": "LR123",
    "status": "Approved",
    "updatedAt": "2024-11-28T14:00:00.000Z"
  }
}
```

---

## Payroll Endpoints

### POST /payroll/calculate

Calculate employee salary based on attendance and other factors.

**Request Body:**
```json
{
  "employeeId": "EMP001",
  "baseSalary": 85000,
  "daysWorked": 20,
  "totalWorkingDays": 22,
  "bonus": 5000,
  "deductions": 2000
}
```

**Validation Rules:**
- `employeeId`: Required, must exist
- `baseSalary`: Required, number, positive
- `daysWorked`: Required, number, 0-31
- `totalWorkingDays`: Required, number, positive
- `bonus`: Optional, number, default 0
- `deductions`: Optional, number, default 0

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "employeeId": "EMP001",
    "baseSalary": 85000,
    "daysWorked": 20,
    "totalWorkingDays": 22,
    "bonus": 5000,
    "deductions": 2000,
    "baseCalculation": 77272.73,
    "finalPayable": 80272.73,
    "breakdown": {
      "perDaySalary": 3863.64,
      "earnedSalary": 77272.73,
      "bonusAdded": 5000,
      "deductionsApplied": 2000
    }
  }
}
```

**Formula:**
```
baseCalculation = (baseSalary × daysWorked) / totalWorkingDays
finalPayable = baseCalculation + bonus - deductions
```

---

## Integration Notes for Backend Team

### Authentication
- Implement JWT-based authentication
- Token expiry: 24 hours recommended
- Include refresh token mechanism
- Store hashed passwords (bcrypt recommended)

### Database Schema Considerations
- Add indexes on frequently queried fields (employeeId, date, status)
- Implement soft deletes for employees (add `deletedAt` field)
- Add audit fields: `createdBy`, `updatedBy`, `deletedBy`
- Consider adding `version` field for optimistic locking

### Validation
- Implement server-side validation for all inputs
- Sanitize inputs to prevent SQL injection and XSS
- Validate date ranges (endDate >= startDate)
- Check for duplicate employee IDs and emails

### Business Logic
- Prevent deletion of employees with active leave requests
- Calculate duration automatically on backend when login/logout times change
- Send email notifications for leave approvals/declines
- Implement role-based access control (RBAC)

### Performance
- Implement pagination for all list endpoints
- Add caching for frequently accessed data
- Consider implementing GraphQL for flexible queries
- Add rate limiting to prevent abuse

### Error Handling
- Return consistent error format across all endpoints
- Log all errors with request context
- Don't expose sensitive information in error messages
- Implement proper HTTP status codes

### Frontend Integration Points

**In the frontend code, look for:**
1. `src/services/mockAPI.js` - Replace entire file with real API service
2. All components with `// TODO: Replace with real API call` comments
3. `AppContext.jsx` - Update state management to work with real API responses
4. Add proper error handling and loading states
5. Implement token storage and refresh logic

**Example real API service structure:**
```javascript
// src/services/api.js
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle token expiry
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
```
