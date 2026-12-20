# GuardianPath CivicAI — Final Year Engineering Project

An AI-powered **Safety and Accessibility-Aware Navigation and Emergency Response System** implemented from the Sathyabama Institute of Science and Technology research paper:

> *GuardianPath CivicAI: An AI-Powered Safety and Accessibility-Aware Navigation and Emergency Response System*  
> Authors: **D. Sheema, Saivamsi.SS, Sai Kiran.P, Aiswarya.S, C.A. Daphine Desona Clemency**

---

## Features Implemented

1. **Safe Navigator (Interactive Map & Profile-Based Route Ranking)**
   - Personalized weights for all **5 user profiles**: `General`, `Women Safety`, `Wheelchair`, `Blind User`, and `Elderly`.
   - Time-of-day exposure modeling (`Day`, `Evening`, `Night`).
   - Compares **Shortest Baseline**, **Coastal ECR Link**, and **Barrier-Free Accessible** corridors across Chennai's OMR–Adyar network.
   - **RAG + LLM Explanation Panel** explaining *why* the recommended route outperforms the shortest path.

2. **Computer Vision Hazard Detection & Civic Reporting**
   - Interactive detector for the paper's hazard classes: **Pothole**, **Stairs**, **Blocked Path**, and **Damaged Footpath** (supports uploading custom road images).
   - Crowd-sourced report form that immediately feeds into live route scoring and the municipal heatmap.

3. **SOS Emergency & Low-Connectivity Fallback**
   - One-tap SOS activation with countdown/cancel and simulated **2.8 s** preparation workflow (matching paper benchmark: **97.4%** reliability).
   - Toggleable **Low-Connectivity SMS / Offline Packet Fallback** mode.
   - Nearby emergency help points (Police, Hospitals, 24/7 Women Help Desk).

4. **Civic Admin Dashboard**
   - Live **Safety & Accessibility Risk Heatmap** overlay.
   - Prioritized repair queue sorted by **Severity × Cluster Count × Confidence**, with status management (`Pending`, `In Progress`, `Resolved`).

5. **Paper Research Results & Evaluation Dashboard**
   - Interactive charts reproducing **Table 1 / Fig. 2** (Route Recommendation Performance), **Table 2 / Fig. 3** (Hazard Detection Precision/Recall/F1), and **Fig. 4** (Safety vs. Accessibility Data Confidence Decay over 30 days).

6. **Optional Python FastAPI Backend (`backend/main.py`)**
   - REST endpoints for profile weights, confidence decay calculation, civic report validation, and SOS dispatch payload generation.

---

## Quick Start

### 1. Run the Web Application (Frontend)
```bash
cd ~/Downloads/GuardianPath_CivicAI_Final_Project
npm install
npm run dev
```
Then open `http://localhost:5173`.

To create a production build:
```bash
npm run build
```

### 2. Run the Python FastAPI Backend (Optional)
```bash
cd ~/Downloads/GuardianPath_CivicAI_Final_Project/backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```
API docs will be available at `http://localhost:8000/docs`.

---

## Project Structure
```text
GuardianPath_CivicAI_Final_Project/
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── README.md
├── backend/
│   ├── main.py
│   └── requirements.txt
└── src/
    ├── main.jsx
    ├── index.css
    ├── App.jsx
    ├── data/
    │   └── mockData.js
    ├── utils/
    │   └── scoringEngine.js
    └── components/
        ├── InteractiveMap.jsx
        ├── HazardDetection.jsx
        ├── SosEmergency.jsx
        ├── AdminDashboard.jsx
        └── PaperMetrics.jsx
```
