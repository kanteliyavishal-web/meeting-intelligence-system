# Meeting Intelligence & Project Automation System

## Project Overview
A production-grade AI system designed to automate the transition from client meeting transcripts to structured project documentation and sprint plans.

## Architecture
The system follows a modern full-stack architecture with a clear separation of concerns:

### 1. Frontend (UI Layer)
- **Framework**: React 19 with Vite.
- **Styling**: Tailwind CSS v4 + shadcn/ui.
- **State Management**: React State with persistence via Backend API.
- **Service Layer**: Decoupled `apiService` and `llmService` for clean logic separation.

### 2. Backend (API Layer)
- **Runtime**: Node.js with Express.
- **Persistence**: In-memory project store (simulated database) with RESTful endpoints.
- **Integrations**: Simulated Jira Sync API with failure/retry logic.

### 3. LLM Processing Layer
- **Model**: Gemini 3.1 Pro.
- **Strategy**: Chain-of-Thought prompting with structured JSON output.
- **Reliability**: Exponential backoff retry mechanism for transient AI failures.

## Data Flow
1. **Input**: User pastes transcript in the UI.
2. **Analysis**: UI calls `llmService` which communicates with Gemini API.
3. **Persistence**: Parsed data is sent to the Express Backend via `apiService`.
4. **Refinement**: User edits data; updates are synced to the backend.
5. **Approval**: Stage approval triggers state transition in the backend.

## Setup Instructions
1. **Environment**: Ensure `GEMINI_API_KEY` is set in your environment.
2. **Install**: `npm install`
3. **Run**: `npm run dev`
4. **Access**: Open `http://localhost:3000`

## Error Handling
- **LLM Failures**: Automatic 3-attempt retry with exponential backoff.
- **API Failures**: Graceful UI degradation with error notifications.
- **Validation**: Zod-based schema validation for incoming data (planned).

## Limitations
- **Storage**: Currently uses in-memory storage (restarts clear data).
- **Auth**: Simulation mode; real-world OAuth integration required for production Jira sync.
- **Context Window**: Extremely long transcripts may require chunking strategies.
