# GPT Clone – AI-Powered Chat Application

An AI-powered chat application built with React, Node.js, Express, TiDB Cloud, and Google Gemini API.

The application allows users to send messages, receive AI-generated responses, and retrieve previous conversations.

## 🌐 Live Demo

[Visit GPT Clone](https://gpt-clone-ud1m.vercel.app/)

## 🚀 Features

- AI-powered conversations using Google Gemini.
- Real-time message submission.
- Conversation history retrieval.
- Persistent conversation storage using TiDB Cloud.
- Responsive chat interface.
- REST API integration between frontend and backend.

## 🛠️ Technologies Used

### Frontend
- React.js
- JavaScript
- CSS3
- Vite
- Axios

### Backend
- Node.js
- Express.js
- REST API

### Database
- TiDB Cloud
- MySQL

### AI Integration
- Google Gemini API

### Deployment
- Vercel – Frontend
- Render – Backend

## 🏗️ Application Architecture

```text
User
 |
 v
React Frontend (Vercel)
 |
 v
Express Backend (Render)
 |
 +---------> TiDB Cloud
 |
 +---------> Google Gemini API
```

## 📂 Project Structure

```text
GPT-Clone/
|
├── Frontend/
│   ├── src/
│   ├── public/
│   └── package.json
|
├── Backend/
│   ├── config/
│   ├── db/
│   ├── src/
│   ├── index.js
│   └── package.json
|
└── README.md
```

## ⚙️ Environment Variables

Configure the following variables privately.

### Backend

```env
PORT=3400
DB_HOST=your_database_host
DB_PORT=4000
DB_USER=your_database_username
DB_PASSWORD=your_database_password
DB_NAME=your_database_name
DB_SSL_CA=./certs/isrgrootx1.pem
GOOGLE_AI_API_KEY=your_gemini_api_key
FRONTEND_URL=http://localhost:5173
```

### Frontend

```env
VITE_API_BASE_URL=http://localhost:3400/api
```

Never upload `.env` files, database passwords, or API keys to GitHub.

## 👨‍💻 Developer

**Addisu Gebewo**

Computer Science Student | Full-Stack Developer

- GitHub: [addisugebewo](https://github.com/addisugebewo)

## 📄 License

This project is developed for educational and portfolio purposes.