# 4. Non-Functional Requirements

## 4.1 Performance

| Metric | Target | Measurement Tool |
|--------|--------|------------------|
| Page Load Time | < 3s | Lighthouse |
| Time to Interactive | < 4s | Lighthouse |
| First Contentful Paint | < 1.8s | Lighthouse |
| Largest Contentful Paint | < 2.5s | Lighthouse |
| Cumulative Layout Shift | < 0.1 | Lighthouse |
| API Response Time | < 200ms | Custom logging |
| Image Loading | Lazy load | Intersection Observer |
| Search Debounce | 300ms | User experience |

## 4.2 Security

### Authentication & Authorization

```javascript
- JWT tokens with 7-day expiry
- Refresh tokens with 30-day expiry
- Password hashing (bcrypt with salt rounds = 12)
- HTTPS enforced globally
- XSS prevention (sanitization)
- CSRF protection (tokens)
- Rate limiting (100 req/min per IP)
```

### Data Protection

```javascript
- Input sanitization (express-validator)
- Parameterized MongoDB queries
- Environment variables for secrets
- No sensitive data in logs
- CORS configured for specific origins
- Helmet.ts security headers
```

### Additional Security Measures

```javascript
- Session management
- Account lockout after 5 failures
- Password complexity requirements
- Email verification required
- Secure cookie settings
- Regular security audits
```

## 4.3 Scalability

**Database:**

- MongoDB indexing on frequently queried fields
  - `email`, `category`, `mentorId`, `userId`
- Pagination to limit results (12 per page)
- Caching layer (Redis) for:
  - Course listings (TTL: 1 hour)
  - Category data (TTL: 1 day)
  - User sessions (TTL: 7 days)
- Database connection pooling

**API:**

- Horizontal scaling ready
- Stateless architecture
- Load balancer support
- CDN for static assets
- Caching for API responses

**File Storage:**

- Cloudinary/Amazon S3 for images
- Optimize images on upload
- CDN delivery

## 4.4 Browser Support

```
✅ Chrome (latest 2 versions)
✅ Firefox (latest 2 versions)
✅ Safari (latest 2 versions)  
✅ Edge (latest 2 versions)
✅ Mobile browsers (iOS Safari, Android Chrome)
✅ Responsive design for all viewports
```

## 4.5 Accessibility (WCAG 2.1 AA)

```html
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus management and visible focus indicators
- Color contrast (minimum 4.5:1)
- Alt text for all images
- Screen reader compatibility
- Skip to content link
- Proper heading hierarchy (H1-H6)
- Form labels and error messages
- Reduced motion preference support
```

## 4.6 SEO

**Technical SEO:**

- Meta tags for all pages
- Open Graph tags for social sharing
- JSON-LD structured data
  - Course schema
  - Organization schema
  - User schema
- Sitemap.xml generation
- robots.txt configuration
- Semantic HTML structure
- URL slugs for courses (SEO-friendly)

**Content SEO:**

- Unique meta descriptions per page
- Proper heading hierarchy
- Image alt text optimization
- Mobile-friendly design
- Fast page load times

## 4.7 Privacy & Compliance

- GDPR compliance
  - Cookie consent banner
  - Data deletion options
  - Privacy policy accessible
- CCPA compliance
  - Do Not Sell My Data option
- Terms of Service
- Refund Policy
- Data retention policy