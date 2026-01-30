# 🗳️ Live Polling System (Teacher–Student)

A real-time polling and quiz system where a teacher can ask questions live and students respond instantly, built using React, Node.js, Socket.IO, and MongoDB.
This project focuses on real-time state synchronization, clean architecture, and interview-grade design decisions.

## ✨ Features

### 👩‍🏫 Teacher
Create live polls with multiple options
Select exactly one correct option (quiz mode)
Set poll duration (30 / 60 / 90 seconds)
View live responses in real time
Close poll manually (optional)
Poll auto-expires after duration

### 👨‍🎓 Student

Join without authentication
Wait screen until poll starts
Vote once per poll
Instant correct / wrong feedback
Live updates without refresh

###⚡ Real-Time Behavior

Students are notified instantly when poll starts
Live vote counts via WebSockets
Auto recovery on refresh or reconnect
No page reloads required

## 🧠 Architecture Overview
React (Frontend)
 ├── PollContext (Global State)
 ├── Teacher UI
 ├── Student UI
 └── Socket.IO Client
        ↓
Node.js + Express (Backend)
 ├── REST APIs (Create / Close Poll)
 ├── Socket.IO Server (Live Sync)
 ├── MongoDB (Polls & Votes)
 └── Auto Poll Expiry Logic

## 🛠️ Tech Stack

### Frontend

React + TypeScript
Context API
Socket.IO Client
Custom CSS

### Backend

Node.js + Express
TypeScript
Socket.IO
MongoDB + Mongoose

## 🔄 Application Flow

Poll Creation
Teacher creates poll via REST API
Poll is stored in database
Backend emits poll:state via Socket.IO
All connected students receive poll instantly

### Voting
Student submits vote via Socket.IO
Vote stored with one-vote-per-student guarantee
Backend aggregates results
Live results broadcast to all clients

### Poll Expiry
Poll automatically closes after set duration
Students return to waiting screen
Teacher can create next poll immediately

## 🔐 Authorization Strategy

Teacher routes protected using a shared secret
Students require no authentication (assignment scope)
REST APIs are protected, socket events are public
Prevents students from creating or closing polls

## 📁 Project Structure
### Backend
src/
 ├── config/socket.ts
 ├── controllers/poll.controller.ts
 ├── models/
 │   ├── poll.model.ts
 │   └── vote.model.ts
 ├── routes/poll.routes.ts
 ├── sockets/poll.socket.ts
 ├── middlewares/teacher.middleware.ts
 └── utils/timer.ts

### Frontend
src/
 ├── context/PollContext.tsx
 ├── pages/
 │   ├── Teacher.tsx
 │   ├── Student.tsx
 │   └── Welcome.tsx
 ├── components/
 │   ├── PollCard.tsx
 │   ├── Options.tsx
 │   └── Loader.tsx
 └── styles/

## 🧪 How to Use

Open Teacher interface
Open Student interface in another tab/device
Teacher creates a poll
Students see poll instantly
Students vote and receive feedback
Poll auto-closes after time

## 🧩 Key Design Decisions

Socket.IO used for real-time synchronization
Single global PollContext to avoid state mismatch
Backend-controlled poll expiry (source of truth)
Minimal authentication aligned with assignment requirements
Clear separation of REST (commands) and sockets (state)

## 🔮 Future Enhancements

Poll history
Participant list
Student moderation
Role-based authentication
Scalable timer handling (Redis / queues)

## 🏁 Summary

This project demonstrates:
Real-time system design
Clean backend-frontend separation
Reliable socket state management

Production-ready polling logic

Built to closely match real interview expectations and real-world behavior.
