# Project: JEE Knowledge World (StudyApp)

## Master Directive

**Goal**: Create a high-fidelity, interactive "Learning Operating System" for JEE aspirants.
**Immediate Objective**: "Expo Go" ready demo. The app must be visually stunning ("Swiss" design), functionally navigable, and demonstrate the core "Knowledge World" loop.
**Constraint**: No external API keys (LLMs). Use **Mock Agents** for intelligence simulation.

---

## 1. Core Architecture (Zero-Ops)

### Frontend (The Face)

- **Framework**: React Native (Expo SDK 50+).
- **Navigation**: Expo Router (File-based).
- **State Management**: Zustand (Transient updates for high-performance).
- **Design System**: "Swiss" (Minimalist, Typography-first, High Contrast).
- **Visualization**: React Three Fiber (R3F) for the "Knowledge World" voxel map.

### Backend (The Brain)

- **Framework**: Python FastAPI (Async).
- **Role**: Orchestrator of "Mock Agents" and Persistence.
- **Database**:
  - **Relational**: SQLite (Local dev) / Postgres (Prod) for User/Syllabus.
  - **Vector**: Qdrant (Mocked/Local) for RAG.
- **Communication**: REST + SSE (Server-Sent Events) for streaming distinct "thoughts" from agents.

---

## 2. Agent Mandates

### @[frontend-developer]

- **Theme Engine**: Enforce `frontend/theme/swiss.ts` globally. No hardcoded colors.
- **Components**: Build reusable, "dumb" UI components (Buttons, Inputs, Cards) in `frontend/components`.
- **Screens**:
  - `(tabs)/index`: The "Knowledge World" (3D Voxel View).
  - `(tabs)/camera`: Custom Camera interface for capturing questions.
  - `(tabs)/learn`: The "Active Learning" feed.
  - `(tabs)/profile`: Mastery visualizer.
- **Mock Data**: Create `frontend/services/mock.ts` to simulate API responses for immediate UI testing.

### @[backend-developer]

- **API Shell**: Ensure `server.py` serves the basic routes:
  - `POST /auth/login` (Mock token)
  - `POST /agent/analyze` (Mock "Thinking" stream)
  - `GET /user/mastery` (Mock FSRS data)
- **Agent Simulation**: Create a `AgentOrchestrator` class that simulates the "Ingress -> Reasoning -> Response" loop with programmed delays and canned responses to demonstrate the UI's streaming capabilities.

---

## 3. Implementation Roadmap (Next Session)

1. **Frontend Polish**:
    - Fix any broken imports in `(tabs)`.
    - Implement the "Swiss" typography and layout in the Layout wrapper.
    - Create a placeholder "Voxel Map" using R3F (or a 2D fallback if R3F is too heavy for immediate step).
2. **Backend Mock**:
    - Update `server.py` to handle the frontend requests without crashing.
    - Implement the SSE endpoint for "Agent Thoughts".
3. **Integration**:
    - Connect Frontend Auth to Backend Mock.
    - Verify the "Capture -> Analyze -> Feedback" loop in the app.

---

## 4. "Knowledge World" Specs

The core differentiator is the **Voxel Map**.

- **Visual**: Isometric grid.
- **Logic**: Each block represents a concept.
- **State**:
  - `Locked`: Grey/Invisible.
  - `Unlocked`: Solid Color.
  - `Mastered`: Glowing/Gold.
  - `Decaying`: Cracking/Clouded (Low FSRS stability).

---

**Execution Mode**: Aggressive. Prioritize visual feedback and smooth transitions. "Fake it 'til you make it" for the AI parts.
