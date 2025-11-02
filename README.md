# 🤖 AI Meme Generator

A modern web application that uses AI to generate hilarious memes based on user input. Simply provide a topic, emotion, or sentence, and watch as the app creates both a funny caption and a matching meme image!

## Features

- ✨ **AI-Powered Caption Generation**: Uses Google Gemini to create witty, viral-worthy meme captions - **100% FREE tier available!**
- 🎨 **AI Image Generation**: Uses Pollinations.ai to generate matching meme images - **Completely FREE, no API key needed!**
- 💾 **Download Memes**: Save your generated memes to your device
- 🎯 **Smart Input**: Accepts topics, emotions, or full sentences
- 🌈 **Beautiful UI**: Modern, responsive design with gradient backgrounds and smooth animations

## Tech Stack

### Frontend
- React 18
- Vite
- Tailwind CSS

### Backend
- Node.js
- Express
- Google Gemini API (Free tier)
- Pollinations.ai (Free image generation)

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Google Gemini API key (free) - [Get your free API key here](https://aistudio.google.com/app/apikey)

## Setup Instructions

### 1. Clone or navigate to the project directory

```bash
cd "C:\Coding\Projects\ai meme generator"
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory (copy from `env.example.txt`):

```env
# Required: Get your free API key at https://aistudio.google.com/app/apikey
GEMINI_API_KEY=your_gemini_api_key_here

PORT=3001

# Note: Pollinations.ai requires NO API key - it's completely free!
```

### 3. Setup Frontend

```bash
cd ../frontend
npm install
```

### 4. Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

The app will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001

## Usage

1. Enter a topic, emotion, or sentence in the input field
2. Optionally specify an emotion/mood for more targeted results
3. Click "Generate Meme" and wait for the AI to create your meme
4. Review your generated caption and image
5. Download the meme to save it locally

## Example Inputs

- Topics: "Monday mornings", "coffee addiction", "coding bugs"
- Emotions: "frustrated", "excited", "confused"
- Sentences: "When you see your code works on the first try", "Me explaining my bugs to the rubber duck"

## API Endpoints

- `POST /api/generate-meme` - Generate both caption and image
- `POST /api/generate-caption` - Generate only the caption
- `POST /api/generate-image` - Generate only the image
- `GET /health` - Health check endpoint

## Project Structure

```
ai meme generator/
├── backend/
│   ├── server.js          # Express server with API routes
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── MemeGenerator.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Future Features (Roadmap)

- 🎭 Custom meme templates
- 📱 Auto-posting to social media
- 🏆 Leaderboard for popular memes
- 👥 User accounts and meme history
- 🎨 Custom styling options

## Free APIs Used

- **Google Gemini API**: Free text generation using Gemini 1.5 Flash model
  - Generous free tier available
  - Get your API key at: https://aistudio.google.com/app/apikey
  - Fast and reliable responses
- **Pollinations.ai**: Completely free image generation - no API key needed!
  - Generates 1024x1024 images
  - Uses Stable Diffusion models

## Deployment on Render

### Backend Deployment

1. Create a new **Web Service** on Render
2. Connect your repository
3. Set the following:
   - **Build Command**: `cd backend && npm install`
   - **Start Command**: `cd backend && node server.js`
   - **Environment Variables**:
     - `GEMINI_API_KEY`: Your Google Gemini API key
     - `PORT`: Leave as default (Render sets this automatically)
4. Deploy and note your backend URL (e.g., `https://your-backend.onrender.com`)

### Frontend Deployment

1. Create a new **Static Site** on Render
2. Connect your repository
3. Set the following:
   - **Build Command**: `cd frontend && npm install && npm run build`
   - **Publish Directory**: `frontend/dist`
   - **Environment Variables**:
     - `VITE_API_URL`: Your backend URL (e.g., `https://your-backend.onrender.com`)
4. Deploy

**Important**: The `VITE_API_URL` environment variable must be set during build time on Render. Make sure to add it in the Render dashboard before building.

### Local Development Setup

For local development, create a `.env` file in the `frontend` directory:

```env
# Leave empty for development (uses Vite proxy)
VITE_API_URL=
```

Or set it to your backend URL if running separately:

```env
VITE_API_URL=http://localhost:3001
```

## Notes

- Google Gemini offers a **generous free tier** - perfect for development and personal use!
- Uses Gemini 2.5 Flash model for fast response times
- Pollinations.ai generates images instantly via URL-based API
- No payment or credit card required for the free tier!
- For production, make sure to set `VITE_API_URL` environment variable to your backend URL

## License

MIT

