# Small Chatbot App

Full-stack chatbot app using Angular (TypeScript) for the client and Node.js + Express (TypeScript) for the API.

## Project Structure

- `server`: Express API that calls the OpenAI Responses API
- `temp-client`: Angular app UI
- `client`: earlier source-only client files

## Prerequisites

- Node.js 20+
- npm
- OpenAI API key with billing enabled

## Setup

### 1) Server

```bash
cd server
npm install
copy .env.example .env
```

Set your key in `server/.env`:

```env
OPENAI_API_KEY=your_api_key_here
PORT=3000
```

Run server:

```bash
npm run dev
```

Server runs at `http://localhost:3000`.

### 2) Client

```bash
cd temp-client
npm install
npm start
```

Client runs at `http://localhost:4200`.

## API Endpoint

- `POST /api/chat`
- Body:

```json
{ "message": "Hello" }
```

- Response:

```json
{ "reply": "..." }
```
