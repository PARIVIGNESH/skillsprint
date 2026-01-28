# SkillSprint - Student Skill Challenge System

A comprehensive web-based platform for managing student skill challenges and learning assessments. Built with React + Vite (frontend) and Node.js + Express + MongoDB (backend).

## Features

### For Students
- ✅ User registration and authentication
- ✅ Browse available skill challenges
- ✅ View detailed challenge information
- ✅ Submit solutions (text or GitHub links)
- ✅ Track submission status (Pending/Reviewed)
- ✅ View feedback from instructors
- ✅ Update submissions before review

### For Admins/Instructors
- ✅ Create skill-based challenges with difficulty levels
- ✅ View all created challenges
- ✅ Review student submissions
- ✅ Provide feedback on submissions
- ✅ Update submission status
- ✅ Track submission metrics

## Project Structure

```
skillsprint/
├── skillsprint-frontend/          # React + Vite frontend
│   ├── src/
│   │   ├── components/            # React components (Navbar, Cards, etc)
│   │   ├── pages/                 # Page components (Dashboard, Login, etc)
│   │   ├── services/              # API service layer
│   │   ├── context/               # Auth context for state management
│   │   ├── App.jsx                # Main app component
│   │   ├── main.jsx               # Entry point
│   │   └── index.css              # Tailwind CSS
│   ├── index.html                 # HTML entry
│   ├── vite.config.js             # Vite configuration
│   ├── tailwind.config.js         # Tailwind CSS config
│   └── package.json
│
└── skillsprint-backend/           # Node.js + Express backend
    ├── models/                    # MongoDB schemas
    │   ├── User.js
    │   ├── Challenge.js
    │   └── Submission.js
    ├── controllers/               # Route controllers
    │   ├── authController.js
    │   ├── challengeController.js
    │   └── submissionController.js
    ├── routes/                    # API routes
    │   ├── authRoutes.js
    │   ├── challengeRoutes.js
    │   └── submissionRoutes.js
    ├── middleware/                # Custom middleware
    │   └── auth.js
    ├── config/                    # Configuration
    │   └── db.js
    ├── server.js                  # Main server file
    ├── .env.example               # Environment variables template
    └── package.json
```

## Technology Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn package manager

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd skillsprint-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file**
   ```bash
   cp .env.example .env
   ```

4. **Configure .env file**
   ```env
   MONGODB_URI=mongodb://localhost:27017/skillsprint
   JWT_SECRET=your_jwt_secret_key_change_in_production
   JWT_EXPIRE=7d
   PORT=5000
   NODE_ENV=development
   ```

   **For MongoDB Atlas:**
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/skillsprint
   ```

5. **Start the backend server**
   ```bash
   npm run dev
   ```
   Server runs on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd skillsprint-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   App runs on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Challenges
- `GET /api/challenges` - Get all challenges
- `GET /api/challenges/:id` - Get challenge details
- `POST /api/challenges` - Create challenge (admin only)
- `PUT /api/challenges/:id` - Update challenge (admin only)
- `DELETE /api/challenges/:id` - Delete challenge (admin only)

### Submissions
- `POST /api/submissions` - Submit solution
- `GET /api/submissions/student/my-submissions` - Get student's submissions
- `GET /api/submissions/challenge/:challengeId` - Get submissions for a challenge (admin only)
- `GET /api/submissions/:id` - Get submission details
- `PUT /api/submissions/:submissionId` - Update submission status (admin only)

## User Roles & Access Control

### Student
- View all challenges and their details
- Submit responses to challenges
- View their submission history and status
- Cannot create or modify challenges

### Admin/Instructor
- Create new challenges with difficulty levels
- View all challenges and student submissions
- Review submissions and provide feedback
- Update submission status

## Default Test Credentials

After setup, create accounts using the registration form:

**For Admin:**
- Register with role "Admin/Instructor"
- Create challenges
- Review student submissions

**For Student:**
- Register with role "Student"
- Browse and submit solutions

## Database Schema

### User
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: enum ["student", "admin"],
  timestamps
}
```

### Challenge
```javascript
{
  title: String,
  description: String,
  difficultyLevel: enum ["beginner", "intermediate", "advanced"],
  createdBy: ObjectId (User),
  submissionCount: Number,
  timestamps
}
```

### Submission
```javascript
{
  challengeId: ObjectId (Challenge),
  studentId: ObjectId (User),
  submissionText: String,
  githubLink: String,
  status: enum ["pending", "reviewed"],
  feedback: String,
  reviewedBy: ObjectId (User),
  reviewedAt: Date,
  timestamps
}
```

## Usage Flow

### For Students
1. Register as a Student
2. Login to dashboard
3. Browse available challenges
4. Click on a challenge to see details
5. Submit solution (text or GitHub link)
6. View submission status
7. See feedback once reviewed

### For Admins
1. Register as an Admin
2. Login to dashboard
3. Click "Create Challenge" button
4. Fill in challenge details (title, description, difficulty)
5. View created challenges
6. Click on a challenge to see submissions
7. Review submissions and provide feedback

## Features Breakdown

### Clear and Intuitive UI
- Clean design with consistent color scheme
- Responsive layout for mobile, tablet, desktop
- Smooth transitions and hover effects
- Clear call-to-action buttons

### Role-Based Access
- Middleware validates user roles
- Protected routes prevent unauthorized access
- Different dashboards for students and admins

### Data Persistence
- MongoDB stores all data persistently
- Unique constraints on user emails
- Unique index on challenge-student submissions

### Authentication
- JWT tokens for secure API access
- Password hashing with bcryptjs
- Token stored in localStorage

## Development Tips

1. **Frontend debugging**: Use React Developer Tools browser extension
2. **API testing**: Use Postman or VS Code REST Client
3. **Database inspection**: Use MongoDB Compass
4. **Server logging**: Check terminal for backend logs

## Deployment

### Frontend (Vercel, Netlify)
```bash
npm run build
# Deploy dist folder
```

### Backend (Heroku, Railway, Render)
```bash
# Set environment variables in hosting platform
# Deploy from GitHub or CLI
```

## Future Enhancements

- Auto-grading system for code submissions
- Discussion forum for challenges
- Leaderboard and achievements
- Analytics dashboard
- Email notifications
- Code editor integration
- Video tutorials per challenge

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running locally OR
- Update MONGODB_URI in .env with correct credentials

### CORS Error
- Ensure vite.config.js has correct proxy setting
- Backend CORS middleware is enabled

### Port Already in Use
- Change PORT in .env (backend) or vite.config.js (frontend)
- Or kill the process using the port

## License

MIT License - Open source project for educational purposes.
