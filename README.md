# Project Management Tool (MERN)

Features:
- Task assignment and tracking
- Kanban board for workflows
- Team collaboration with comments
- Project analytics and reporting

Tech stack:
- MongoDB, Express.js, React.js, Node.js

Quick start (dev):
1. Start MongoDB (local or cloud).
2. Backend:
   - cd backend
   - cp .env.example .env (edit MONGO_URI and JWT_SECRET)
   - npm install
   - npm run dev
3. Frontend:
   - cd frontend
   - npm install
   - npm start

What's included:
- backend: Express server, Mongoose models (User, Project, Task, Comment), basic controllers & routes
- frontend: React app skeleton, KanbanBoard component, API service

Next suggestions:
- Add authentication (JWT + refresh tokens)
- Enable drag-and-drop (react-beautiful-dnd or @dnd-kit)
- Add analytics endpoints (task throughput, cycle time)
- Add tests, CI, Docker setup

Contact:
- Repo owner: NahushaRavipudi
