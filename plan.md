# Build Plan — QA Practice 4-Page Website

## Tech Stack
- **Frontend:** Plain HTML + CSS (served by Express)
- **Backend:** Node.js + Express
- **Database:** MongoDB Atlas (free cloud)
- **Auth:** JWT token stored in localStorage

## Project Structure
```
qalife/
├── server.js              # Express server + API routes
├── package.json           # Node dependencies
├── .env                   # MongoDB URI + JWT secret
├── public/                # Static HTML/CSS/JS files
│   ├── css/
│   │   └── style.css      # Shared styles
│   ├── js/
│   │   ├── register.js    # Register page logic
│   │   ├── login.js       # Login page logic
│   │   └── dashboard.js   # Dashboard page logic
│   ├── register.html      # Page 1: Register
│   ├── login.html         # Page 2: Login (default landing)
│   └── dashboard.html     # Page 3: Dashboard + Contact + Logout
├── models/
│   ├── User.js            # Mongoose User model
│   └── Contact.js         # Mongoose Contact model
├── plan.md
├── todo.md
└── 4pagewebsite.md
```

## Build Order
1. Initialize Node project & install dependencies
2. Create MongoDB models (User, Contact)
3. Create Express server with all 4 API endpoints
4. Create HTML pages (Register, Login, Dashboard)
5. Create CSS styling
6. Create frontend JS for each page
7. Test everything works end-to-end

## API Endpoints
| # | Method | Endpoint        | Auth Required |
|---|--------|-----------------|---------------|
| 1 | POST   | /api/register   | No            |
| 2 | POST   | /api/login      | No            |
| 3 | POST   | /api/contact    | Yes (token)   |
| 4 | POST   | /api/logout     | Yes (token)   |

## Key Decisions
- JWT for auth (token in localStorage, sent via Authorization header)
- bcrypt for password hashing
- Default landing page: `/login`
- Dashboard protected: redirect to `/login` if no token
- All element IDs match the spec for Selenium testing
