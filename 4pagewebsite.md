# 4-Page Website Plan — QA Practice App

## Overview

A super simple website with 4 pages. Every page has a form, every form talks to an API. Easy to test with Selenium + RestAssured.

---

## Page Flow

```
Register Page → Login Page → Dashboard Page → Logout → Back to Login
                                  ↓
                           Contact Us Form
```

---

## Page 1: Register (`/register`)

**What user sees:**
- Name field
- Email field
- Password field
- "Register" button
- Link: "Already have account? Login"

**What happens:**
- Fill form → Click Register → API saves user → Redirects to Login page
- Show success message: "Registration successful!"
- Show error if email already exists

**API:**
| Method | Endpoint | Body | Response |
|--------|----------|------|----------|
| POST | `/api/register` | `{ name, email, password }` | `{ message: "User registered", userId: "123" }` |

**Test Ideas (later):**
- Register with valid data → success
- Register with existing email → error
- Register with empty fields → validation error

---

## Page 2: Login (`/login`)

**What user sees:**
- Email field
- Password field
- "Login" button
- Link: "Don't have account? Register"

**What happens:**
- Fill form → Click Login → API checks credentials → Redirects to Dashboard
- Show error if wrong email/password

**API:**
| Method | Endpoint | Body | Response |
|--------|----------|------|----------|
| POST | `/api/login` | `{ email, password }` | `{ message: "Login successful", token: "abc123" }` |

**Test Ideas (later):**
- Login with valid credentials → goes to dashboard
- Login with wrong password → error message
- Login with empty fields → validation error

---

## Page 3: Dashboard (`/dashboard`)

**What user sees:**
- Welcome message: "Hello, [Name]!"
- Contact Us form (name, email, message, submit button)
- "Logout" button in top right

**What happens:**
- Only accessible after login (if not logged in → redirect to login)
- Contact form → submit → shows "Message sent!" confirmation
- Logout button → calls logout API → redirects to login

**API (Contact):**
| Method | Endpoint | Body | Response |
|--------|----------|------|----------|
| POST | `/api/contact` | `{ name, email, message }` | `{ message: "Message received" }` |

**Test Ideas (later):**
- Submit contact form → success message
- Submit with empty fields → validation error
- Access dashboard without login → redirected to login

---

## Page 4: Logout (No separate page — just a button action)

**What happens:**
- Click "Logout" button on Dashboard
- API clears session/token
- User redirected to Login page
- Show message: "Logged out successfully"

**API:**
| Method | Endpoint | Body | Response |
|--------|----------|------|----------|
| POST | `/api/logout` | `{}` (token in header) | `{ message: "Logged out" }` |

**Test Ideas (later):**
- Click logout → redirected to login
- After logout → can't access dashboard directly

---

## All APIs Summary

| # | Method | Endpoint | What it does |
|---|--------|----------|-------------|
| 1 | POST | `/api/register` | Create new user |
| 2 | POST | `/api/login` | Login, get token |
| 3 | POST | `/api/contact` | Submit contact form |
| 4 | POST | `/api/logout` | End session |

---

## Tech Stack (Keep It Simple)

| What | Tool |
|------|------|
| Frontend | Plain HTML + CSS (no frameworks) |
| Backend | Node.js + Express |
| Database | MongoDB Atlas (free cloud) |
| Hosting | Render.com (free tier) |

---

## HTML Element IDs (Important for Selenium)

Every input and button will have a clear ID so Selenium can find them easily:

### Register Page
- `#input-name` → Name field
- `#input-email` → Email field
- `#input-password` → Password field
- `#btn-register` → Register button
- `#link-login` → "Already have account?" link
- `#message` → Success/Error message

### Login Page
- `#input-email` → Email field
- `#input-password` → Password field
- `#btn-login` → Login button
- `#link-register` → "Don't have account?" link
- `#message` → Success/Error message

### Dashboard Page
- `#welcome-message` → "Hello, [Name]!"
- `#contact-name` → Contact form name
- `#contact-email` → Contact form email
- `#contact-message` → Contact form message
- `#btn-submit-contact` → Submit button
- `#btn-logout` → Logout button
- `#message` → Success/Error message

---

## User Flow (Step by Step)

```
1. User opens website → sees Login page
2. Clicks "Register" link → goes to Register page
3. Fills name, email, password → clicks Register
4. Gets "Registration successful!" → redirected to Login
5. Fills email, password → clicks Login
6. Gets redirected to Dashboard → sees "Hello, [Name]!"
7. Fills Contact Us form → clicks Submit → sees "Message sent!"
8. Clicks Logout → redirected to Login → sees "Logged out successfully"
```

This is the EXACT flow your Selenium tests will automate later.

---

## Next Step

→ Build this website (HTML + Node.js + Express + MongoDB)
