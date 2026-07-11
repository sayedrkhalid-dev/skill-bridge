# 3. Functional Requirements

## 3.1 Authentication System

### Register Page

**URL:** */auth/register*
**Access:** *Public*

**Fields:**
- Full Name (required, min 2 chars)
- Email (required, valid email format)
- Password (required, min 8 chars, special character)
- Confirm Password (required)
- Role: [Learner | Mentor] (radio button)
- Terms & Conditions (checkbox)

**Validations:**
- Email must be unique in database
- Password must meet complexity requirements
- Password and confirm password must match
- All fields must be filled

**Success Action:**
- Auto-login user after registration
- Redirect to `/dashboard`
- Send welcome email
- Create default user profile

### Login Page

**URL:** */auth/login*
**Access:** *Public*

**Fields:**
- Email (required)
- Password (required)
- Remember Me (checkbox)

**Features:**
- Show/hide password toggle
- Forgot password link
- Demo login button (auto-fill credentials)
- Google OAuth button (optional)

**Error Handling:**
- "Invalid credentials" - Generic security message
- "Account locked" - After 5 failed attempts
- Rate limiting: 10 attempts per 15 minutes

### Demo Login Configuration
```javascript
const DEMO_CREDENTIALS = {
  learner: {
    email: 'learner@skillbridge.com',
    password: 'Learner@123'
  },
  mentor: {
    email: 'mentor@skillbridge.com', 
    password: 'Mentor@123'
  },
  admin: {
    email: 'admin@skillbridge.com',
    password: 'Admin@123'
  }
}
```

**Password Requirements**

- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- At least one special character (!@#$%^&*)

## 3.2 Landing Page

### Navbar

**Structure:**

- Logo (left)
- Navigation Links (center)
  - Logged Out: Home, Courses, About, Contact
  - Logged In: Dashboard, My Courses, Messages, Logout

- Auth Buttons (right)
   - Logged Out: Login, Register
   - Logged In: Avatar dropdown with user info

**Behavior:**

- Fixed position on scroll with glass-morphism effect
- Background opacity transitions based on scroll position
- Mobile hamburger menu with slide animation
- Active route highlighting
- Dropdown menus for sub-navigation

### Hero Section

**Content:**

- Height: 65vh (viewport height)
- Main Headline: "Learn from Industry Experts"
- Subheadline: "Bridge the skills gap with personalized mentorship"
- Animated Search Bar with placeholder rotation
  - "Search for courses..."
  - "Find a mentor..."
  - "Explore topics..."
- CTA Button: "Get Started →"
- Trust badges: "1000+ Courses", "50+ Mentors", "4.8 Rating"

**Animation:**

- Background gradient animation
- Floating illustrations/icons
- Statistics counter animation
- Typewriter effect on headlines

### Sections (8 Required)

#### 1. How It Works

```gherkin
Layout: 3-step process with icons

Step 1: "Find Your Path"
  - Browse courses by category
  - Use filters to narrow down

Step 2: "Learn with Experts"
  - Enroll in courses
  - Access premium content

Step 3: "Achieve Your Goals"
  - Complete courses
  - Get certified
```

#### 2. Popular Categories

```gherkin
8 Categories with SVG icons:

- 💻 Development (12 courses)
- 🎨 Design (8 courses)
- 📊 Business (6 courses)
- 📈 Marketing (5 courses)
- 🔧 IT & Software (7 courses)
- 🏥 Health & Fitness (4 courses)
- 🎵 Music & Arts (3 courses)
- 📚 Languages (5 courses)

Interaction: Clickable card → Filtered course list
```

#### 3. Featured Courses

```
Carousel/Slider with 6 featured courses:

- Auto-rotate (5 sec interval)
- Manual navigation arrows
- Dots indicator for progress
- Pause on hover

Card Content:

- Course image (16:9) with overlay gradient
- Category badge
- Title (truncated to 2 lines)
- Mentor name with avatar
- Rating with stars (4.8) and count
- Price with original price strike-through
- Enroll button
```

#### 4. Top Mentors

```
Layout: 4 mentor cards in grid

Card Content:
- Profile photo (circle, 80px)
- Name & Title
- Specialization tags (max 3)
- Rating & courses count
- "View Profile" button

Interaction: On Hover subtle elevation + shadow
```

#### 5. Statistics

```gherkin
Animated counters with icons:
- 2,500+ Learners
- 150+ Mentors  
- 500+ Courses
- 98% Satisfaction Rate

Layout: 4 columns, centered
Background: Gradient contrasting section
Animation: Count up from 0
```

#### 6. Testimonials

```
Carousel with 6 testimonials
Each includes:
- Student photo (circle, 60px)
- Name & Title
- Course taken
- Rating (stars)
- Quote text (italic)
- Company logo (optional)

Auto-play with pause on hover
```

#### 7. Why Choose SkillBridge

```
Feature list (4 features):
✅ Expert Mentors
✅ Flexible Learning
✅ Affordable Pricing
✅ Community Support

Each: Icon + Title + Description
Layout: 2x2 grid with consistent cards
```

#### 8. Newsletter

```
Content:
- Heading: "Stay Updated"
- Subtext: "Get latest courses and updates delivered to your inbox"
- Email input field
- Subscribe button (primary)

Success: Thank you message with animation
Error: Invalid email validation with helpful message
```

### Footer

**Structure (5 columns):**

Column 1: Logo + Tagline
Column 2: Quick Links
  - About Us
  - Courses
  - Mentors
  - Blog
Column 3: Resources
  - Help Center
  - Privacy Policy
  - Terms of Service
  - Refund Policy
Column 4: Contact
  - Email: support@skillbridge.com
  - Phone: +1 (555) 123-4567
  - Address: 123 Learning St, SF, CA
Column 5: Social Links
  - Facebook, Twitter, LinkedIn, YouTube, Instagram

**Features:**

- All links functional with proper routing
- Newsletter signup (optional mini form)
- Copyright text with current year
- Responsive stacking on mobile

## 3.3 Course Listing Page

**URL:** */courses*

### Search Bar

**Position:** Top of page (sticky on scroll)

**Features:**
- Debounced search (300ms delay)
- Search suggestions dropdown
- Clear button (X icon)
- Keyboard support (Enter to search)
- Search history (optional)

### Filters Panel

**Position:** Left Sidebar (Desktop) / Top Accordion (Mobile)

**Filters:**

- **Category** (Multi-select checkbox)
  - Development (12)
  - Design (8)
  - Business (6)
  - Marketing (5)

- **Price Range** (Slider)
  - Range: $0 - $500
  - Steps: $5 increments
  - Display: Min-Max values with labels

- **Level** (Radio buttons)
  - All Levels
  - Beginner
  - Intermediate
  - Advanced

- **Rating** (Star filter)
  - ★ 4.5 & up
  - ★ 4.0 & up
  - ★ 3.5 & up
  - ★ 3.0 & up

- **Duration** (Checkbox)
  - Under 1 hour
  - 1-3 hours
  - 3-6 hours
  - 6+ hours

**Filter Interactions:**
- Real-time updates (no page reload)
- Clear all filters button
- Active filter count badge
- Apply/Reset buttons (mobile)

### Sorting Options

**Dropdown with options:**
- Relevance (default)
- Price: Low to High
- Price: High to Low
- Highest Rated
- Most Popular
- Newest First
- Oldest First

### Course Grid

**Layout:**
- Desktop: 4 cards per row (flexible grid)
- Tablet: 3 cards per row
- Mobile: 1 card per row (full width)

**Card Specifications:**

```
Card Container:
  Width: 280px (fixed)
  Height: 380px (fixed)
  Border Radius: 12px
  Background: white
  Box Shadow: 0 2px 8px rgba(0,0,0,0.08)
  Transition: all 0.3s ease

Card Content:
  [Image Container] - Height: 160px, Object-fit: cover
  [Category Badge] - Small, colored, positioned top-left
  [Title] - 2 lines max, ellipsis
  [Mentor Info] - Name with small avatar
  [Rating] - Stars (4.8) with review count
  [Price] - Bold, formatted currency
  [Duration] - Small icon + time
  [View Details Button] - Hover effect

Hover State:
  Transform: translateY(-4px)
  Box Shadow: 0 12px 24px rgba(0,0,0,0.12)
```

### Pagination

**Specifications:**
- 12 courses per page
- Show total count
- Previous / Next buttons
- Page numbers (1, 2, 3, ..., N)
- Current page highlight
- First/Last page navigation
- "Showing 1-12 of 56 results"
- Mobile: Simplified pagination (Prev/Next only)

### Empty State

When no courses found:
- Friendly illustration/icon
- "No courses match your criteria" heading
- Clear filters button (primary)
- Suggest popular categories
- "Browse all courses" link

## 3.4 Course Details Page

**URL:** */courses/:id*

### Header Section

```
Breadcrumb: Home / Courses / [Category] / Course Title

Content:
- Course title (H1)
- Category badge
- Rating (stars + count)
- Mentor info (avatar + name + title)
- Last updated date
- Language
- Number of students enrolled
```

### Media Gallery

```
- Primary image (Hero size - 1200x400)
- Thumbnail carousel below (3-5 images)
- Optional video preview
- Lightbox view on image click
- Video play button overlay if available
```

### Course Overview

**Tabs Layout:**

**1. Overview (Default)**
- Full description (HTML allowed)
- What you'll learn (bulleted list)
- Requirements (bulleted list)
- Target audience (bulleted list)

**2. Curriculum**
- Collapsible sections
- Lecture titles with duration
- Preview icon for free content
- Progress tracking (for enrolled users)

**3. Reviews**
- Rating summary with distribution
  - 4.8 average (245 reviews)
  - Rating distribution bar chart
- Individual reviews with:
  - User avatar + name
  - Date (relative time)
  - Rating stars
  - Review text
  - Helpful button

**4. Instructor**
- Mentor profile
- Bio (paragraph)
- Experience/qualifications
- Other courses by mentor
- Social media links

### Sidebar (Enrollment)

**Position:** Right side (sticky on scroll)

**Content for Non-Enrolled Users:**
- Price display with discount if applicable
- Enroll Now button (primary CTA)
- 30-day money-back guarantee badge
- Includes:
  - ✅ Full lifetime access
  - ✅ Certificate of completion
  - ✅ 30-day money-back guarantee
  - ✅ Downloadable resources
- Share buttons (social)

**Content for Enrolled Users:**
- "Continue Course" button (primary)
- Progress percentage with bar
- Next lecture name
- Download resources button
- Certificate progress (if completed)

### Related Courses

Section below tabs:
- 4 related courses (same category)
- Same card design as listing page
- "View All" link to category page
- Horizontal scroll on mobile

## 3.5 Dashboard - Add Course

**URL:** */dashboard/add* (Protected)

### Access Control

- Only Mentor role allowed
- Learners redirected to `/dashboard`
- Authentication required via JWT
- Rate limiting: 5 courses per day

### Form Structure

```typescript
interface CourseForm {
  // Basic Information
  title: string;              // Required, min 10 chars
  subtitle: string;           // Optional, max 100 chars
  category: string;           // Required, dropdown
  level: 'beginner' | 'intermediate' | 'advanced'; // Required
  
  // Course Details
  description: string;        // Required, min 50 chars
  learningOutcomes: string[]; // Required, min 3 items
  requirements: string[];     // Optional
  targetAudience: string[];   // Optional
  
  // Pricing & Media
  price: number;              // Required, min 0
  duration: string;           // Required, e.g., "4 weeks"
  imageUrl: string;           // Optional, URL validation
  
  // Curriculum (Optional)
  sections: Array<{
    title: string;
    lectures: Array<{
      title: string;
      duration: string;
      isFree: boolean;
      videoUrl: string;
    }>
  }>;
  
  // Status
  isPublished: boolean;       // Default: false
}
```

### Form Validation

**Validations:**
- Title: 10-100 chars, no special characters
- Description: 50-2000 chars
- Price: Number between 0-10000
- Image URL: Valid URL format
- Learning Outcomes: At least 3 items
- Categories: From predefined list

**Live Validation:**
- Real-time field validation on blur
- Error messages under each field
- Character counters (title, description)
- Preview mode with live updates

### Form UI

**Layout:** Two-column (form + preview)

**Left Column: Form fields (scrollable)**

- Basic Information
  - Title (input)
  - Subtitle (input)
  - Category (select)
  - Level (radio buttons)
- Course Details
  - Description (Rich text editor)
  - Learning outcomes (tag input)
  - Requirements (tag input)
- Pricing & Media
  - Price (number input)
  - Duration (select)
  - Image URL (URL input with preview)
- Curriculum (Optional)
  - Section builder
  - Lecture builder
  - Drag-and-drop reordering
- Publishing
  - Save as draft toggle
  - Submit for review
  - Publish now

**Right Column: Course Preview (sticky)**
- Live preview of course card
- Mobile preview toggle
- Desktop preview

**Buttons:**
- Save Draft (secondary)
- Publish (primary)
- Preview (link)
- Cancel (link)

### Success Flow

**On Submit:**
1. Validate all form fields
2. Create course in database
3. Show success toast notification
4. Redirect to `/dashboard/manage`
5. Send confirmation email
6. Add to mentor's course list

## 3.6 Dashboard - Manage Courses

**URL:** */dashboard/manage* (Protected)

### View Options

**Toggle:** Table View | Grid View
**Default:** Table View

### Table View

**Columns:** Course | Category | Price | Status | Enrollments | Rating | Actions

**Status Badges:**
- 🟢 Published (active)
- 🟡 Draft (incomplete)
- 🔴 In Review (pending)
- ⚫ Archived (hidden)

**Actions (each row):**
- 👁️ View (link to course details)
- ✏️ Edit (link to edit form)
- 🗑️ Delete (with confirmation modal)
- 📊 Analytics (expandable section)

**Row Expansion:**
- Click to expand
- Shows: Enrollment stats, revenue, ratings
- Quick actions: Duplicate, Archive, Feature

### Grid View

**Card Layout (3 per row):**

```
┌─────────────────┐
│  [Course Image]  │
│  Title           │
│  Category badge  │
│  ⭐ 4.8 (45)    │
│  Price           │
│  Status badge    │
│  [View] [Edit]   │
└─────────────────┘
```

### Filters & Search

**Top Bar Controls:**
- Search by title (debounced)
- Filter by status (All | Published | Draft | Review)
- Filter by category (dropdown)
- Sort: Newest | Oldest | Price | Popular
- "Add Course" button (primary CTA)

### Bulk Actions

**Select multiple courses:**
- Select all checkbox
- Publish selected
- Archive selected
- Delete selected (with confirmation)

### Empty State

When no courses:
- Illustration/icon
- "You haven't created any courses yet"
- "Create Your First Course" button (primary)
- Helpful tips for getting started

## 3.7 Additional Pages

### About Page (/about)

**Sections:**

**1. Our Story**
- Mission statement
- Company history timeline
- Founding story with images
- Values and culture

**2. Our Values**
- 4 core values with icons
- Quality, Accessibility, Community, Innovation
- Brief explanation for each

**3. Team Members**
- Grid of team members
- Avatar, Name, Role, Bio
- Social media links
- Fun fact for each

**4. Stats & Impact**
- Company statistics
- Milestones reached
- Community impact numbers

**5. Join Our Team**
- Careers link
- "We're Hiring!" banner
- Culture video (optional)

### Contact Page (/contact)

**Form Fields:**
- Full Name (required, min 2 chars)
- Email (required, valid email)
- Subject (dropdown)
  - General Inquiry
  - Technical Support
  - Partnership
  - Other
- Message (required, min 20 chars)
- Attach file (optional, max 5MB)
- Captcha (optional)

**Success Flow:**
1. Submit form with validation
2. Show success message
3. Send email notification to support
4. Track in CRM
5. Auto-reply email

**Map/Location:**
- Google Maps embed
- Address details
- Business hours
- Phone number
- Email address

## 3.8 User Profile Page

**URL:** */profile*
**Layout:** Tab-based

**Tabs:**

**1. My Profile (Default)**
- Edit avatar (upload image)
- Edit bio (textarea)
- Display name
- Email (read-only)
- Update password
- Notification settings
  - Course updates
  - Promotional emails
  - New features

**2. My Learning (Learners Only)**
- Enrolled courses list
- Progress tracking (percentage)
- Certificates section
- Wishlist
- Recently viewed

**3. My Courses (Mentors Only)**
- Course stats dashboard
- Revenue overview
- Student feedback
- Payout settings
- Analytics charts