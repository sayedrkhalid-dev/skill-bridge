# 5. Database Schema

> **Database:** MongoDB\
> **Driver:** MongoDB Native Driver\
> **Authentication:** Better Auth + JWT

> **Note:** Authentication, sessions, and account management are handled
> by Better Auth. The collections documented below represent the
> application's domain models.

## 5.1 MongoDB Collections

### User Collection

``` ts
interface User {
  _id: ObjectId;
  name: string;                 // Required, 2-50 chars
  email: string;                // Unique, indexed
  role: "learner" | "mentor" | "admin";
  avatar: string;
  bio: string;
  expertise: string[];          // Mentor only (max 5)
  wishlist: ObjectId[];
  notifications: {
    email: boolean;
    courseUpdates: boolean;
    promotions: boolean;
  };
  socialLinks: {
    github?: string;
    linkedin?: string;
    website?: string;
    twitter?: string;
  };
  isActive: boolean;
  emailVerified: boolean;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

### Course Collection

``` ts
interface Course {
  _id: ObjectId;
  mentorId: ObjectId;
  categoryId: ObjectId;
  title: string;
  subtitle: string;
  description: string;
  thumbnail: string;
  level: "beginner" | "intermediate" | "advanced";
  language: string;
  price: number;
  duration: string;
  learningOutcomes: string[];
  requirements: string[];
  targetAudience: string[];
  tags: string[];
  rating: number;           // Cached average
  reviewCount: number;      // Cached
  enrollmentCount: number;  // Cached
  status: "draft" | "review" | "published" | "archived";
  isFeatured: boolean;
  isPopular: boolean;
  views: number;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
```

### Section Collection

``` ts
interface Section {
  _id: ObjectId;
  courseId: ObjectId;
  title: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}
```

### Lesson Collection

``` ts
interface Lesson {
  _id: ObjectId;
  sectionId: ObjectId;
  title: string;
  description: string;
  videoUrl: string;
  duration: string;
  isPreview: boolean;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}
```

### Enrollment Collection

``` ts
interface Enrollment {
  _id: ObjectId;
  userId: ObjectId;
  courseId: ObjectId;
  paymentId?: ObjectId;
  progress: number;
  completedLessons: ObjectId[];
  status: "active" | "completed" | "dropped";
  certificateUrl?: string;
  enrolledAt: Date;
  completedAt?: Date;
}
```

### Review Collection

``` ts
interface Review {
  _id: ObjectId;
  courseId: ObjectId;
  userId: ObjectId;
  rating: number;
  comment: string;
  helpful: number;
  helpfulUsers: ObjectId[];
  isEdited: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

### Payment Collection

``` ts
interface Payment {
  _id: ObjectId;
  enrollmentId: ObjectId;
  userId: ObjectId;
  amount: number;
  currency: string;
  provider: "stripe" | "sslcommerz" | "paypal";
  transactionId: string;
  status: "pending" | "completed" | "failed" | "refunded";
  paidAt?: Date;
  createdAt: Date;
}
```

### Category Collection

``` ts
interface Category {
  _id: ObjectId;
  name: string;
  slug: string;
  description: string;
  icon: string;
  imageUrl: string;
  courseCount: number;
  isActive: boolean;
  createdAt: Date;
}
```

### Notification Collection

``` ts
interface Notification {
  _id: ObjectId;
  userId: ObjectId;
  type: "course" | "review" | "payment" | "system";
  title: string;
  message: string;
  link: string;
  isRead: boolean;
  createdAt: Date;
  expiresAt?: Date;
}
```

## 5.2 Indexes

``` javascript
db.users.createIndex({ email: 1 }, { unique: true });
db.users.createIndex({ role: 1 });

db.courses.createIndex({ mentorId: 1 });
db.courses.createIndex({ categoryId: 1 });
db.courses.createIndex({ status: 1 });
db.courses.createIndex({ title: "text", description: "text" });

db.sections.createIndex({ courseId: 1, order: 1 });

db.lessons.createIndex({ sectionId: 1, order: 1 });

db.enrollments.createIndex({ userId: 1, courseId: 1 }, { unique: true });

db.reviews.createIndex({ courseId: 1, userId: 1 }, { unique: true });

db.payments.createIndex({ transactionId: 1 }, { unique: true });
```

## 5.3 Relationships

``` text
User (1) --------< Course (M)
User (1) --------< Enrollment (M)
User (1) --------< Review (M)

Category (1) ----< Course (M)

Course (1) ------< Section (M)
Section (1) -----< Lesson (M)

Course (1) ------< Enrollment (M)
Course (1) ------< Review (M)

Enrollment (1) -- Payment (1)
```

## 5.4 Data Validation Rules

### User

- `name`: 2-50 characters
- `email`: Valid email format
- `password`: Min 8 chars with special char
- `role`: ['learner', 'mentor', 'admin']
- `expertise`: Max 5 items

### Course

- `title`: 10-100 characters
- `description`: 50-2000 characters
- `price`: 0-10000
- `learningOutcomes`: Min 3 items
- `level`: ['beginner', 'intermediate', 'advanced']

### Review

- `rating`: 1-5
- `comment`: 10-1000 characters

### Enrollment

- `progress`: 0-100
- `status`: ['active', 'completed', 'dropped']

### Payment

-   `amount`: greater than 0
-   `transactionId`: unique
