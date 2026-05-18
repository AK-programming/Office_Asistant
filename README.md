# 🏛️ UET Smart Office Assistant — Kiosk Web Application

> A touch-screen kiosk application for **University of Engineering & Technology, Peshawar** that provides visitors and students with voice-based AI assistance, step-by-step document guidance, and interactive campus navigation — all in a bilingual (English & Urdu) interface.

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [System Architecture](#-system-architecture)
- [Project Structure](#-project-structure)
- [Page Flow & Navigation](#-page-flow--navigation)
- [Technology Stack](#-technology-stack)
- [Voice Chatbot Architecture](#-voice-chatbot-architecture)
- [Campus Navigation System](#-campus-navigation-system)
- [Live Info Bar](#-live-info-bar)
- [Security Features](#-security-features)
- [Getting Started](#-getting-started)
- [Deployment](#-deployment)
- [API Reference](#-api-reference)

---

## 🎯 Overview

The Smart Office Assistant is a **kiosk-style web application** designed to be deployed on a 1920×1080 touch screen at UET Peshawar's main entrance. It serves as a digital reception desk, offering three core services:

| Service | Description |
|---------|-------------|
| 🎙️ **Voice Assistant** | Hold-to-speak AI chatbot powered by Rasa (supports English & Urdu) |
| 📄 **Document Guidance** | Step-by-step instructions for Transcripts, Certificates, Degrees |
| 🗺️ **Campus Navigation** | Interactive map with walking routes to 16+ campus destinations |

---

## ✨ Key Features

- **Voice-Powered AI Chatbot** — Hold-to-speak interface with audio recording, cloud-based Rasa NLU processing, and spoken audio responses
- **Bilingual Support** — Full English & Urdu interface with proper RTL layout for Urdu pages
- **Touch-Optimized UI** — Large buttons, touch feedback effects, ripple animations, kiosk-grade 1920×1080 layout
- **Interactive Campus Map** — Leaflet.js pixel-based map with 16 predefined destinations and walking path routes
- **Live Info Bar** — Real-time clock, date, and Peshawar weather temperature on welcome & home screens
- **Kiosk Auto-Reset** — Automatic return to welcome screen after 90 seconds of inactivity
- **Session Navigation** — Custom history stack with back-button support across all pages
- **12 Transcript Guides** — BSc/MSc/PhD × Interim/Final in both English and Urdu

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                     👤 KIOSK FRONTEND (1920 × 1080)                    │
│                     HTML5 + CSS3 + Vanilla JavaScript                  │
│                                                                         │
│  ┌──────────────┐  ┌──────────────┐  ┌────────────────────────────┐    │
│  │  index.html  │─▶│  2_home.htm  │─▶│  3_voice_chat.html         │    │
│  │  Welcome     │  │  Mode Select │  │  Voice AI Assistant        │    │
│  │  + Info Bar  │  │  + Info Bar  │  │  (Hold-to-Speak)           │    │
│  └──────────────┘  └──────┬───────┘  └──────────┬─────────────────┘    │
│                           │                      │                      │
│                           ▼                      │ Audio POST           │
│                  ┌──────────────────┐             │ (FormData)           │
│                  │ 4_language_      │             │                      │
│                  │ select.html      │             │                      │
│                  │ Eng / Urdu / Pa  │             │                      │
│                  └──────┬───────────┘             │                      │
│                         │                         │                      │
│            ┌────────────┼────────────┐            │                      │
│            ▼            ▼            ▼            │                      │
│    ┌─────────────┐ ┌──────────┐ ┌────────┐       │                      │
│    │ English     │ │ Urdu     │ │ Pashto │       │                      │
│    │ Doc Flow    │ │ Doc Flow │ │ (WIP)  │       │                      │
│    │ 5→6→7 pages │ │ 5→6→7   │ │        │       │                      │
│    └──────┬──────┘ └──────┬──┘ └────────┘       │                      │
│           ▼               ▼                      │                      │
│    ┌──────────────────────────┐                   │                      │
│    │ 8_Navigation.html       │                   │                      │
│    │ Campus Map (Leaflet.js) │                   │                      │
│    └─────────────────────────┘                   │                      │
└──────────────────────────────────────────────────┼──────────────────────┘
                                                   │
                            ┌──────────────────────┘
                            │ HTTPS POST
                            ▼
┌───────────────────────────────────────────────────────────────────────┐
│                    ☁️ RASA CHATBOT (Railway Cloud)                    │
│                                                                       │
│    URL: https://rasa-chatbot-production-c53e.up.railway.app           │
│                                                                       │
│    ┌──────────────────────────────────────────────────────────────┐   │
│    │  POST /process_audio                                         │   │
│    │                                                              │   │
│    │  Request:  FormData { audio: Blob, language: "en"|"ur" }     │   │
│    │                                                              │   │
│    │  ┌────────────┐   ┌──────────────┐   ┌─────────────────┐   │   │
│    │  │ Speech-to- │──▶│ Rasa NLU     │──▶│ Text-to-Speech  │   │   │
│    │  │ Text (STT) │   │ Intent +     │   │ (TTS)           │   │   │
│    │  │            │   │ Response Gen │   │                 │   │   │
│    │  └────────────┘   └──────────────┘   └────────┬────────┘   │   │
│    │                                               │             │   │
│    │  Response: { user_text, bot_text, audio_base64 }            │   │
│    └──────────────────────────────────────────────────────────────┘   │
└───────────────────────────────────────────────────────────────────────┘

                            ┌──────────────────────┐
                            │ 🌤️ OPEN-METEO API    │
                            │ (Free, no API key)   │
                            │                      │
                            │ GET /v1/forecast     │
                            │ Peshawar: 34°N, 71°E │
                            │ → temperature_2m     │
                            │ → weather_code       │
                            └──────────────────────┘
```

---

## 📁 Project Structure

```
MY_Web_App_up/
│
├── Frontend/                              ← Static HTML/CSS/JS Kiosk App
│   │
│   ├── index.html                         ← Welcome screen (auto-redirect 10s)
│   ├── 2_home.htm                         ← Home — Voice or Touch selection
│   ├── 3_voice_chat.html                  ← Voice AI Chatbot interface
│   ├── 4_language_select.html             ← Language: English / Urdu / Pashto
│   │
│   ├── 5_documentation_english.html       ← English: Navigation vs Documentation
│   ├── 5_documentation_urdu.html          ← Urdu: Navigation vs Documentation
│   │
│   ├── 6_english_ui.html                  ← English document type grid
│   ├── 6_urdu_ui.html                     ← Urdu document type grid
│   │
│   ├── 7_transcript.html                  ← English transcript selection (6 types)
│   ├── 7_urdu_transcript.html             ← Urdu transcript selection (6 types)
│   ├── 7_BSc_Final_Transcript.html        ← BSc Final steps (English)
│   ├── 7_BSc_Interim_Transcript.html      ← BSc Interim steps (English)
│   ├── 7_MSc_Final_Transcript.html        ← MSc Final steps (English)
│   ├── 7_MSc_Interim_Transcript.html      ← MSc Interim steps (English)
│   ├── 7_PHD_Final_Transcript.html        ← PhD Final steps (English)
│   ├── 7_PHD_Interim_Transcript.html      ← PhD Interim steps (English)
│   ├── 7_BSc_Final_Transcript_urdu.html   ← BSc Final steps (Urdu)
│   ├── 7_BSc_Interim_Transcript_urdu.html ← BSc Interim steps (Urdu)
│   ├── 7_MSc_Final_Transcript_urdu.html   ← MSc Final steps (Urdu)
│   ├── 7_MSc_Interim_Transcript_urdu.html ← MSc Interim steps (Urdu)
│   ├── 7_PHD_Final_Transcript_urdu.html   ← PhD Final steps (Urdu)
│   ├── 7_PHD_Interim_Transcript_urdu.html ← PhD Interim steps (Urdu)
│   │
│   ├── 8_Navigation.html                  ← Campus map (Leaflet.js)
│   ├── working.html                       ← Pashto "Coming Soon" page
│   │
│   └── assets/
│       ├── css/
│       │   └── main.css                   ← Global stylesheet
│       ├── js/
│       │   └── navigation.js              ← Navigation system + inactivity timeout
│       └── images/                         ← 28 image assets (backgrounds, icons, map)
│
├── Backend/                               ← Reserved for backend components
│
├── ProjectCSVFile.CSV                     ← Knowledge base (FAQ Q&A pairs, 91 KB)
├── Fyp_WEB_App.docx                       ← Project documentation
├── start_server.bat                       ← Windows startup script
├── start_server.sh                        ← Linux startup script
└── README.md                              ← This file
```

---

## 🧭 Page Flow & Navigation

```
                          ┌────────────────────┐
                          │    index.html       │
                          │    Welcome Screen   │
                          │  ┌────────────────┐ │
                          │  │ 🕐 Time        │ │
                          │  │ 📅 Date        │ │
                          │  │ 🌤️ Weather     │ │
                          │  └────────────────┘ │
                          │   (auto 10s →)      │
                          └─────────┬──────────┘
                                    │
                                    ▼
                          ┌────────────────────┐
                          │    2_home.htm       │
                          │  ┌──────┐ ┌──────┐ │
                          │  │Voice │ │Touch │ │
                          │  │ 🎙️   │ │ 👆   │ │
                          │  └──┬───┘ └──┬───┘ │
                          └─────┼────────┼─────┘
                     ┌──────────┘        └──────────┐
                     ▼                               ▼
           ┌──────────────────┐            ┌──────────────────┐
           │ 3_voice_chat     │            │ 4_language_select│
           │ 🎙️ Hold & Speak  │            │ 🇬🇧 🇵🇰 Pashto   │
           │ English / Urdu   │            └──┬────┬────┬─────┘
           │                  │               │    │    │
           │ ┌──────────────┐ │               │    │    ▼
           │ │Audio → Rasa  │ │               │    │  ┌────────┐
           │ │API → Audio   │ │               │    │  │Pashto  │
           │ │Response      │ │               │    │  │(WIP)   │
           │ └──────────────┘ │               │    │  └────────┘
           └──────────────────┘               │    │
                                    ┌─────────┘    └────────┐
                                    ▼                       ▼
                          ┌─────────────────┐     ┌─────────────────┐
                          │ 5_doc_english   │     │ 5_doc_urdu      │
                          │ 🗺️ Nav │ 📄 Docs │     │ 🗺️ Nav │ 📄 Docs │
                          └──┬──────────┬───┘     └──┬──────────┬───┘
                             │          │            │          │
                     ┌───────┘          │     ┌──────┘          │
                     ▼                  ▼     ▼                 ▼
           ┌──────────────┐   ┌────────────────┐    ┌────────────────┐
           │ 8_Navigation │   │ 6_english_ui   │    │ 6_urdu_ui      │
           │ 🗺️ Leaflet    │   │ Doc Type Grid  │    │ Doc Type Grid  │
           │ Campus Map   │   └───┬────────────┘    └───┬────────────┘
           │ 16 locations │       │                     │
           │ Walking paths│       ▼                     ▼
           └──────────────┘ ┌────────────────┐   ┌────────────────┐
                            │ 7_transcript   │   │ 7_urdu_trans.  │
                            │ BSc/MSc/PhD ×  │   │ BSc/MSc/PhD ×  │
                            │ Interim/Final  │   │ Interim/Final  │
                            └───────┬────────┘   └───────┬────────┘
                                    │                     │
                                    ▼                     ▼
                            ┌────────────────┐   ┌────────────────┐
                            │ 6 Detail Pages │   │ 6 Detail Pages │
                            │ Step-by-step   │   │ Step-by-step   │
                            │ instructions   │   │ instructions   │
                            └────────────────┘   └────────────────┘
```

### Navigation System (`navigation.js`)

| Feature | Implementation |
|---------|---------------|
| **History Stack** | Session-based stack (max 10 entries) using `sessionStorage` |
| **Back Button** | Pops from custom stack → browser history → fallback map |
| **Fallback Map** | Hardcoded parent-child mapping for every page |
| **Page Transitions** | Fade-out (300ms) → navigate → fade-in on load |
| **Inactivity Timeout** | Auto-return to `index.html` after 90 seconds of no touch/click/key |

---

## 🛠️ Technology Stack

```
┌──────────────────────┬──────────────────────────────┬───────────────────────────────┐
│ Layer                │ Technology                   │ Details                       │
├──────────────────────┼──────────────────────────────┼───────────────────────────────┤
│ Frontend             │ HTML5 + CSS3 + Vanilla JS    │ Static pages, kiosk-optimized │
│ Voice Recording      │ MediaRecorder API            │ Browser audio capture → WAV   │
│ Audio Playback       │ HTML5 Audio API              │ Base64 MP3 from Rasa          │
│ Maps                 │ Leaflet.js v1.9.4            │ Pixel-based CRS, CDN loaded   │
│ Weather              │ Open-Meteo API               │ Free, no API key required     │
│ AI Backend           │ Rasa (Railway Cloud)         │ NLU + STT + TTS pipeline      │
│ Frontend Hosting     │ Python http.server           │ Simple static file server     │
│ Kiosk Launcher       │ start_server.bat / .sh       │ One-click startup scripts     │
└──────────────────────┴──────────────────────────────┴───────────────────────────────┘
```

---

## 🎙️ Voice Chatbot Architecture

```
 User holds "Speak English" or "پکڑیں اور اردو بولیں" button
                          │
                          ▼
               ┌─────────────────────┐
               │  MediaRecorder API  │
               │  Browser captures   │
               │  audio as WAV blob  │
               └──────────┬──────────┘
                          │ Button released
                          ▼
               ┌─────────────────────┐
               │  HTTPS POST         │
               │  FormData:          │
               │   • audio: blob     │
               │   • language: en/ur │
               └──────────┬──────────┘
                          │
                          ▼
  ┌───────────────────────────────────────────────────────┐
  │  ☁️ Rasa Chatbot (Railway)                            │
  │  https://rasa-chatbot-production-c53e.up.railway.app  │
  │                                                       │
  │  POST /process_audio                                  │
  │  ┌─────────┐   ┌──────────┐   ┌──────────────────┐  │
  │  │  STT    │──▶│ Rasa NLU │──▶│  TTS             │  │
  │  │ Speech  │   │ Intent   │   │ Text-to-Speech   │  │
  │  │ to Text │   │ + Reply  │   │ → Base64 audio   │  │
  │  └─────────┘   └──────────┘   └──────────────────┘  │
  └───────────────────────┬───────────────────────────────┘
                          │
                          ▼
               ┌─────────────────────┐
               │  JSON Response:     │
               │  {                  │
               │    user_text: "..." │
               │    bot_text: "..."  │
               │    audio_base64: "" │
               │  }                  │
               └──────────┬──────────┘
                          │
               ┌──────────┴──────────┐
               │                     │
               ▼                     ▼
    ┌────────────────────┐  ┌────────────────┐
    │ Display text in    │  │ Play audio via │
    │ conversation panel │  │ HTML5 Audio()  │
    │ (textContent-safe) │  │ Base64 → MP3   │
    └────────────────────┘  └────────────────┘
```

### UI States

| State | Avatar | Status Text | Buttons |
|-------|--------|------------|---------|
| **Ready** | Listening icon | "Ready" | Enabled |
| **Listening** | Listening icon + pulse ring | "Listening..." / "سن رہا ہوں..." | Disabled |
| **Processing** | Listening icon | "Processing..." | Disabled |
| **Speaking** | Speaking icon + pulse ring | "Speaking..." | Disabled |

---

## 🗺️ Campus Navigation System

### Map Implementation
- **Engine**: Leaflet.js v1.9.4 with `L.CRS.Simple` (pixel-based coordinates)
- **Base Layer**: Custom campus satellite image (`uet_map_pic.png`, 693×567 px)
- **Start Point**: Fixed at Kiosk location (Main Entrance Area)

### Destinations (16 total)

| Category | Destinations |
|----------|-------------|
| **Administrative** | VC Office, Dean MCEA, Director ORIC, CMS, QEC, Examination/Secrecy, BOASAR, Scholarship Office, JEM Office |
| **Academic/Labs** | DCSE Main Office, Cisco Academy, SID Lab, CDC, Video Conference Hall |
| **Services** | Student Service Center, Photostate Shop |

### Route Drawing
- **14 predefined walking paths** with pixel-coordinate waypoints
- **Blue dashed polyline** (`#00aaff`, weight 5, dash pattern `12,6`)
- **Green circle marker** at Kiosk (start) with popup
- **Red circle marker** at destination (end) with building info
- Auto-zoom to fit route bounds with 70px padding

---

## 📊 Live Info Bar

Both the **Welcome** and **Home** pages display a professional kiosk info bar:

```
┌──────────────────────────────────────────────────────────────────┐
│  🕐 Time              │  📅 Date                │  🌤️ Weather   │
│  12:45:30 AM          │  Sunday, 18 May, 2026   │  27°C — Clear │
└──────────────────────────────────────────────────────────────────┘
```

| Feature | Details |
|---------|---------|
| **Clock** | Updates every 1 second, 12-hour format with AM/PM |
| **Date** | Full format: Weekday, Day Month, Year |
| **Weather** | Real-time Peshawar temperature from [Open-Meteo API](https://open-meteo.com/) |
| **Weather Refresh** | Every 10 minutes |
| **API** | `GET https://api.open-meteo.com/v1/forecast?latitude=34.0151&longitude=71.5249` |
| **Fallback** | Shows "Unavailable" if offline — kiosk continues working |
| **Style** | Glassmorphic dark bar with `backdrop-filter: blur(12px)` |

---

## 🔒 Security Features

| Feature | Implementation |
|---------|---------------|
| **XSS Prevention** | All API responses rendered via `textContent` (not `innerHTML`) |
| **HTTPS API Calls** | Rasa endpoint called over HTTPS to prevent mixed-content blocking |
| **Input Sanitization** | User text displayed as plain text, not parsed as HTML |
| **No Stored Credentials** | No API keys or secrets in frontend code |
| **Session Isolation** | Navigation history uses `sessionStorage` (cleared on tab close) |

---

## 🚀 Getting Started

### Prerequisites
- **Python 3.x** installed and available in PATH
- **Modern browser** with microphone access (Chrome/Edge recommended)
- **Internet connection** (for Rasa API and weather data)

### Quick Start (Windows)

```bash
# 1. Double-click the startup script
start_server.bat

# 2. Open in browser
# → http://127.0.0.1:8000
```

### Quick Start (Manual)

```bash
# Navigate to project root
cd MY_Web_App_up

# Start the frontend server
python -m http.server 8000 --directory Frontend

# Open in browser → http://localhost:8000
```

### Kiosk Mode (Fullscreen)

```bash
# Chrome kiosk mode (recommended for deployment)
chrome.exe --kiosk --disable-pinch --overscroll-history-navigation=0 http://localhost:8000
```

---

## 🌐 Deployment

### Static Hosting (Recommended)

The frontend is fully static — deploy the `Frontend/` folder to any static host:

| Platform | Command / Steps |
|----------|----------------|
| **Netlify** | Drag & drop `Frontend/` folder |
| **Vercel** | `vercel --prod Frontend/` |
| **GitHub Pages** | Push `Frontend/` to `gh-pages` branch |
| **Railway** | Connect repo, set root to `Frontend/` |
| **Local Kiosk** | Run `start_server.bat` on the kiosk machine |

> **Note**: The Rasa chatbot backend is separately deployed on Railway. No additional backend deployment is needed for the frontend.

---

## 📡 API Reference

### Rasa Chatbot — `POST /process_audio`

**Endpoint**: `https://rasa-chatbot-production-c53e.up.railway.app/process_audio`

**Request** (FormData):
```
audio: <WAV Blob>          // Recorded audio from microphone
language: "en" | "ur"      // Selected language
```

**Response** (JSON):
```json
{
  "user_text": "What are the office hours?",
  "bot_text": "The office hours are 8 AM to 4 PM, Monday to Friday.",
  "audio_base64": "SUQzBAAAAAAAI1RTU0UAAAA..."
}
```

### Weather — Open-Meteo API

**Endpoint**: `GET https://api.open-meteo.com/v1/forecast`

**Parameters**:
```
latitude=34.0151
longitude=71.5249
current=temperature_2m,weather_code
timezone=Asia/Karachi
```

**Response** (JSON):
```json
{
  "current": {
    "temperature_2m": 27.3,
    "weather_code": 0
  }
}
```

---

## 👥 Team

**Final Year Project** — Department of Computer Science & Engineering  
**University of Engineering & Technology, Peshawar**

---

## 📄 License

This project is developed as part of an academic Final Year Project (FYP) at UET Peshawar.

---

<p align="center">
  <b>🏛️ UET Smart Office Assistant</b><br>
  <i>Making university services accessible through technology</i>
</p>
