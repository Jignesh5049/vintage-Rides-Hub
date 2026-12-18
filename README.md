# Vintage Riders Hub

<div align="center">

[![React](https://img.shields.io/badge/React-v18%2B-blue?logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-v5%2B-646CFF?logo=vite)](https://vitejs.dev/)
[![Flask](https://img.shields.io/badge/Flask-v2.3%2B-black?logo=flask)](https://flask.palletsprojects.com/)
[![scikit-learn](https://img.shields.io/badge/scikit--learn-v1.3%2B-orange?logo=scikitlearn)](https://scikit-learn.org/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**A modern car marketplace platform for buying, selling, renting, and AI-powered price estimation**

[Tech Stack](#-tech-stack) • [Setup](#-quick-start) • [Contributing](#-contributing)

</div>

---

## Overview

Vintage Riders Hub is a full-stack web application designed to help users discover cars, list vehicles, rent premium cars, and estimate market value using a machine learning model.

The project combines a responsive React frontend with a Flask API backend and a trained scikit-learn model for prediction workflows.

**Key Highlights:**
- Multi-flow platform: Buy, Sell, Rent, and Predict
- ML-backed pricing API with structured input validation
- Modern responsive interface with animations
- Environment-variable driven runtime configuration
- Public-repo ready secret management approach

---

## Tech Stack

### Frontend
- React 18
- Vite
- React Router
- Framer Motion
- CSS modules/stylesheets

### Backend
- Flask 2.3+
- flask-cors
- python-dotenv
- pandas
- scikit-learn
- joblib

---

## Project Structure

```text
Vinatge Rides Hub/
|-- src/
|   |-- components/            # Reusable UI components
|   |-- context/               # App-level state management
|   |-- data/                  # Mock/static data
|   `-- pages/                 # Route pages (Home, Buy, Sell, Rent, Predictor)
|
|-- backend/
|   |-- app.py                 # Flask API entrypoint
|   |-- model.py               # Model training pipeline
|   |-- predict.py             # Inference and preprocessing logic
|   |-- data/                  # train-data.csv, test-data.csv, used_cars.csv
|   `-- models/                # Trained model artifacts
|
|-- .env.example               # Environment variable template
|-- SETUP.md                   # Detailed setup guide
|-- ML_INTEGRATION.md          # ML integration and workflow notes
|-- TROUBLESHOOTING.md         # Common issues and resolutions
`-- README.md
```

---

## Quick Start

### Prerequisites
- Node.js 18+
- npm
- Python 3.9+
- pip

### Installation

1. **Clone the repository**
	```bash
	git clone <your-repo-url>
	cd "Vinatge Rides Hub"
	```

2. **Install frontend dependencies**
	```bash
	npm install
	```

3. **Install backend dependencies**
	```bash
	cd backend
	pip install -r requirements.txt
	```

4. **Configure environment**
	```bash
	cp .env.example .env
	```

	Example values:
	```env
	VITE_BACKEND_URL=http://localhost:5000
	VITE_DEV_PORT=3000
	VITE_DEV_OPEN=true
	FLASK_PORT=5000
	FLASK_DEBUG=false
	CORS_ORIGINS=http://localhost:3000,http://127.0.0.1:3000
	```

5. **Train model (if artifacts are missing)**
	```bash
	cd backend
	python model.py
	```

6. **Start backend API**
	```bash
	cd backend
	python app.py
	```

7. **Start frontend** (new terminal)
	```bash
	npm run dev
	```

---

## Security Checklist

✅ Environment-variable based configuration  
✅ `.env` files excluded from version control  
✅ CORS allowlist support via `CORS_ORIGINS`  
✅ No hardcoded API keys in tracked project files  
✅ Production-safe debug default (`FLASK_DEBUG=false`)  

---

## Development

**Frontend (Vite dev server):**
```bash
npm run dev
```

**Backend (Flask API):**
```bash
cd backend
python app.py
```

**Build frontend for production:**
```bash
npm run build
```

---

## Documentation

- `SETUP.md` for end-to-end local setup
- `ML_INTEGRATION.md` for model workflow details
- `TROUBLESHOOTING.md` for common runtime issues

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/YourFeature`)
3. Commit your changes (`git commit -m 'Add YourFeature'`)
4. Push your branch (`git push origin feature/YourFeature`)
5. Open a pull request

Please keep PRs focused and include a clear testing summary.

---

## Roadmap

- [ ] User accounts with persistent auth
- [ ] Real database integration for listings
- [ ] Payment integration for booking/rentals
- [ ] Admin moderation panel
- [ ] Saved searches and alerts
- [ ] CI-based secret scanning and release checks

---

<div align="center">

Built for learning and production-style full-stack workflows

[Back to top](#-vintage-riders-hub)

</div>
