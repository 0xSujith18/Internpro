# InternPro - Internship Platform

Full-stack internship and project management platform with React frontend and Node.js backend.

## Features

### Student Module
- Skill assessment & profile creation
- Browse and apply for internships
- Progress tracking dashboard
- Mentor interaction

### Mentor/Company Module
- Post internships & projects
- Evaluate student applications
- Provide feedback & ratings

### Admin Module
- User verification
- Analytics & reports
- Platform moderation

## Tech Stack
- Frontend: React.js
- Backend: Node.js/Express
- Database: MongoDB
- Auth: JWT

## Setup

1. Install dependencies:
```bash
npm run install-all
```

2. Configure environment:
```bash
cd server
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
```

3. Run the application:
```bash
npm run dev
```

Frontend: http://localhost:3000
Backend: http://localhost:5000
