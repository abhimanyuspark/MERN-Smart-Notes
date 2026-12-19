# 📝 MERN Smart Notes - AI-Powered Note Taking & Interactive Quiz System

An intelligent, full-stack MERN application that transforms uploaded PDFs and images into structured notes, AI-generated summaries, interactive Q&A chats, and persistent multiple-choice quizzes with attempt analytics.

---

## ✨ Key Features

- 📄 **Document Upload & Multi-Format OCR**:
  - Extract readable text from **PDFs** using `pdf2json`.
  - Extract text from **Images** (JPEG/PNG) via Optical Character Recognition (OCR) using `tesseract.js`.
  - Append new documents or images to existing notes seamlessly.

- 🤖 **AI Insights & Summarization**:
  - Automatically generates concise summaries, smart titles, and 5 suggested questions for every uploaded document set using **Groq AI**.

- 💬 **Interactive AI Note Chat & Tutor Mode**:
  - Context-aware chat with your notes.
  - Automatically detects document types (e.g. syllabus/topic list vs detailed docs) and switches into **Tutor Mode** for clear, structured explanations.

- 🎯 **Full Interactive Quiz System & Database Persistence**:
  - **AI Quiz Generation**: Creates 10 multiple-choice questions (MCQs) with 4 options (A-D), explanations for each option, and hints.
  - **Interactive Player**: Real-time answer feedback (`✓` Correct / `✕` Incorrect), option-level explanations, hints toggle, question progress, and final score percentage.
  - **Database Storage**: Stores created quizzes (`Quiz` model) and attempt history (`QuizResult` model) in MongoDB.
  - **Attempt Analytics**: Tracks total attempts (`attemptsCount`) and personal best (`highestScore`) for each quiz.

- 🛡️ **Resilient AI Model Engine**:
  - Built-in automatic candidate model fallback for Groq API (`openai/gpt-oss-20b`, `llama-3.3-70b-versatile`, `llama-3.1-8192`, `llama3-70b-8192`, `mixtral-8x7b-32768`).

- 🔐 **Authentication & Security**:
  - User Sign Up, Sign In, and Logout using JSON Web Tokens (JWT) stored in HTTP-only cookies.
  - Password hashing via `bcrypt`.
  - Protected API routes and client-side route guards.

- 🎨 **Modern Responsive UI**:
  - Modern layout built with **React 19**, **Tailwind CSS v4**, and **DaisyUI**.
  - State management powered by **Redux Toolkit**.

---

## 🛠️ Tech Stack

### **Frontend**
- **Framework**: React 19 + Vite 8
- **State Management**: Redux Toolkit (`@reduxjs/toolkit`, `react-redux`)
- **Routing**: React Router v7
- **Styling**: Tailwind CSS v4, DaisyUI
- **Markdown & Notifications**: `react-markdown`, `remark-gfm`, `react-hot-toast`, `sweetalert2`
- **HTTP Client**: Axios (with credentials support)

### **Backend**
- **Runtime**: Node.js (ES Modules)
- **Framework**: Express 5
- **Database**: MongoDB & Mongoose 9
- **Authentication**: JWT (`jsonwebtoken`), `cookie-parser`, `bcrypt`
- **File Processing**: `multer`, `pdf2json`, `tesseract.js` (OCR)
- **AI Integrations**: Groq SDK (`groq-sdk`), `@google/genai`, `openai`

---

## 📁 Project Structure

