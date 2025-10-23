# Security Implementation Guide - LPM UHN Website

## Overview
This document outlines the security measures implemented in the LPM (Lembaga Penjaminan Mutu) website to protect against common web vulnerabilities and ensure data integrity.

## 1. Authentication & Authorization

### Supabase Authentication
- **Email/Password Authentication**: Secure user authentication with bcrypt password hashing
- **Row Level Security (RLS)**: Database-level access control
- **JWT Tokens**: Secure session management with automatic token refresh
- **Role-Based Access Control (RBAC)**: Admin, staff, and user roles

### Implementation Example:
```typescript
// Enable RLS on tables
ALTER TABLE news ENABLE ROW LEVEL SECURITY;

// Admin-only write access
CREATE POLICY "Admin can insert news" ON news
  FOR INSERT WITH CHECK (auth.jwt() ->> 'role' = 'admin');

// Public read access
CREATE POLICY "Anyone can read news" ON news
  FOR SELECT USING (true);
```

## 2. Input Validation & Sanitization

### Frontend Validation
- **React Hook Form + Zod**: Type-safe form validation
- **XSS Prevention**: All user inputs are sanitized before rendering
- **SQL Injection Prevention**: Parameterized queries via Supabase client

### Example:
```typescript
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  message: z.string().min(10).max(1000)
});
```

## 3. Data Protection

### Encryption
- **HTTPS/TLS**: All data in transit encrypted (SSL certificate required)
- **Password Hashing**: bcrypt with salt rounds
- **Sensitive Data**: Encrypted at rest in Supabase

### File Upload Security
```typescript
const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'];
const maxSize = 5 * 1024 * 1024; // 5MB

if (!allowedTypes.includes(file.type)) {
  throw new Error('Invalid file type');
}
if (file.size > maxSize) {
  throw new Error('File too large');
}
```

## 4. Rate Limiting

### API Rate Limits
- **Login attempts**: 5 attempts per 15 minutes
- **Form submissions**: 10 per hour per IP
- **API calls**: 100 requests per minute

### Implementation (Supabase Edge Functions):
```typescript
import { RateLimiter } from '@supabase/rate-limiter';

const limiter = new RateLimiter({
  max: 5,
  windowMs: 15 * 60 * 1000
});
```

## 5. CORS & CSP

### CORS Configuration
```typescript
const corsOptions = {
  origin: ['https://lpm-uhn.ac.id'],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
};
```

### Content Security Policy
```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self' 'unsafe-inline'; 
               style-src 'self' 'unsafe-inline'; 
               img-src 'self' data: https:;">
```

## 6. Session Management

- **Secure Cookies**: HttpOnly, Secure, SameSite flags
- **Session Timeout**: 30 minutes of inactivity
- **Token Refresh**: Automatic refresh before expiration
- **Logout**: Clear all tokens and cookies

## 7. Database Security

### Supabase Best Practices
1. Enable Row Level Security on all tables
2. Use prepared statements (automatic with Supabase client)
3. Limit database user permissions
4. Regular backups (automated in Supabase)
5. Audit logs for sensitive operations

## 8. Monitoring & Logging

### Security Events to Log
- Failed login attempts
- Unauthorized access attempts
- Data modifications (audit trail)
- File uploads
- API errors

### Implementation:
```typescript
await supabase.from('audit_logs').insert({
  user_id: user.id,
  action: 'LOGIN_FAILED',
  ip_address: req.ip,
  timestamp: new Date()
});
```

## 9. Regular Security Updates

- **Dependencies**: Run `npm audit` regularly
- **Supabase**: Automatic security patches
- **React/Vite**: Keep updated to latest stable versions

## 10. Security Checklist

- [ ] HTTPS enabled with valid SSL certificate
- [ ] Supabase RLS policies configured
- [ ] Input validation on all forms
- [ ] Rate limiting implemented
- [ ] File upload restrictions in place
- [ ] CORS properly configured
- [ ] CSP headers set
- [ ] Regular security audits scheduled
- [ ] Backup strategy implemented
- [ ] Error messages don't expose sensitive info

## Emergency Response

### In case of security breach:
1. Immediately revoke all active sessions
2. Reset database passwords
3. Review audit logs
4. Notify affected users
5. Patch vulnerability
6. Document incident

## Contact
For security concerns: security@lpm-uhn.ac.id
