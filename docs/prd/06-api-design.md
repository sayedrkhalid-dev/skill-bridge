# 6. API Design

## 6.1 RESTful Endpoints

> **Base URL:** `/api/v1`\
> **Authentication:** Better Auth + JWT

```typescript
// ===== BETTER AUTH ROUTES =====
POST   /api/auth/sign-up/email          // Register a new user
POST   /api/auth/sign-in/email          // Login user
POST   /api/auth/sign-out               // Logout current user
GET    /api/auth/get-session            // Get authenticated session
POST   /api/auth/forget-password        // Send password reset email
POST   /api/auth/reset-password         // Reset password
POST   /api/auth/send-verification-email // Send verification email
POST   /api/auth/verify-email           // Verify email address

// ===== COURSE ROUTES =====
GET    /api/v1/courses                  // List courses (filters, search & pagination)
GET    /api/v1/courses/featured         // Get featured courses
GET    /api/v1/courses/popular          // Get popular courses
GET    /api/v1/courses/:courseId        // Get course details
POST   /api/v1/courses                  // Create a course (Mentor only)
PATCH  /api/v1/courses/:courseId        // Update course (Owner Mentor only)
DELETE /api/v1/courses/:courseId        // Delete course (Owner Mentor/Admin)
GET    /api/v1/courses/:courseId/related // Get related courses
GET    /api/v1/courses/:courseId/curriculum // Get course curriculum

// ===== REVIEW ROUTES =====
GET    /api/v1/courses/:courseId/reviews // Get reviews for a course
POST   /api/v1/courses/:courseId/reviews // Add a review (Enrolled learner only)
PATCH  /api/v1/reviews/:reviewId         // Update own review
DELETE /api/v1/reviews/:reviewId         // Delete own review
POST   /api/v1/reviews/:reviewId/helpful // Mark review as helpful

// ===== CATEGORY ROUTES =====
GET    /api/v1/categories                // List all categories
GET    /api/v1/categories/:categoryId    // Get category details
GET    /api/v1/categories/:categoryId/courses // Get courses in a category

// ===== ENROLLMENT ROUTES =====
POST   /api/v1/courses/:courseId/enroll        // Enroll in a course
GET    /api/v1/users/me/enrollments            // Get current user's enrollments
GET    /api/v1/enrollments/:enrollmentId       // Get enrollment details
PATCH  /api/v1/enrollments/:enrollmentId/progress // Update learning progress
GET    /api/v1/enrollments/:enrollmentId/certificate // Download certificate

// ===== USER ROUTES =====
GET    /api/v1/users/me                   // Get current user profile
PATCH  /api/v1/users/me                   // Update current user profile
PATCH  /api/v1/users/me/password          // Change password
GET    /api/v1/users/me/wishlist          // Get wishlist
POST   /api/v1/users/me/wishlist/:courseId // Add course to wishlist
DELETE /api/v1/users/me/wishlist/:courseId // Remove course from wishlist
GET    /api/v1/users/me/learning          // Get learning dashboard
GET    /api/v1/users/me/stats             // Get user statistics

// ===== MENTOR ROUTES =====
GET    /api/v1/mentor/courses             // Get mentor's own courses
GET    /api/v1/mentor/stats               // Get mentor dashboard statistics

// ===== ADMIN ROUTES =====
GET    /api/v1/admin/users                // List all users
PATCH  /api/v1/admin/users/:userId/role   // Update user role
PATCH  /api/v1/admin/users/:userId/status // Update user status
GET    /api/v1/admin/courses              // List all courses
PATCH  /api/v1/admin/courses/:courseId    // Moderate course
GET    /api/v1/admin/enrollments          // List all enrollments
GET    /api/v1/admin/stats                // Get platform statistics
GET    /api/v1/admin/reports              // Generate platform reports
```

## 6.2 Request/Response Examples

### GET /api/v1/courses

Request

``` http
GET /api/v1/courses?page=1&limit=12&category=development&search=react&sort=rating
Authorization: Bearer <access_token>
```

Response

``` json
{
  "success": true,
  "message": "Courses retrieved successfully.",
  "data": {
    "courses": [],
    "pagination": {
      "currentPage":1,
      "totalPages":5,
      "totalItems":56,
      "itemsPerPage":12
    }
  }
}
```

### POST /api/v1/courses

``` json
{
  "title":"Advanced React",
  "description":"...",
  "category":"development",
  "price":79.99,
  "level":"advanced"
}
```

``` json
{
  "success":true,
  "message":"Course created successfully.",
  "data":{
    "courseId":"..."
  }
}
```

### Error Response

``` json
{
  "success":false,
  "message":"Validation failed.",
  "errors":[
    {
      "field":"title",
      "message":"Title is required."
    }
  ]
}
```

## 6.3 API Error Codes

  Code       HTTP   Description
  ---------- ------ -------------------------
  AUTH_001   401    Invalid credentials
  AUTH_002   401    Unauthorized
  AUTH_003   403    Forbidden
  AUTH_004   429    Too many requests
  VAL_001    400    Validation failed
  RES_001    404    Resource not found
  RES_002    409    Resource already exists
  PAY_001    402    Payment required
  SER_001    500    Internal server error

## 6.4 Authentication Flow

``` text
1. User signs in using Better Auth.
2. Better Auth authenticates the user.
3. Client receives an authenticated JWT/session.
4. Client sends:
   Authorization: Bearer <access_token>
5. Authentication middleware verifies JWT.
6. Authorization middleware checks roles.
```

## 6.5 API Versioning

All endpoints are versioned.

``` text
/api/v1/...
```

Future versions:

``` text
/api/v2/...
```
