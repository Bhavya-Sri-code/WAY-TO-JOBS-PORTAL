📌 Way to Jobs – Full Stack Job Portal

Way to Jobs is a full-stack job portal application where job seekers can apply for jobs and employers can post and manage job listings.
The project is built using MERN stack with role-based authentication, JWT security, and a scalable folder structure.

🚀 Features
👤 Authentication & Authorization

User registration and login

JWT-based authentication

Role-based access (Job Seeker / Employer / Admin)

💼 Job Management (Employer/Admin)

Create job posts

Update job details

Delete jobs

View applications for a job

🧑‍💻 Job Seeker

View all available jobs

Apply for jobs

View applied jobs

Track application status

📩 Applications

Apply to jobs only once

Employer can update application status

Email notification on application status update

🛠 Tech Stack
Backend

Node.js

Express.js

MongoDB (Mongoose)

JWT Authentication

Nodemailer (Email notifications)

Frontend

React.js

React Router

Axios (with interceptors)

CSS (component-level styling)

📁 Project Structure
way-to-jobs/
│
├── backend/
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   ├── utils/
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── services/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
├── .gitignore
└── README.md

🔑 Roles
Role	Permissions
Job Seeker	View & apply for jobs
Employer	Post jobs, manage applications
Admin	Full access
⚙️ Setup Instructions
1️⃣ Clone the repository
git clone https://github.com/your-username/way-to-jobs.git
cd way-to-jobs

2️⃣ Backend Setup
cd backend
npm install


Create .env file:

MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
EMAIL_USER=your_email
EMAIL_PASS=your_email_password


Run backend:

npm start


Backend runs on:

http://localhost:5000

3️⃣ Frontend Setup
cd frontend
npm install
npm start


Frontend runs on:

http://localhost:3000

🔐 API Authentication

JWT token stored in localStorage

Axios interceptor attaches token automatically

🧪 API Testing

Tested using Thunder Client

Role-based testing with different JWT tokens

📌 Future Enhancements

Search & filter jobs

Resume upload

Employer dashboard analytics

Deployment (Render + Netlify)

👨‍💻 Author

Bhavya Sri
Computer Science Engineering Student
Aspiring Full-Stack Developer 🚀

⭐️ If you like this project

Give it a ⭐️ on GitHub and feel free to fork!
