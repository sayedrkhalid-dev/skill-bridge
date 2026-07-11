# 2. User Stories & Personas

## 2.1 Personas

### Ayaan (Learner) - 24, Junior Frontend Developer

-   **Goals:** Learn in-demand skills, earn certificates, grow career
-   **Behaviors:** Compares courses, reads reviews, tracks progress
    regularly
-   **Pain Points:** Low-quality courses, outdated content, unclear
    learning paths
-   **Motivations:** Career growth, practical projects, affordable
    learning
-   **Tech Savvy:** High
-   **Location:** Remote

------------------------------------------------------------------------

### Emma (Mentor) - 33, Senior Software Engineer

-   **Goals:** Share knowledge, build a personal brand, generate
    recurring income
-   **Behaviors:** Publishes quality content, answers learner questions,
    updates courses frequently
-   **Pain Points:** Time-consuming course management, low engagement,
    content piracy
-   **Motivations:** Teaching, community impact, passive income
-   **Tech Savvy:** High
-   **Location:** Remote

------------------------------------------------------------------------

### David (Admin) - 30, Platform Administrator

-   **Goals:** Maintain platform quality, manage users, monitor growth
-   **Behaviors:** Reviews reports, moderates content, resolves user
    issues
-   **Pain Points:** Spam, fraudulent content, policy violations
-   **Motivations:** Platform reliability, user satisfaction, business
    growth
-   **Tech Savvy:** High
-   **Location:** Headquarters

------------------------------------------------------------------------

## 2.2 User Stories

### Authentication Stories

``` gherkin
As a visitor
I want to register using email or Google
So that I can access the platform securely

As a user
I want to verify my email
So that my account is trusted

As a returning user
I want to sign in securely
So that I can continue learning

As a user
I want to reset my password
So that I can recover my account

As a user
I want my session to remain active
So that I don't need to log in repeatedly
```

### Course Discovery Stories

``` gherkin
As a learner
I want to search courses by keyword
So that I can quickly find relevant courses

As a learner
I want to filter by category, level and price
So that I can narrow my options

As a learner
I want to sort by rating, popularity and newest
So that I can discover the best courses

As a learner
I want to view detailed course information
So that I can decide before enrolling
```

### Learning Stories

``` gherkin
As a learner
I want to enroll in a course
So that I can access its content

As a learner
I want to track my learning progress
So that I know what remains

As a learner
I want to save courses to my wishlist
So that I can purchase them later

As a learner
I want to download my certificate
So that I can showcase my achievement

As a learner
I want to leave a review
So that I can share my experience
```

### Mentor Stories

``` gherkin
As a mentor
I want to create courses
So that I can teach learners

As a mentor
I want to edit my courses
So that I can keep them up to date

As a mentor
I want to publish or unpublish courses
So that I can control availability

As a mentor
I want to view enrollment statistics
So that I can measure performance
```

### Admin Stories

``` gherkin
As an admin
I want to manage users
So that I can maintain platform integrity

As an admin
I want to review and moderate courses
So that only quality content is published

As an admin
I want to monitor platform analytics
So that I can make informed decisions

As an admin
I want to review reports
So that I can resolve issues efficiently
```

## 2.3 User Journey Map

### Learner Journey

1.  Discover the platform through search, referrals, or social media.
2.  Register using Better Auth (email or Google).
3.  Explore courses using search and filters.
4.  Review course details, curriculum, and ratings.
5.  Enroll and begin learning.
6.  Complete lessons while tracking progress.
7.  Download certificate and submit a review.
8.  Return for additional courses.

### Mentor Journey

1.  Create an account.
2.  Complete mentor profile.
3.  Create a course with sections and lessons.
4.  Submit the course for review.
5.  Publish the approved course.
6.  Monitor enrollments, reviews, and performance.
7.  Update course content over time.

### Admin Journey

1.  Sign in to the admin dashboard.
2.  Review pending courses.
3.  Manage users and platform content.
4.  Monitor reports and analytics.
5.  Resolve issues and maintain platform quality.
