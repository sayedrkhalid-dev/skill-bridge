# 8. Testing Strategy

## 8.1 Unit Testing

### Frontend (Jest + React Testing Library)

```javascript
describe('CourseCard Component', () => {
  const mockCourse = {
    id: '1',
    title: 'React Basics',
    price: 49.99,
    rating: 4.8,
    mentor: 'John Doe'
  };

  it('renders course information correctly', () => {
    render(<CourseCard course={mockCourse} />);

    expect(screen.getByText('React Basics')).toBeInTheDocument();
    expect(screen.getByText('$49.99')).toBeInTheDocument();
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /view details/i })).toBeInTheDocument();
  });

  it('handles click on view details', () => {
    const onView = jest.fn();
    render(<CourseCard course={mockCourse} onView={onView} />);

    fireEvent.click(screen.getByRole('button', { name: /view details/i }));
    expect(onView).toHaveBeenCalledWith(mockCourse.id);
  });
});
```

### Backend (Jest + Supertest)

```javascript
describe('Auth API', () => {
  let app;

  beforeAll(async () => {
    app = await createServer();
  });

  describe('POST /api/auth/register', () => {
    it('should register a new user', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          name: 'Test User',
          email: 'test@example.com',
          password: 'Password123!'
        });

      expect(res.statusCode).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.user).toHaveProperty('email', 'test@example.com');
      expect(res.body.data).toHaveProperty('accessToken');
    });

    it('should reject duplicate email', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          name: 'Test User',
          email: 'test@example.com',
          password: 'Password123!'
        });

      expect(res.statusCode).toBe(409);
      expect(res.body.error.message).toContain('Email already exists');
    });
  });
});
```

## 8.2 Integration Testing

```javascript
describe('Enrollment Flow', () => {
  it('should complete full enrollment flow', async () => {
    const loginRes = await request(app)
      .post('/api/auth/login')
      .send({ email: 'learner@test.com', password: 'Password123!' });
    const token = loginRes.body.data.accessToken;

    const coursesRes = await request(app)
      .get('/api/courses')
      .set('Authorization', `Bearer ${token}`);
    const courseId = coursesRes.body.data.courses[0]._id;

    const enrollRes = await request(app)
      .post(`/api/courses/${courseId}/enroll`)
      .set('Authorization', `Bearer ${token}`);

    expect(enrollRes.statusCode).toBe(200);
    expect(enrollRes.body.data.enrollment.status).toBe('active');

    const profileRes = await request(app)
      .get('/api/users/profile')
      .set('Authorization', `Bearer ${token}`);

    expect(profileRes.body.data.enrolledCourses).toContain(courseId);
  });
});
```

## 8.3 E2E Testing (Cypress)

```javascript
describe('Course Enrollment Flow', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('should allow user to enroll in a course', () => {
    cy.login('learner@skillbridge.com', 'Learner@123');

    cy.get('[data-testid="nav-courses"]').click();
    cy.url().should('include', '/courses');

    cy.get('[data-testid="course-card"]').first().click();
    cy.url().should('match', /\/courses\/[a-f0-9]+$/);

    cy.get('[data-testid="enroll-button"]').click();
    cy.get('[data-testid="toast-success"]').should('be.visible');
    cy.contains('Successfully enrolled').should('be.visible');

    cy.get('[data-testid="nav-dashboard"]').click();
    cy.get('[data-testid="enrolled-course"]').should('exist');
  });
});
```

## 8.4 Performance Testing

### Lighthouse CI Configuration

```javascript
module.exports = {
  ci: {
    collect: {
      url: ['http://localhost:3000'],
      numberOfRuns: 3
    },
    assert: {
      assertions: {
        'categories:performance': ['warn', { minScore: 0.8 }],
        'categories:accessibility': ['warn', { minScore: 0.9 }],
        'categories:best-practices': ['warn', { minScore: 0.9 }],
        'categories:seo': ['warn', { minScore: 0.9 }]
      }
    }
  }
};
```

### Load Testing (k6)

```javascript
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 20 },
    { duration: '1m', target: 20 },
    { duration: '30s', target: 0 },
  ],
};

export default function () {
  const res = http.get('http://localhost:5000/api/courses');
  check(res, {
    'status is 200': (r) => r.status === 200,
    'response time < 200ms': (r) => r.timings.duration < 200,
  });
  sleep(1);
}
```

## 8.5 Test Coverage Requirements

| Component | Minimum Coverage |
|---|---|
| Frontend Components | 80% |
| Frontend Utilities | 90% |
| Backend API Routes | 85% |
| Backend Services | 90% |
| Database Models | 80% |
| Authentication | 100% |

## 8.6 Testing Checklist

### Pre-Launch Testing

- [ ] All unit tests pass
- [ ] Integration tests pass
- [ ] E2E tests pass
- [ ] Performance benchmarks met
- [ ] Accessibility audit passed
- [ ] Security scan passed
- [ ] Cross-browser testing complete
- [ ] Mobile responsiveness verified

### User Acceptance Testing

- [ ] Registration flow works
- [ ] Login flow works
- [ ] Course browsing works
- [ ] Search and filters work
- [ ] Enrollment works
- [ ] Course creation works
- [ ] Payment processing works
- [ ] Email notifications send
- [ ] Profile management works