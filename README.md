# 🎵 Spotify-RBAC Backend

A Spotify-inspired backend API implementing **Role-Based Access Control (RBAC)** and **JWT authentication**. The application supports multiple user roles, allowing artists to manage albums and songs while regular users can browse available music content securely.

## 🚀 Features

- 🔐 JWT Authentication
- 🍪 Secure Cookie-Based Sessions
- 👥 Role-Based Access Control (User & Artist)
- 🎵 Song Management APIs
- 💿 Album Management APIs
- 🛡 Protected Routes and Middleware
- 🗄 MongoDB Database with Mongoose ODM
- 🔗 RESTful API Architecture

## 🛠 Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (JSON Web Tokens)
- Cookie Parser
- bcrypt

## 📂 Project Structure

```
src/
├── controllers/
├── middleware/
├── models/
├── routes/
├── db/
└── utils/
```

## ⚙️ Installation

Clone the repository:

```bash
git clone <repository-url>
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file and configure:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
NODE_ENV=development
```

Start the server:

```bash
npm run dev
```

## 🔑 Roles

### User
- Browse available songs and albums.
- Access protected resources.

### Artist
- Create songs.
- Create albums.
- Manage their content.

## 📌 API Highlights

- Authentication APIs
- User APIs
- Artist APIs
- Song APIs
- Album APIs

## 🏗 Built With

This project was built to practice and demonstrate:

- Backend development with Express.js
- Authentication and authorization using JWT
- Role-Based Access Control (RBAC)
- MongoDB schema design and relationships
- Building scalable REST APIs

---

⭐ Feel free to fork, explore, and contribute!
