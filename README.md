# TaskMatrix – Feature-Complete Task Management Platform
## ProDesk IT | Sprint 15

TaskMatrix is a full-stack task management application that helps an authenticated user organize personal work, track task progress, review productivity activity, and explore a Pro subscription checkout flow.

**Developer:** Niranjan Kumar  
**GitHub Repository:** [Prodesk_IT_Feature-Complete-TaskMatrix_Sprint_15](https://github.com/Niranjankumar6108/Prodesk_IT_Feature-Complete-TaskMatrix_Sprint_15)

---

## 1. Project Overview

TaskMatrix provides a personal workspace where users can register or log in, create and manage their tasks, view task-status summaries, and see a seven-day completed-task activity chart. The backend exposes protected REST API routes and stores users and tasks in MongoDB.

The application also contains payment checkout integrations for Razorpay and Stripe. Payment credentials must be configured on the backend. Razorpay verification checks the provider signature and fetches the order and payment details before activating the user's Pro plan. Stripe checkout session creation and session-status verification are also implemented.

## 2. Features

### Authentication and account
- User registration and login.
- Password hashing with bcryptjs.
- JWT-based authentication.
- Protected frontend routes and backend API routes.
- Current-user profile endpoint.
- Logout and local session cleanup.

### Task management
- Create, list, update, and delete tasks.
- Task title and description.
- Task status: `Todo`, `In Progress`, and `Completed`.
- Task priority: `Low`, `Medium`, and `High`.
- Optional due date.
- Tasks are associated with their owner.
- Backend checks task ownership before update or deletion.

### Dashboard and productivity
- Total task count.
- Completed, in-progress, and to-do counts.
- Completion percentage.
- Seven-day completed-task activity chart.
- Responsive dashboard layout.

### Payment and plan flow
- Razorpay order creation and payment verification.
- Razorpay payment signature verification on the backend.
- Order ownership, amount, currency, and captured payment checks.
- Pro plan activation after successful Razorpay payment verification.
- Stripe Checkout session creation.
- Stripe Checkout session status verification.
- Payment gateway secrets are configured on the backend, not the frontend.

**Payment note:** The code defines a one-time ₹499 checkout amount for the Pro/Test Plan. Configure provider test credentials and test the complete flow before any production use. Stripe session verification reports payment status; the current Stripe verification controller does not activate the MongoDB Pro plan.

## 3. Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 18, Vite 6, React Router DOM 7 |
| Charts | Recharts |
| Backend | Node.js, Express 4 |
| Database | MongoDB, Mongoose 8 |
| Authentication | JSON Web Token (JWT), bcryptjs |
| Payment providers | Razorpay SDK, Stripe SDK |
| Configuration | dotenv |
| Cross-origin requests | cors |
| Development | nodemon, npm, Git, GitHub |

## 4. Project Structure

```text
Prodesk_IT_Feature-Complete-TaskMatrix_Sprint_15/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── razorpayController.js
│   │   │   ├── stripeController.js
│   │   │   └── taskController.js
│   │   ├── middleware/
│   │   │   └── requireAuth.js
│   │   ├── models/
│   │   │   ├── Task.js
│   │   │   └── User.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── razorpayRoutes.js
│   │   │   ├── stripeRoutes.js
│   │   │   └── taskRoutes.js
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   ├── package.json
│   └── package-lock.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── TaskForm.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── AuthPage.jsx
│   │   │   ├── Checkout.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── package-lock.json
├── .gitignore
├── README.md
└── Prompts.md
```

## 5. Prerequisites

Install or prepare:

- Node.js (LTS recommended) and npm.
- MongoDB Atlas account or a reachable MongoDB server.
- Git (for cloning and version control).
- Razorpay test account credentials if testing Razorpay.
- Stripe test-mode secret key if testing Stripe.
- Visual Studio Code or another code editor.

## 6. Installation and Local Setup

### Step 1 – Clone the repository

```bash
git clone https://github.com/Niranjankumar6108/Prodesk_IT_Feature-Complete-TaskMatrix_Sprint_15.git
cd Prodesk_IT_Feature-Complete-TaskMatrix_Sprint_15
```

### Step 2 – Configure the backend

```bash
cd backend
npm install
```

Create `backend/.env` using `backend/.env.example` as a template:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=1d
CLIENT_URL=http://localhost:5173
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
STRIPE_SECRET_KEY=your_stripe_test_secret_key
```

Use your own credentials. The Razorpay and Stripe keys are optional unless you are testing the corresponding payment flow. Keep all real secrets private and never commit `.env`.

Start the backend:

```bash
npm run dev
```

The API uses port `5000` by default.

### Step 3 – Configure the frontend

Open a second terminal from the project root:

```bash
cd frontend
npm install
```

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Vite normally serves the application at `http://localhost:5173`.

### Step 4 – Production frontend build

From the `frontend` directory:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## 7. Environment Variables

### Backend

| Variable | Purpose |
|---|---|
| `PORT` | Express server port; defaults to `5000` |
| `MONGO_URI` | MongoDB connection string; required |
| `JWT_SECRET` | Secret used to sign and verify JWTs |
| `JWT_EXPIRES_IN` | JWT lifetime; defaults to `1d` |
| `CLIENT_URL` | Allowed frontend origin for CORS and Stripe redirect URLs |
| `RAZORPAY_KEY_ID` | Razorpay API key ID |
| `RAZORPAY_KEY_SECRET` | Razorpay API secret |
| `STRIPE_SECRET_KEY` | Stripe secret key |

### Frontend

| Variable | Purpose |
|---|---|
| `VITE_API_URL` | Backend API base URL; defaults to `http://localhost:5000/api` |

Only public configuration belongs in frontend environment variables. Never put payment secrets, JWT signing secrets, or database credentials in `VITE_*` variables.

## 8. API Reference

Default API base URL: `http://localhost:5000/api`

All task and payment routes below require a valid JWT Bearer token unless otherwise stated.

### Health

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/health` | Public | API health status |

### Authentication

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/auth/register` | Public | Register a user |
| POST | `/auth/login` | Public | Log in |
| GET | `/auth/me` | Protected | Get the authenticated user's profile |

Example registration body:

```json
{
  "name": "Your Name",
  "email": "you@example.com",
  "password": "at-least-8-characters"
}
```

Example login body:

```json
{
  "email": "you@example.com",
  "password": "your-password"
}
```

### Tasks

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/tasks` | Protected | List the authenticated user's tasks |
| POST | `/tasks` | Protected | Create a task |
| PUT | `/tasks/:id` | Protected | Update an owned task |
| DELETE | `/tasks/:id` | Protected | Delete an owned task |

Example task body:

```json
{
  "title": "Complete Sprint 15",
  "description": "Finish and verify the TaskMatrix features.",
  "status": "In Progress",
  "priority": "High",
  "dueDate": "2026-12-31"
}
```

Allowed status values: `Todo`, `In Progress`, `Completed`.

Allowed priority values: `Low`, `Medium`, `High`.

### Razorpay

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/razorpay/create-order` | Protected | Create a ₹499 INR order |
| POST | `/razorpay/verify-payment` | Protected | Verify payment and activate Pro after successful capture |

The verification request expects Razorpay's `razorpay_order_id`, `razorpay_payment_id`, and `razorpay_signature` values.

### Stripe

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/stripe/create-checkout-session` | Protected | Create a Stripe Checkout session |
| GET | `/stripe/session/:id` | Protected | Retrieve and report the Checkout session payment status |

Stripe routes require `STRIPE_SECRET_KEY`. The Checkout success and cancel URLs use `CLIENT_URL`.

### Authorization header

For protected endpoints, send:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

## 9. Data Models

### User

The User model stores:
- Name
- Unique, normalized email
- Hashed password (excluded from normal query results)
- Plan (`free` or `pro`)
- Plan activation timestamp
- Last payment ID and order ID
- Created and updated timestamps

### Task

The Task model stores:
- Title (required, maximum 120 characters)
- Description (maximum 1000 characters)
- Status (`Todo`, `In Progress`, `Completed`)
- Priority (`Low`, `Medium`, `High`)
- Optional due date
- Owning user reference
- Created and updated timestamps

Task queries are scoped to the authenticated user. Update and delete operations check that the task belongs to the requesting user.

## 10. Authentication and Payment Flow

### Authentication
1. A user registers or logs in through the React interface.
2. The backend validates credentials and hashes new passwords with bcryptjs.
3. The backend signs a JWT.
4. The frontend stores the token in `localStorage`.
5. The API helper sends the token as a Bearer token on authenticated requests.
6. The backend middleware verifies the token and loads the user.
7. Logout removes the local token and user state.

### Razorpay
1. The authenticated frontend requests an order from the backend.
2. The backend creates the order for ₹499 INR.
3. Razorpay Checkout collects the payment.
4. The frontend sends the provider response to the backend.
5. The backend verifies the HMAC signature and fetches the order and payment from Razorpay.
6. The backend checks account ownership, amount, currency, and captured payment status before activating the Pro plan.

### Stripe
1. The authenticated frontend can request a Checkout session from the backend.
2. The backend creates a Stripe Checkout session.
3. Stripe redirects to the configured success or cancel URL.
4. The frontend requests verification of the session from the backend.
5. The backend retrieves the session and reports its payment status.

## 11. Testing Checklist

- [ ] Backend connects to MongoDB and starts successfully.
- [ ] `GET /api/health` returns an OK response.
- [ ] A new user can register.
- [ ] Duplicate email registration is rejected.
- [ ] Login works with valid credentials.
- [ ] Invalid credentials are rejected.
- [ ] Authenticated user profile loads.
- [ ] Requests without a valid token are rejected.
- [ ] A user can create and list tasks.
- [ ] A user can update and delete their own tasks.
- [ ] A user cannot update or delete another user's task.
- [ ] Dashboard counts and activity chart render.
- [ ] Logout clears the local session.
- [ ] Razorpay test order and verification flow work with test credentials.
- [ ] Stripe test Checkout session and status verification work with test credentials.
- [ ] Frontend production build completes successfully.

Do not mark a test as passed until it has actually been run.

## 12. Security Notes and Known Considerations

- Passwords are hashed with bcryptjs before storage.
- Protected endpoints use JWT authentication.
- Task update and delete operations enforce ownership.
- Payment provider secrets are backend-only environment variables.
- Razorpay payment verification checks the signature and provider-side order/payment details.
- The frontend stores JWTs in `localStorage`; this is convenient for an MVP but is exposed to JavaScript running on the page. Consider secure HTTP-only cookies and additional production hardening for sensitive deployments.
- Add rate limiting, stronger request validation, structured logging, and production monitoring before public deployment.
- Configure production CORS origins explicitly.
- Stripe session verification currently reports whether the session is paid; it does not update the user's `plan` field.

## 13. Future Enhancements

- Team workspaces and collaboration.
- Task assignment and comments.
- Search, filtering, and sorting.
- Calendar and reminder integrations.
- Notifications.
- Role-based access control.
- Subscription lifecycle and billing history.
- Stripe webhook handling and verified subscription activation.
- Automated backend and frontend tests.
- Production deployment pipeline and monitoring.

## 14. Project Information

| Field | Details |
|---|---|
| Project | TaskMatrix – Feature Complete |
| Program | ProDesk IT Sprint 15 |
| Developer | Niranjan Kumar |
| Frontend | React, Vite |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Payments | Razorpay and Stripe |
| Repository | [GitHub](https://github.com/Niranjankumar6108/Prodesk_IT_Feature-Complete-TaskMatrix_Sprint_15) |

---

*Prepared for educational and project demonstration purposes.*
