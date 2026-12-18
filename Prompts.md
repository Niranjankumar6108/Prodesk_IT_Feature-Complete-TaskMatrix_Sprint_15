# Prompts.md – TaskMatrix Sprint 15
## Feature-Complete Task Management Platform

**Developer:** Niranjan Kumar  
**Repository:** [Prodesk_IT_Feature-Complete-TaskMatrix_Sprint_15](https://github.com/Niranjankumar6108/Prodesk_IT_Feature-Complete-TaskMatrix_Sprint_15)

This file contains reusable prompts for planning, understanding, developing, testing, debugging, and documenting the TaskMatrix application. The prompts are aligned with the current repository structure and its implemented React, Express, MongoDB, authentication, task-management, Razorpay, and Stripe features.

---

## 1. Project Understanding and Planning

### Prompt 1 – Understand the existing project
```text
Act as a senior full-stack engineer. Review the TaskMatrix Sprint 15 repository.
Explain the purpose of each frontend and backend folder, identify the main
application flows, and summarize only the features that are actually present
in the supplied source code. Do not assume missing features are implemented.
```

### Prompt 2 – Architecture review
```text
Review this TaskMatrix architecture:
- React and Vite frontend
- Node.js and Express backend
- MongoDB with Mongoose
- JWT authentication
- Task CRUD APIs
- Razorpay and Stripe payment routes

Explain how the components communicate, identify dependencies and boundaries,
and suggest improvements without replacing the existing architecture.
```

### Prompt 3 – Sprint completion plan
```text
Create a prioritized Sprint 15 completion checklist for this repository.
Separate implemented functionality, items that need manual testing, and
future enhancements. Do not mark any feature complete without evidence
from the code or a test result.
```

---

## 2. Frontend Development

### Prompt 4 – React application review
```text
Act as an experienced React developer. Review App.jsx, main.jsx, AuthContext,
the pages, components, API service, and styles. Explain the routing and
component responsibilities. Preserve existing behavior when suggesting changes.
```

### Prompt 5 – Authentication interface
```text
Review the TaskMatrix login and registration page. Check form validation,
loading states, error messages, navigation, accessibility, and integration
with AuthContext. Suggest focused improvements without breaking authentication.
```

### Prompt 6 – Dashboard and analytics
```text
Review the TaskMatrix dashboard. Verify how total, completed, in-progress,
and to-do task counts are calculated and how the seven-day completion chart
is generated. Identify edge cases and propose improvements consistent with
the existing Recharts implementation.
```

### Prompt 7 – Task form and interactions
```text
Review TaskForm.jsx and the dashboard task interactions. Check create and edit
behavior, title and description limits, status and priority options, due dates,
loading states, cancellation, and API error handling. Keep the current API
contract compatible.
```

### Prompt 8 – Responsive UI/UX
```text
Act as a UI/UX engineer. Review the TaskMatrix CSS and React screens for
desktop, tablet, and mobile layouts. Improve spacing, readability, keyboard
focus, labels, contrast, and responsive behavior. Do not remove existing features.
```

---

## 3. Backend and Database

### Prompt 9 – Express API review
```text
Review backend/src/app.js and backend/src/server.js. Explain middleware
ordering, CORS configuration, JSON parsing, route mounting, health check,
database startup, and error handling. Suggest safe improvements while keeping
the existing route paths.
```

### Prompt 10 – MongoDB connection
```text
Review the Mongoose database connection in backend/src/config/db.js.
Explain how MONGO_URI is loaded, how connection failures affect startup,
and how to troubleshoot Atlas credentials, network access, and database
availability. Never request or print real database credentials.
```

### Prompt 11 – User model and password security
```text
Review backend/src/models/User.js and authController.js. Verify email
normalization, unique email handling, password hashing, password field
selection, and public user responses. Identify any security or validation gaps.
Never expose a real password or secret.
```

### Prompt 12 – Task model
```text
Review backend/src/models/Task.js. Explain its fields, validation rules,
status and priority enums, user reference, timestamps, and indexes.
Suggest only changes that are useful for this application's current scope.
```

### Prompt 13 – Task CRUD controller
```text
Review taskController.js and taskRoutes.js. Verify list, create, update,
and delete behavior. Check that every query is scoped to the authenticated
user and that update/delete operations prevent access to another user's task.
Review invalid IDs, missing tasks, invalid fields, and error handling.
```

### Prompt 14 – API validation and errors
```text
Perform a backend API validation review. Check missing fields, invalid data
types, overlong title/description values, invalid status or priority values,
invalid task IDs, database errors, and consistent HTTP status codes.
Recommend minimal changes that preserve the existing frontend contract.
```

---

## 4. Authentication and Authorization

### Prompt 15 – JWT authentication middleware
```text
Review requireAuth.js and the authentication controller. Explain token
creation, Bearer token extraction, signature verification, expiration,
authenticated user loading, and unauthorized responses. Identify security
gaps without exposing JWT_SECRET.
```

### Prompt 16 – Session lifecycle
```text
Review AuthContext.jsx and the API service. Trace registration, login,
token storage, current-user verification, protected routes, logout, and
invalid-token behavior. Explain the security trade-offs of localStorage and
suggest production alternatives.
```

### Prompt 17 – Authorization testing
```text
Create test cases to verify that User A cannot read, update, or delete
User B's tasks. Include expected HTTP responses and explain how to test
with two separate accounts and their own JWT tokens.
```

---

## 5. Payment Integration

### Prompt 18 – Razorpay order creation
```text
Review razorpayController.js and razorpayRoutes.js. Explain how the backend
creates a ₹499 INR order, uses the authenticated user details, handles missing
credentials, and returns the order information required by Razorpay Checkout.
Never put the Razorpay secret in frontend code.
```

### Prompt 19 – Razorpay payment verification
```text
Perform a security review of Razorpay payment verification. Check HMAC
signature validation, timing-safe comparison, provider-side order and payment
fetching, account ownership, amount, currency, captured status, and Pro plan
activation. Identify replay/idempotency concerns and recommend safe fixes.
```

### Prompt 20 – Stripe Checkout
```text
Review stripeController.js and stripeRoutes.js. Explain Checkout session
creation, customer email, amount and currency, success/cancel URLs, and
session retrieval. Check ownership validation and payment status handling.
Do not claim that Stripe activates the Pro plan unless that behavior is
actually implemented.
```

### Prompt 21 – Payment testing
```text
Prepare a payment integration test plan using Razorpay and Stripe test mode.
Cover missing credentials, successful test payment, failed payment, cancelled
checkout, invalid verification details, wrong account, and provider errors.
Never use real payment credentials in examples.
```

---

## 6. Frontend and Backend Integration

### Prompt 22 – API service review
```text
Review frontend/src/services/api.js. Check the API base URL, JSON headers,
JWT Authorization header, response parsing, and error handling. Ensure that
the frontend uses VITE_API_URL and that secret credentials are never exposed
through frontend environment variables.
```

### Prompt 23 – CORS and connectivity
```text
Troubleshoot frontend-to-backend connectivity for TaskMatrix. Check the
frontend VITE_API_URL, backend PORT, CLIENT_URL, CORS origin, server status,
network errors, and API route prefixes. Give PowerShell commands where useful.
```

### Prompt 24 – End-to-end workflow
```text
Create a manual end-to-end test plan:
1. Register a new account.
2. Log in.
3. Open the dashboard.
4. Create a task.
5. Edit the task.
6. Change status and priority.
7. Delete the task.
8. Check dashboard statistics.
9. Test payment checkout in provider test mode.
10. Log out and verify protected-route behavior.

Include expected results and do not fabricate test outcomes.
```

---

## 7. Debugging and Code Quality

### Prompt 25 – Debug an error
```text
Act as a senior debugging engineer. I will provide a TaskMatrix source file,
terminal output, browser console error, or API response. Identify the root
cause, explain it in beginner-friendly language, provide the smallest safe
fix, and give exact steps to verify it. Do not rewrite unrelated files.
```

### Prompt 26 – Preserve existing functionality
```text
Before changing code, inspect the current implementation and list the files
that need changes. Preserve existing routes, API response shapes, database
fields, and working UI behavior unless a change is necessary. Provide complete
updated file contents and explain each modification.
```

### Prompt 27 – Performance review
```text
Review TaskMatrix for avoidable React re-renders, repeated API requests,
inefficient MongoDB queries, oversized frontend assets, and unnecessary
dependencies. Prioritize measurable improvements and avoid premature
optimization.
```

### Prompt 28 – Security review
```text
Perform a security review of TaskMatrix authentication, task authorization,
input validation, CORS, environment variables, localStorage token storage,
Razorpay verification, and Stripe session verification. Separate confirmed
vulnerabilities from recommendations. Never reveal actual secrets.
```

---

## 8. GitHub and Documentation

### Prompt 29 – README update
```text
Write or update README.md based only on the actual TaskMatrix source code.
Include overview, implemented features, technology stack, folder structure,
environment setup, installation, API routes, data models, security notes,
testing checklist, and future enhancements. Do not invent deployment URLs,
test results, or unsupported features.
```

### Prompt 30 – Prompts documentation
```text
Create a Prompts.md file for TaskMatrix. Organize reusable prompts into
planning, frontend, backend, database, authentication, task management,
payments, integration, testing, debugging, security, and GitHub documentation.
Keep all prompts aligned with the current repository.
```

### Prompt 31 – GitHub publishing with PowerShell
```text
Guide me step by step to publish the complete TaskMatrix project from Windows
PowerShell to my GitHub repository. Show commands to configure my Git author,
initialize Git if needed, check .gitignore, inspect git status, commit all
project files, set the main branch, configure the origin remote, and push.
Warn me not to upload .env, credentials, node_modules, or build output.
```

---

## 9. Recommended Development Workflow

1. Inspect the current source code and sprint requirements.
2. Confirm the backend and frontend dependencies install successfully.
3. Configure local environment variables.
4. Start MongoDB and verify the backend health endpoint.
5. Test registration, login, and authenticated profile retrieval.
6. Test task creation, listing, update, deletion, and ownership checks.
7. Verify dashboard statistics and chart behavior.
8. Test Razorpay and Stripe using test credentials only.
9. Review security, error handling, and responsive UI.
10. Update README.md and Prompts.md to reflect verified functionality.
11. Check Git status and ensure secrets are excluded.
12. Commit and push the project to the intended GitHub repository.

---

## 10. Responsible AI-Assisted Development

- Share only the source code and error details needed for a task.
- Never share real passwords, MongoDB connection strings, JWT secrets, or payment credentials.
- Review generated code before applying it.
- Run the application and verify changes locally.
- Do not claim that a feature or test is complete without evidence.
- Preserve existing functionality and project structure.
- Keep documentation synchronized with the actual implementation.

---

## Project Details

- **Project:** TaskMatrix – Feature Complete
- **Program:** ProDesk IT Sprint 15
- **Developer:** Niranjan Kumar
- **Frontend:** React and Vite
- **Backend:** Node.js and Express
- **Database:** MongoDB and Mongoose
- **Authentication:** JWT and bcryptjs
- **Payments:** Razorpay and Stripe
- **Repository:** https://github.com/Niranjankumar6108/Prodesk_IT_Feature-Complete-TaskMatrix_Sprint_15
