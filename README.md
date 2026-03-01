# QALife - QA Practice Web App

A simple 4-page web application built for QA testing practice. Includes forms, API endpoints, JWT authentication — designed to be tested with Selenium, RestAssured, and Postman.

## Live URL

**QA Environment:** https://qalife-production.up.railway.app

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Plain HTML + CSS + JavaScript |
| Backend | Node.js + Express |
| Database | MongoDB Atlas |
| Auth | JWT + bcrypt |
| Hosting | Railway |

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Register | `/register` | Create a new account |
| Login | `/login` | Login with credentials (default landing page) |
| Dashboard | `/dashboard` | Welcome message + Contact Us form + Logout (protected) |

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/register` | No | Register a new user |
| POST | `/api/login` | No | Login and receive JWT token |
| POST | `/api/contact` | Yes | Submit contact form message |
| POST | `/api/logout` | Yes | End user session |

## User Flow

```
Register → Login → Dashboard (Contact Us + Logout) → Back to Login
```

## HTML Element IDs (for Selenium)

### Register Page
- `#input-name`, `#input-email`, `#input-password`
- `#btn-register`, `#link-login`, `#message`

### Login Page
- `#input-email`, `#input-password`
- `#btn-login`, `#link-register`, `#message`

### Dashboard Page
- `#welcome-message`
- `#contact-name`, `#contact-email`, `#contact-message`
- `#btn-submit-contact`, `#btn-logout`, `#message`

## Postman Collection

Ready-to-use Postman files are in the `postman/` folder:

| File | Purpose |
|------|---------|
| `QALife_API_Collection.postman_collection.json` | 11 API requests with built-in test scripts |
| `QALife_Local.postman_environment.json` | Local environment (localhost:3000) |
| `QALife_QA.postman_environment.json` | QA environment (Railway) |

**How to use:**
1. Import all 3 files into Postman
2. Select environment from dropdown (Local or QA)
3. Run requests in order: Register → Login → Contact → Logout
4. Token is auto-saved after Login

## Run Locally

```bash
# Clone
git clone https://github.com/gorkijatt/qalife.git
cd qalife

# Install
npm install

# Add .env file
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=3000

# Start
npm start
```

App runs at `http://localhost:3000`

## Project Structure

```
qalife/
├── server.js              # Express server + API routes
├── package.json
├── .env                   # Environment variables (not committed)
├── models/
│   ├── User.js            # User schema
│   └── Contact.js         # Contact message schema
├── public/
│   ├── register.html
│   ├── login.html
│   ├── dashboard.html
│   ├── css/style.css
│   └── js/
│       ├── register.js
│       ├── login.js
│       └── dashboard.js
└── postman/               # Postman collection + environments
```
