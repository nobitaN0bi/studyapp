# JEE Knowledge World 🎓

> An AI-powered Learning Operating System for JEE aspirants, designed with Swiss International typography-first aesthetics.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![Expo SDK](https://img.shields.io/badge/Expo%20SDK-54-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-green)

## 🌟 Features

### Knowledge World (Voxel Map)

- **Interactive 3D/2D Grid** - Visualize your learning progress across JEE subjects
- **Mastery States** - Locked → Unlocked → Mastered → Decaying (FSRS-based)
- **Subject Breakdown** - Mathematics, Physics, Chemistry

### AI Agent Orchestration

- **SSE Streaming** - Real-time "thinking" visualization
- **Multi-Stage Reasoning** - Ingest → Vision → Retrieval → Reasoning
- **Hint-First Approach** - Mastery over shortcuts

### Core Learning Loop

1. **Capture** - Snap questions via camera
2. **Analyze** - AI agent processes with visual feedback
3. **Learn** - Receive hints, not solutions
4. **Master** - Track progress on Knowledge Map

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- Python 3.10+
- Expo Go app on your phone

### Backend Setup

```bash
cd backend

# Create virtual environment
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start server
python -m uvicorn server:app --host 0.0.0.0 --port 8000 --reload
```

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start Expo with tunnel (for mobile testing)
npx expo start --tunnel
```

### Test the App

1. Open Expo Go on your phone
2. Scan the QR code from terminal
3. Explore the Knowledge World!

---

## 📁 Project Structure

```text
studyapp/
├── .agent/
│   ├── agents/           # Agent configurations (devops, backend, frontend, etc.)
│   └── project.md        # Master project directive
├── backend/
│   ├── server.py         # FastAPI server with AgentOrchestrator
│   ├── requirements.txt
│   └── .env
├── frontend/
│   ├── app/
│   │   ├── (tabs)/       # Tab screens
│   │   │   ├── index.tsx     # Knowledge World (Voxel Map)
│   │   │   ├── search.tsx    # RAG Search
│   │   │   ├── camera.tsx    # Question Capture
│   │   │   ├── learn.tsx     # Knowledge Map
│   │   │   └── profile.tsx   # Mastery Stats
│   │   └── question/     # Question detail routes
│   ├── components/
│   │   ├── VoxelWorld.tsx   # Interactive knowledge grid
│   │   ├── AgentView.tsx    # SSE streaming agent thoughts
│   │   └── ui/              # Reusable components (Button, Card, Input)
│   ├── services/
│   │   ├── api.ts        # API client
│   │   └── mock.ts       # Mock data service
│   ├── store/
│   │   └── useStore.ts   # Zustand state
│   └── theme/
│       └── swiss.ts      # Swiss design tokens
└── README.md
```

---

## 🎨 Design System (Swiss)

The app follows **Swiss International Style**:

- **Typography First** - Heavy, bold headlines
- **High Contrast** - Black/White with Swiss Red (#FF3000) accent
- **No Rounded Corners** - Sharp, minimal geometry
- **Functional Layout** - Grid-based, information-dense

### Color Palette

| Token | Color | Usage |
| :--- | :--- | :--- |
| `accent` | `#FF3000` | CTAs, highlights |
| `foreground` | `#000000` | Text, borders |
| `muted` | `#F2F2F2` | Backgrounds |

### Subject Colors

- **Mathematics**: Swiss Red (#FF3000)
- **Physics**: Black (#000000)
- **Chemistry**: Grey (#666666)

---

## 🔌 API Endpoints

### Core Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| GET | `/health` | Health check |
| POST | `/api/v1/auth/login` | Mock authentication |
| GET | `/api/v1/user/mastery` | Get voxel map data |
| POST | `/api/v1/agent/solve` | SSE agent stream |
| GET | `/api/v1/search?q=...` | RAG search |
| GET | `/api/v1/concepts/{subject}/map` | Knowledge map |
| GET | `/api/v1/flashcards/{user_id}` | Due flashcards |

### Example: Agent Solve (SSE)

```bash
curl -X POST http://localhost:8000/api/v1/agent/solve \
  -H "Content-Type: application/json" \
  -d '{"text": "integration of x*ln(x)"}'
```

---

## 🛠 Development

### Environment Variables

#### Backend (.env)

```env
MONGO_URL=mongodb://localhost:27017
DB_NAME=jee_learning_db
EMERGENT_LLM_KEY=sk-emergent-YOUR_KEY_HERE
```

#### Frontend (.env)

```env
EXPO_PUBLIC_API_URL=http://YOUR_LOCAL_IP:8000
```

### Running Tests

```bash
# Backend health check
curl http://localhost:8000/health

# Frontend type check
cd frontend && npx tsc --noEmit
```

---

## 📱 Screens

| Screen | File | Purpose |
| :--- | :--- | :--- |
| **Feed** | `index.tsx` | Knowledge World voxel visualization |
| **Search** | `search.tsx` | RAG-powered concept/video search |
| **Camera** | `camera.tsx` | Question capture interface |
| **Map** | `learn.tsx` | Knowledge map with chapters |
| **Profile** | `profile.tsx` | Mastery stats, flashcard review |

---

## 🧠 Agent Architecture

The `AgentOrchestrator` class simulates AI reasoning:

```text
Input → [Ingest] → [Vision] → [Retrieval] → [Reasoning] → Response
                          ↓
                    SSE Stream to UI
```

Each stage streams "thoughts" to the frontend, creating transparency in the AI's decision-making process.

---

## 🎯 Roadmap

- [x] Swiss design system
- [x] Voxel World visualization
- [x] Agent SSE streaming
- [x] Mock backend with comprehensive API
- [x] Reusable UI components
- [ ] Real camera integration
- [ ] PostgreSQL database
- [ ] Production deployment
- [ ] EAS builds for iOS/Android

---

## 📚 Agent Configurations

The project uses specialized agent configurations in `.agent/agents/`:

- `backend-developer.md` - Python/FastAPI patterns
- `frontend-developer.md` - React Native/Expo patterns
- `devops-engineer.md` - CI/CD and infrastructure
- `deployment-engineer.md` - Production deployment

---

## 📄 License

MIT License - Built with ❤️ for JEE aspirants

---

**Philosophy**: *Mastery Over Shortcuts* - Every doubt is an opportunity to build lasting understanding.
