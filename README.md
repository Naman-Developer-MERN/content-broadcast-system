# Content Broadcasting System

## Tech Stack

- Node.js
- Express.js
- PostgreSQL

## Features

- Authentication (JWT)
- Role-based access (Teacher, Principal)
- Content Upload (Image)
- Approval Workflow
- Scheduling & Rotation Logic
- Public API

## API Endpoints

### Auth

POST /auth/register  
POST /auth/login  

### Content

POST /content/upload  
PUT /content/approve/:id  
PUT /content/reject/:id  
GET /content/live/:teacherId  

## Scheduling Logic

- Content rotates based on duration
- Only active time window content shown
- Looping system implemented

## How to Run

1. npm install  
2. setup PostgreSQL  
3. npm start  
