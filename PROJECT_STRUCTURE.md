# Receipt Generator — Project Structure

```
receipt-generator/
│
├── server.js                    # Entry point — sets up Express, MongoDB, sessions, routes
├── package.json                 # Project metadata and npm dependencies
├── .env                         # Environment variables (DB URI, email, session secret)
│
├── models/
│   ├── User.js                  # Mongoose schema for users (name, email, hashed password)
│   └── Receipt.js               # Mongoose schema for receipts (items, total, customer info)
│
├── middleware/
│   ├── auth.js                  # isLoggedIn() — protects routes from unauthenticated access
│   └── mailer.js                # Nodemailer setup — sends HTML receipt emails to customers
│
├── routes/
│   ├── auth.js                  # GET/POST /register, /login, /logout
│   └── receipts.js              # GET/POST /receipts (list, create, view, delete, resend email)
│
├── views/
│   ├── login.ejs                # Login page
│   ├── register.ejs             # Registration page
│   │
│   ├── partials/
│   │   ├── header.ejs           # Shared navbar + flash messages (included in every page)
│   │   └── footer.ejs           # Shared footer (included in every page)
│   │
│   └── receipts/
│       ├── index.ejs            # Dashboard — lists all receipts for the logged-in user
│       ├── new.ejs              # Form to create a new receipt (dynamic item rows + live total)
│       └── show.ejs             # Single receipt detail view with resend & delete options
│
└── public/
    └── css/
        └── style.css            # All styling — navbar, cards, forms, tables, responsive layout
```

---

## Dependencies

| Package            | Purpose                                      |
|--------------------|----------------------------------------------|
| express            | Web framework                                |
| mongoose           | MongoDB ODM                                  |
| bcryptjs           | Password hashing                             |
| express-session    | Session management (keeps user logged in)    |
| connect-flash      | Flash messages (success/error notifications) |
| nodemailer         | Sending receipt emails via SMTP              |
| ejs                | HTML templating engine                       |
| dotenv             | Loads .env config into process.env           |
| nodemon (dev)      | Auto-restarts server on file changes         |

---

## Request Flow

1. User registers → password hashed → saved to MongoDB
2. User logs in → session created → redirected to /receipts
3. User creates receipt → items + total calculated → saved to DB under their user ID
4. Nodemailer sends HTML receipt email to the customer automatically
5. User can view, resend email, or delete any of their receipts

---

## Setup Instructions

1. Install dependencies:        npm install
2. Fill in .env values:         MONGO_URI, SESSION_SECRET, EMAIL_USER, EMAIL_PASS
3. Start MongoDB locally
4. Run the app:                 npm run dev
5. Open in browser:             http://localhost:3000
