# Skill Xchange

A simple MERN stack CRUD app for posting and browsing skill-exchange listings (skill offered, skill wanted, category, experience level, availability).

## Stack

- MongoDB + Mongoose
- Express
- React (Vite) + Tailwind CSS
- Axios

## Project structure

```
skill-xchange/
  backend/
    models/Skill.js
    routes/skillRoutes.js
    server.js
    .env
    package.json
  frontend/
    src/
      components/SkillForm.jsx
      components/SkillList.jsx
      App.jsx
      main.jsx
      index.css
    index.html
    package.json
```

## Setup

### 1. Backend

```
cd backend
npm install
```

Edit `.env` if needed (defaults to a local MongoDB instance):

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/skillxchange
```

Start MongoDB locally, then run the server:

```
npm run dev
```

The API runs at `http://localhost:5000/api/skills`.

### 2. Frontend

In a separate terminal:

```
cd frontend
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

## API endpoints

| Method | Route              | Description          |
|--------|---------------------|-----------------------|
| GET    | /api/skills          | Get all listings      |
| GET    | /api/skills/:id       | Get a single listing  |
| POST   | /api/skills          | Create a listing      |
| PUT    | /api/skills/:id       | Update a listing      |
| DELETE | /api/skills/:id       | Delete a listing      |

## Skill listing fields

- fullName
- email
- skillOffered
- skillWanted
- category (Technology, Design, Music, Language, Business, Other)
- experienceLevel (Beginner, Intermediate, Expert)
- availableFrom (date)
