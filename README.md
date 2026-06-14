# 🤖 AI & Robotics Summer Workshop — RoboAI Kids

A full-stack production-ready workshop landing page with React.js frontend and Express.js + MongoDB backend.

---

## 📁 Project Structure

```
Assignment/
├── frontend/                  # React + Vite + Tailwind CSS
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx         # Sticky nav with mobile menu
│   │   │   ├── Hero.jsx           # Full-screen animated hero
│   │   │   ├── WorkshopDetails.jsx# 5 info cards grid
│   │   │   ├── LearningOutcomes.jsx# 6 skill cards
│   │   │   ├── FAQ.jsx            # Accordion Q&A
│   │   │   ├── RegistrationForm.jsx# Validated form + API
│   │   │   └── Footer.jsx         # Contact + social links
│   │   ├── pages/
│   │   │   └── Home.jsx           # Page assembler
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css              # Design system + animations
│   ├── index.html                 # SEO meta tags
│   └── vite.config.js             # Vite + Tailwind + proxy
│
├── backend/                   # Express.js + MongoDB
│   ├── controllers/
│   │   └── enquiryController.js   # Business logic
│   ├── models/
│   │   └── Enquiry.js             # Mongoose schema
│   ├── routes/
│   │   └── enquiryRoutes.js       # API routes
│   ├── server.js                  # Entry point
│   ├── .env                       # Local config (not committed)
│   └── .env.example               # Template
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- MongoDB (local or [MongoDB Atlas](https://cloud.mongodb.com))

---

### 1. Clone & Setup

```bash
git clone https://github.com/your-username/roboai-kids-workshop.git
cd roboai-kids-workshop
```

---

### 2. Backend Setup

```bash
cd backend

# Copy environment file
copy .env.example .env
# Edit .env and set your MONGO_URI

# Install dependencies
npm install

# Start development server
npm run dev
# → Running on http://localhost:5000
```

---

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
# → Running on http://localhost:5173
```

---

## 🔌 API Reference

### `POST /api/enquiry`

Submit a new workshop registration.

**Request Body:**
```json
{
  "name": "Arjun Sharma",
  "email": "parent@example.com",
  "phone": "9876543210"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Enquiry submitted successfully",
  "data": {
    "id": "666abc123def456",
    "name": "Arjun Sharma",
    "email": "parent@example.com",
    "createdAt": "2026-07-01T10:30:00.000Z"
  }
}
```

**Validation Error (400):**
```json
{
  "success": false,
  "message": "All fields are required"
}
```

**Duplicate Email (409):**
```json
{
  "success": false,
  "message": "This email has already been registered."
}
```

---

### `GET /api/enquiry`
Returns all registrations (admin endpoint).

### `GET /health`
Returns server health status.

---

## 🌐 Deployment

### Frontend → Vercel

1. Push `frontend/` to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import repo
3. Set **Root Directory** to `frontend`
4. Set **Framework Preset** to `Vite`
5. Add environment variable:
   ```
   VITE_API_URL = https://your-render-backend.onrender.com
   ```
6. Click **Deploy**

> **Update** `vite.config.js` proxy target to use `VITE_API_URL` for production, or set the full API URL in fetch calls.

---

### Backend → Render

1. Push `backend/` to GitHub
2. Go to [render.com](https://render.com) → New → Web Service
3. Connect your GitHub repo
4. Set **Root Directory** to `backend`
5. Set **Build Command**: `npm install`
6. Set **Start Command**: `npm start`
7. Add environment variables:
   ```
   PORT         = 5000
   NODE_ENV     = production
   MONGO_URI    = mongodb+srv://user:pass@cluster.mongodb.net/roboaikids
   CLIENT_URL   = https://your-vercel-app.vercel.app
   ```
8. Click **Deploy**

---

### MongoDB Atlas Setup

1. Create account at [cloud.mongodb.com](https://cloud.mongodb.com)
2. Create a free **M0 cluster**
3. Create a database user with password
4. Whitelist IP: `0.0.0.0/0` (allow all, for Render)
5. Copy the connection string into `MONGO_URI`

---

## 🛠️ Tech Stack

| Layer     | Technology                  |
|-----------|-----------------------------|
| Frontend  | React 18, Vite, Tailwind CSS|
| Backend   | Express.js 4, Node.js 18+   |
| Database  | MongoDB + Mongoose           |
| Hosting   | Vercel (FE) + Render (BE)   |
| Design    | Glass morphism, CSS animations|
| Fonts     | Nunito + Inter (Google)     |

---

## ✨ Features

- ✅ Responsive design (Mobile, Tablet, Desktop)
- ✅ Sticky navbar with mobile hamburger menu
- ✅ Animated hero section with floating particles
- ✅ 5 workshop detail cards with color coding
- ✅ 6 learning outcome cards
- ✅ FAQ accordion with smooth animations
- ✅ Registration form with client-side validation
- ✅ Loading spinner during API submission
- ✅ Success state with confirmation message
- ✅ Duplicate email detection
- ✅ MongoDB persistence
- ✅ SEO meta tags + Open Graph
- ✅ CORS configured
- ✅ Graceful server shutdown

---

## 📝 Submission Note

> **Development Approach:** Built as a full-stack monorepo separating concerns cleanly between a Vite-powered React frontend and an Express REST API backend. The frontend consumes the backend via Vite's dev proxy (zero CORS issues in development). Mongoose models enforce data integrity at the database layer while the controller adds a second validation pass for meaningful error messages.
>
> **Design Decisions:** Chose a deep-purple/teal gradient palette inspired by Kidrove's modern, child-friendly aesthetic — paired with Nunito for a rounded, playful feel. Glass morphism cards, floating particle animations, and shimmer text effects were added to create a premium, interactive impression without relying on heavy animation libraries.
>
> **Future Improvements:** Add JWT-protected admin dashboard to view/export registrations, integrate Razorpay for live fee collection, implement email confirmation via Nodemailer, add rate limiting (express-rate-limit) to the enquiry endpoint, and introduce React Query for optimistic UI updates.

---

## 📄 License

MIT © 2026 RoboAI Kids
