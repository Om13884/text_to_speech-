# AI Voice Cloning Text-to-Speech Converter

A full-stack application for converting text to speech using AI voice cloning. Built with React (frontend), FastAPI (backend), and Edge TTS.

---

## Features
- Modern dark-themed UI
- Multiple AI voice options
- FastAPI backend with Edge TTS
- Audio file download and playback

---

## Prerequisites
- **Node.js**: v18.x or v20.x recommended
- **npm**: v9.x or v10.x
- **Python**: 3.10 or 3.11
- **pip**: Latest

---

## Project Structure
```
text-to-speechconverter/
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   ├── utils.py
│   └── voice_clone.py
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
└── README.md
```

---

## Setup & Run Instructions

### 1. Clone the Repository
```sh
git clone <your-repo-url>
cd text-to-speechconverter
```

### 2. Backend Setup (FastAPI + Edge TTS)
```sh
cd backend
python -m venv venv
venv\Scripts\activate  # On Windows
# Or: source venv/bin/activate  # On Mac/Linux
pip install -r requirements.txt

# Run the FastAPI server
uvicorn main:app --reload
```
- The backend will run at `http://127.0.0.1:8000/`

### 3. Frontend Setup (React + Vite + TailwindCSS)
```sh
cd ../frontend
npm install
npm run dev
```
- The frontend will run at `http://localhost:5173/` (default Vite port)

---

## Usage
1. Start the backend server (see above)
2. Start the frontend dev server (see above)
3. Open your browser at `http://localhost:5173/`
4. Enter text, select a voice, and click "Convert to Speech"
5. Listen to or download the generated audio

---

## Deployment
- **Frontend**: Deploy the `frontend` folder to Vercel, Netlify, or any static hosting.
- **Backend**: Deploy the `backend` folder to a Python host (e.g., Render, Railway, Azure, or your own server).
- Update API URLs in the frontend if deploying to production.

---

## Node & Python Versions
- Node.js: v18.x or v20.x
- npm: v9.x or v10.x
- Python: 3.10 or 3.11

---

## Process Overview
1. User enters text and selects a voice in the frontend
2. Frontend sends a POST request to the backend
3. Backend generates speech using Edge TTS and returns the audio file
4. Frontend plays the audio and allows download

---

## Troubleshooting
- Ensure both backend and frontend are running
- If CORS errors occur, check backend CORS settings
- For deployment, update API URLs as needed

---

## License
MIT