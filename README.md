# Pinspire

A professional Pinterest-inspired full stack app with React/Next.js frontend and Node/Express backend.

## Features

- Responsive masonry-style feed
- Authentication and protected routes
- Image upload support with backend file storage
- Create post page with URL or upload option
- Post detail page with like/save/comment interactions
- User profile page with own posts and saved posts
- Search and category filtering

## Setup

1. Install dependencies:
   ```bash
   npm run install:all
   ```
2. Create a `.env` file in `backend` based on `.env.example`.
3. Start the app:
   ```bash
   npm run dev
   ```
4. Open the frontend:
   ```bash
   http://localhost:3000
   ```

## Notes

- The backend exposes `/api/upload` for image uploads.
- Uploaded images are stored in `backend/uploads` and served from `/uploads`.
- The frontend includes registration, login, post creation, profile, and post detail pages.

## Stack

- Frontend: Next.js, React
- Backend: Node.js, Express, MongoDB
- Database: MongoDB with Mongoose
- File upload: multer
