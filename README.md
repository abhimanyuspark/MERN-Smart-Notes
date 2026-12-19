# 📝 MERN Smart Notes - AI-Powered Note Taking & Document Analysis

An intelligent, full-stack MERN application that transforms uploaded PDFs and images into structured notes, AI-generated summaries, interactive Q&A chats, and auto-generated quizzes.

---

## ✨ Key Features

- 📄 **Document Upload & Text Extraction**:
  - Extract readable text from **PDFs** using `pdf2json`.
  - Extract text from **Images** (JPEG/PNG) via Optical Character Recognition (OCR) using `tesseract.js`.
  - Append new documents to existing notes dynamically.

- 🤖 **AI Insights & Summarization**:
  - Leverages Groq AI (`llama-3.3-70b-versatile`) to generate concise summaries, smart titles, and key questions from your uploaded documents.

- 💬 **Interactive AI Note Chat**:
  - Chat directly with your notes and document context using an integrated AI assistant.

- 🎯 **AI Quiz Generation**:
  - Auto-generate multiple-choice quizzes (MCQs) with detailed explanations, options, and hints based on your note contents.

- 🔐 **Authentication & Security**:
  - User Sign Up, Sign In, and Logout using JSON Web Tokens (JWT) stored safely in HTTP-only cookies.
  - Password hashing via `bcrypt`.
  - Route protection across client and server.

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
│   │   ├── config/         # Database connection setup
│   │   ├── controllers/    # Auth, Note, Chat, Quiz logic
│   │   ├── middlewares/    # Auth and Multer file upload middlewares
│   │   ├── models/         # Mongoose schemas (User, Note, Media, Chat)
│   │   ├── routes/         # Express API routes
│   │   ├── services/       # AI, OCR, PDF parser, and Media processing services
│   │   └── index.js        # Server entry point
│   ├── uploads/            # Uploaded files storage
│   ├── .env                # Environment variables
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/     # UI components and layout wrappers
│   │   ├── pages/          # Application pages (Home, Login, Register, Note, Profile)
│   │   ├── redux/          # Redux slices and store setup
│   │   ├── utils/          # Axios instance and helpers
│   │   ├── App.jsx         # App router configuration
│   │   └── main.jsx        # App mounting entry point
│   ├── .env                # Frontend environment config
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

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

# AI API Keys
GROQ_API_KEY=your_groq_api_key
GOOGLE_API_KEY=your_google_api_key # (optional)
OPENAI_API_KEY=your_openai_api_key # (optional)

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
| `POST` | `/api/auth/login` | Login user & issue JWT | ❌ |
| `POST` | `/api/auth/logout` | Clear cookie & logout | ❌ |
| `GET` | `/api/auth/refresh` | Verify session & fetch user data | 🔐 |

### 📝 Notes (`/api/notes`)
| Method | Endpoint | Description | Auth Required |
| --- | --- | --- | --- |
| `POST` | `/api/notes/upload` | Create note by uploading PDF/Images | 🔐 |
| `POST` | `/api/notes/upload/:noteId` | Append files to existing note | 🔐 |
| `GET` | `/api/notes/` | Fetch all user notes | 🔐 |
| `GET` | `/api/notes/:id` | Fetch single note details | 🔐 |
| `DELETE` | `/api/notes/delete-multiple` | Delete multiple notes & media | 🔐 |

### 💬 Chat (`/api/chats`)
| Method | Endpoint | Description | Auth Required |
| --- | --- | --- | --- |
| `POST` | `/api/chats/:chatId/message` | Send message to AI note chat | 🔐 |
| `GET` | `/api/chats/:chatId/messages` | Get all messages for a note chat | 🔐 |

### 🎯 Quiz (`/api/quizzes`)
| Method | Endpoint | Description | Auth Required |
| --- | --- | --- | --- |
| `GET` | `/api/quizzes/:noteId` | Generate quiz from note content | 🔐 |

---

## 📄 License

This project is licensed under the **ISC License**.

---

## 👤 Author

**Abhimanyu**
