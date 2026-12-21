CareerTrack – Job & Internship Application Manager

CareerTrack is a full-stack MERN application that helps users organize, manage, and track their job and internship applications in one place.
It provides a modern dashboard to monitor application progress, manage job opportunities, and stay organized throughout the job search process.

Features
•	User Authentication – Secure registration and login using JWT and HTTP-only cookies.
•	Dashboard – View total applications and status-wise statistics.
•	Add Applications – Save company, job role, job type, application date, job link, and notes.
•	Update Applications – Edit existing application details.
•	Delete Applications – Remove applications when required.
•	Search Applications – Search by company name or job role.
•	Filter Applications – Filter by Applied, Interview, Selected, and Rejected status.
•	Protected Routes – Restrict access to authenticated users.
•	Modern UI – Clean, responsive SaaS-style dashboard.

Tech Stack
Frontend -	React.js, React Router DOM, Axios, CSS3, Vite
Backend	- Node.js, Express.js
Database -	MongoDB Atlas, Mongoose
Authentication -	JWT, bcryptjs, HTTP-only Cookies
Security - Helmet, Cookie Parser
Tools	- VS Code, Git, GitHub, Postman, CodeZero

Project Structure
CareerTrack/
│
├── client/
│   └── src/
│       ├── assets/
│       ├── components/
│       │   └── protectedRoute.jsx
│       ├── context/
│       │   └── authContext.jsx
│       ├── pages/
│       │   ├── login.jsx
│       │   ├── register.jsx
│       │   ├── dashboard.jsx
│       │   └── applications.jsx
│       ├── services/
│       │   └── api.js
│       ├── App.jsx
│       ├── App.css
│       └── index.css
│
├── server/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── applicationController.js
│   │   └── authController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── application.js
│   │   └── user.js
│   ├── routes/
│   │   ├── applicationRoutes.js
│   │   └── authRoutes.js
│   ├── app.js
│   └── server.js
│
├── .gitignore
└── README.md

Installation and Setup
Follow these steps to run the project locally.
Prerequisites
•	Node.js and npm
•	MongoDB Atlas account
•	Git
1. Clone the Repository
git clone https://github.com/samruddhiashokpandule/CareerTrack.git
cd CareerTrack
2. Backend Setup
Navigate to the server directory:
cd server
npm install
Create a .env file inside the server directory:
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
NODE_ENV=development
Start the backend server:
npm run dev
Backend runs at: http://localhost:5000
3. Frontend Setup
Open a new terminal from the main project directory:
cd client
npm install
npm run dev
Frontend runs at: http://localhost:5173
API Endpoints
Authentication
Method	Endpoint	Description
POST	/api/auth/register	Register a new user
POST	/api/auth/login	Login
POST	/api/auth/logout	Logout
GET	/api/auth/me	Get current user

Applications
Method	Endpoint	Description
POST	/api/applications	Create application
GET	/api/applications	Get all user applications
PUT	/api/applications/:id	Update application
DELETE	/api/applications/:id	Delete application

Security
•	Passwords are hashed using bcryptjs.
•	JWT authentication uses HTTP-only cookies.
•	Protected routes prevent unauthorized access.
•	Application records are restricted to their respective users.
•	Environment variables are used to store sensitive configuration.
•	.env files are excluded from Git version control.

AI-Assisted Development Using CodeZero
CodeZero was used as an AI-assisted development tool during the development and review of CareerTrack.
Tasks Performed Using CodeZero
1. Project Architecture Analysis
•	Analyzed the overall MERN project structure.
•	Reviewed the React frontend, Express backend, authentication flow, MongoDB models, and API routes.
•	Used the analysis to understand the interaction between different application components.
•	Independently reviewed the project structure and verified the findings.
2. Authentication and Security Review
•	Reviewed the authentication implementation, including password hashing with bcrypt, JWT-based authentication, and HTTP-only cookies.
•	Examined cookie configuration, CORS settings, and authentication middleware.
•	Identified areas requiring additional security consideration.
•	Independently checked the existing implementation and evaluated the suggested improvements.
3. CRUD API Validation and Error-Handling Review
•	Analyzed the application CRUD operations: Create, Read, Update, and Delete.
•	Reviewed input validation for company names, job roles, job types, application statuses, and applied dates.
•	Identified potential issues involving invalid MongoDB ObjectIds, whitespace-only fields, and Mongoose errors.
•	Used the analysis to prepare an implementation plan for consistent validation and HTTP error handling.
Independent Verification and Final Outcome
The CodeZero analysis and recommendations were reviewed against the actual project code. The developer independently implemented and checked the final CRUD validation and error-handling changes.
•	Shared validation logic for creating and updating applications.
•	Trimming and validation of string fields.
•	Validation of job type and application status values.
•	Strict applied-date validation.
•	HTTP 400 responses for invalid ObjectIds and Mongoose validation or casting errors.
•	Preservation of user-specific ownership checks.
CodeZero was used as a development and code-review assistant, while implementation decisions, code changes, and verification remained under the developer’s responsibility.
Future Enhancements
•	Application deadline reminders.
•	Visual analytics and progress charts.
•	Resume and document management.
•	Interview scheduling and tracking.
•	Email notifications.
•	Live deployment.

Author
Samruddhi Ashok Pandule
B.Tech – Computer Science and Engineering
GitHub: https://github.com/samruddhiashokpandule
Project Repository: https://github.com/samruddhiashokpandule/CareerTrack
CareerTrack – Organize Your Applications. Track Your Progress. Build Your Career. 
