# AI Chatbot Application

A simple chatbot application that integrates with the OpenAI API to stream responses in real-time using WebSocket communication.

## Tech Stack

- **Backend**: Node.js with TypeScript, NestJS framework, WebSocket (ws library)
- **Frontend**: React.js with TypeScript, Vite
- **Protocol**: HTTP & WebSocket
- **AI Integration**: OpenAI API (GPT-3.5-turbo)

## Project Structure

```
ai-chatbot/
├── server/          # NestJS backend with WebSocket server
├── client/          # React frontend application
└── README.md        # This file
```

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

## Setup Instructions

### 1. Backend Setup

1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the `server` directory:
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   PORT=3000
   WS_PORT=3001
   FRONTEND_URL=http://localhost:5173
   ```

4. Start the development server:
   ```bash
   npm run start:dev
   ```

   The server will start on:
   - HTTP: `http://localhost:3000`
   - WebSocket: `ws://localhost:3001`

### 2. Frontend Setup

1. Navigate to the client directory:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. (Optional) Create a `.env` file in the `client` directory if you need to customize the WebSocket URL:
   ```env
   VITE_WS_URL=ws://localhost:3001
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

   The frontend will be available at `http://localhost:5173`

## Usage

1. Make sure both the backend and frontend servers are running
2. Open your browser and navigate to `http://localhost:5173`
3. Type a message in the input field and press Send or Enter
4. The AI response will stream in real-time in the message display area

## Features

- ✅ Real-time streaming of AI responses via WebSocket
- ✅ Simple and clean user interface
- ✅ Connection status indicator
- ✅ Error handling and display
- ✅ TypeScript for type safety
- ✅ SOLID principles and clean code architecture

## Architecture

### Backend

- **OpenAIService**: Handles OpenAI API integration and streaming (Single Responsibility Principle)
- **WebSocketGateway**: Manages WebSocket connections and message routing
- Uses dependency injection for loose coupling

### Frontend

- **useWebSocket Hook**: Custom React hook for WebSocket communication
- **Chat Component**: Main UI component with input and message display
- Clean separation of concerns

## Environment Variables

### Server (.env)

- `OPENAI_API_KEY` (required): Your OpenAI API key
- `PORT` (optional): HTTP server port (default: 3000)
- `WS_PORT` (optional): WebSocket server port (default: 3001)
- `FRONTEND_URL` (optional): Frontend URL for CORS (default: http://localhost:5173)

### Client (.env)

- `VITE_WS_URL` (optional): WebSocket server URL (default: ws://localhost:3001)

## Development

### Backend Commands

- `npm run start:dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run start:prod` - Start production server
- `npm run lint` - Run ESLint

### Frontend Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Notes

- Chat history is not persisted (as per requirements)
- The application uses GPT-3.5-turbo model by default
- WebSocket connection is automatically established when the frontend loads
- The application follows SOLID principles and uses minimal external libraries

## Troubleshooting

1. **Connection Issues**: Ensure both servers are running and the WebSocket URL is correct
2. **OpenAI API Errors**: Verify your API key is valid and has sufficient credits
3. **CORS Errors**: Check that `FRONTEND_URL` in server `.env` matches your frontend URL
