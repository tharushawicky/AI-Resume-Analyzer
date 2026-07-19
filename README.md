# 📄 AI Resume Analyzer

An intelligent, full-stack web application designed to evaluate resumes against modern Applicant Tracking Systems (ATS) and hiring standards. Powered by **OpenRouter API** (Llama 3.1 70B / Mistral Large) and built with **Node.js, Express, React, and Vite**.

---

## ✨ Features

- **📄 Document Text Extraction**: Supports drag-and-drop file upload for both **PDF** and **DOCX** files.
- **📊 ATS Compatibility Scoring**: Generates a dynamic 0–100% compatibility score with automated visual ring meters.
- **🧠 AI Evaluation**: Evaluates overall resume quality and provides an executive summary.
- **🛠️ Skills Assessment**: Highlights identified technical/soft skills and recommends missing skills.
- **💼 Job Role Suggestions**: Recommends suitable target job titles based on candidate background.
- **⚠️ Issues Breakdown**: Detects formatting, grammatical, and content issues.
- **💡 Actionable Improvements**: Gives step-by-step guidance on how to optimize the resume.
- **🎨 Glassmorphism UX/UI**: Styled with a dark space glassmorphic UI, responsive layouts, and smooth animations.

---

## 🛠️ Tech Stack

### **Backend**
- **Node.js & Express**: RESTful API server.
- **Multer**: Memory-storage file upload processing.
- **pdf-parse & mammoth**: Text extraction from PDF and Word documents.
- **OpenRouter API**: LLM inference engine using `meta-llama/llama-3.1-70b-instruct`.

### **Frontend**
- **React 18 & Vite**: Fast SPA architecture.
- **Lucide React**: Icon library.
- **Vanilla CSS**: Custom CSS design system with CSS variables, backdrop filters, and CSS keyframe animations.

---

## 📁 Project Structure

```text
resume_analyzer/
├── backend/
│   ├── controllers/
│   │   └── resumeController.js     # Orchestrates parsing & OpenRouter AI calls
│   ├── routes/
│   │   └── resume.js               # Multer & API route handling
│   ├── services/
│   │   └── openRouterService.js    # OpenRouter API communication & JSON parsing
│   ├── utils/
│   │   └── parser.js               # PDF and DOCX text extractor
│   ├── .env                        # Environment variables (API Key)
│   ├── package.json
│   └── server.js                   # Express server entry point
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.jsx       # Interactive ATS analytics dashboard
│   │   │   └── FileUploader.jsx    # Drag-and-drop file upload component
│   │   ├── services/
│   │   │   └── api.js              # API fetch service
│   │   ├── App.jsx                 # Main layout & application state
│   │   └── index.css               # Space-dark glassmorphism styling
│   ├── package.json
│   └── vite.config.js
├── .gitignore                      # Git safety configuration
└── README.md
```

---

## 🚀 Quick Start Guide

### **Prerequisites**
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- An **OpenRouter API Key** (Get one at [openrouter.ai](https://openrouter.ai/))

---

### **1. Environment Configuration**

Navigate to the `backend` folder and create/edit the `.env` file:

```env
PORT=5000
OPENROUTER_API_KEY=your_openrouter_api_key_here
OPENROUTER_MODEL=meta-llama/llama-3.1-70b-instruct
```

---

### **2. Install Dependencies**

Install backend dependencies:
```bash
cd backend
npm install
```

Install frontend dependencies:
```bash
cd ../frontend
npm install
```

---

### **3. Run Development Servers**

Start the **Backend server** (runs on port 5000):
```bash
cd backend
npm run dev
```

In a new terminal window, start the **Frontend server** (runs on port 5173):
```bash
cd frontend
npm run dev
```

Open your browser and navigate to **`http://localhost:5173`**.

---

## 📡 API Reference

### **Analyze Resume**
- **URL**: `/api/analyze-resume`
- **Method**: `POST`
- **Body**: `multipart/form-data`
  - `resume`: File (`.pdf` or `.docx`, max 5MB)

#### **Example Output (Strict JSON)**
```json
{
  "ats_score": 85,
  "summary": "Strong software development background with clean experience timeline.",
  "skills_found": ["JavaScript", "React", "Node.js", "Express"],
  "missing_skills": ["Docker", "Kubernetes", "AWS"],
  "job_suggestions": ["Full Stack Engineer", "Frontend Developer"],
  "issues": [
    {
      "type": "format",
      "description": "Ensure consistent line spacing throughout education entries."
    }
  ],
  "improvements": [
    "Quantify impact in work experience bullet points using metrics."
  ]
}
```

---

## 🛡️ License

Distributed under the MIT License. See `LICENSE` for more information.