```text
MERN-Smart-Notes/
├── backend/
│   ├── src/
│   │   ├── config/         # Database connection setup (connectDB)
│   │   ├── controllers/    # Auth, Note, Chat, Quiz logic
│   │   ├── middlewares/    # Auth protection and Multer upload middlewares
│   │   ├── models/         # User, Note, Media, Chat, Quiz, QuizResult schemas
│   │   ├── routes/         # Express API routes
│   │   ├── services/       # AI fallback engine, OCR, PDF parser, Quiz normalizer
│   │   └── index.js        # Server entry point
│   ├── uploads/            # Local media file storage
│   ├── .env                # Backend environment configuration
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/     # UI layout, NoteChat, NoteStudio, QuizModal, UploadModal
│   │   ├── pages/          # Home, Login, Register, Note, Profile, Settings, NotFound
│   │   ├── redux/          # Redux slices (auth, note, chat, quiz) & store setup
│   │   ├── utils/          # Axios instance and error helpers
│   │   ├── App.jsx         # App router configuration
│   │   └── main.jsx        # App entry point
│   ├── .env                # Frontend environment config
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

---

## 🗄️ Database Schemas

- **`User`**: `name`, `email`, `password`, `role`, `avatar`, `isBlocked`
- **`Note`**: `userId`, `title`, `summary`, `combinedText`, `suggestedQuestions`, `medias`, `chatId`
- **`Media`**: `noteId`, `mediaType`, `fileName`, `mediaUrl`, `mimeType`, `fileSize`, `extractedText`
- **`Chat`**: `noteId`, `userId`, `mediaIds`, `title`, `extractedContext`, `messages`
- **`Quiz`**: `userId`, `noteId`, `title`, `questions` (options, correctAnswer, hint), `attemptsCount`, `highestScore`
- **`QuizResult`**: `userId`, `quizId`, `noteId`, `score`, `totalQuestions`, `percentage`, `userAnswers`

---

## 🚀 Getting Started

### **Prerequisites**
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [MongoDB](https://www.mongodb.com/) instance (local or MongoDB Atlas)
- [Groq API Key](https://console.groq.com/) for AI features

---

### **1. Clone the Repository**

```bash
git clone https://github.com/your-username/MERN-Smart-Notes.git
cd MERN-Smart-Notes
```

---

### **2. Setup Backend**

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend/` directory:

```env
PORT=3000
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key

# AI Configuration
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=openai/gpt-oss-20b # (optional model override)

NODE_ENV=development
FRONTEND_ORIGIN=http://localhost:5173
BACKEND_ORIGIN=http://localhost:3000
```

Start the backend server:

```bash
# Development mode (Nodemon)
npm run dev

# Production mode
npm start
```

---

### **3. Setup Frontend**

Open a new terminal window:

```bash
cd frontend
npm install
```

Create a `.env` file inside the `frontend/` directory (optional):

```env
VITE_BACKEND_URL=http://localhost:3000
```

Start the frontend development server:

```bash
npm run dev
```

Visit the app in your browser at: `http://localhost:5173`

---

## 📡 API Endpoints

### 🔑 Authentication (`/api/auth`)
| Method | Endpoint | Description | Auth Required |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Register a new user | ❌ |
| `POST` | `/api/auth/login` | Login user & issue JWT cookie | ❌ |
| `POST` | `/api/auth/logout` | Clear auth cookie & logout | ❌ |
| `GET` | `/api/auth/refresh` | Verify session & fetch user data | 🔐 |

### 📝 Notes (`/api/notes`)
| Method | Endpoint | Description | Auth Required |
| --- | --- | --- | --- |
| `POST` | `/api/notes/upload` | Create note by uploading PDF/Images | 🔐 |
| `POST` | `/api/notes/upload/:noteId` | Append new files to existing note | 🔐 |
| `GET` | `/api/notes/` | Fetch all user notes | 🔐 |
| `GET` | `/api/notes/:id` | Fetch single note details | 🔐 |
| `DELETE` | `/api/notes/delete-multiple` | Delete selected notes & media files | 🔐 |

### 💬 Chat (`/api/chats`)
| Method | Endpoint | Description | Auth Required |
| --- | --- | --- | --- |
| `POST` | `/api/chats/:chatId/message` | Send message to AI note chat | 🔐 |
| `GET` | `/api/chats/:chatId/messages` | Get all messages for a note chat | 🔐 |

### 🎯 Quiz (`/api/quizzes`)
| Method | Endpoint | Description | Auth Required |
| --- | --- | --- | --- |
| `POST` | `/api/quizzes/generate` | Generate AI quiz & save to MongoDB | 🔐 |
| `GET` | `/api/quizzes/note/:noteId` | Fetch all saved quizzes for a note | 🔐 |
| `DELETE` | `/api/quizzes/:quizId` | Delete quiz & its attempt results | 🔐 |
| `POST` | `/api/quizzes/:quizId/submit` | Submit quiz attempt & save score in DB | 🔐 |
| `GET` | `/api/quizzes/:quizId/results` | Fetch attempt result history | 🔐 |

---

## 📄 License

This project is licensed under the **ISC License**.

---

## 👤 Author

**Abhimanyu**
