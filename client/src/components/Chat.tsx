import { useState, type FormEvent } from 'react';
import { useWebSocket } from '../hooks/useWebSocket';
import './Chat.css';

const WS_URL = import.meta.env.VITE_WS_URL || 'ws://localhost:3001';

export const Chat = () => {
  const [input, setInput] = useState('');
  const { messages, isConnected, error, sendMessage } = useWebSocket(WS_URL);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (input.trim() && isConnected) {
      sendMessage(input.trim());
      setInput('');
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h1>AI Chatbot</h1>
        <div className={`status ${isConnected ? 'connected' : 'disconnected'}`}>
          {isConnected ? '● Connected' : '○ Disconnected'}
        </div>
      </div>
      
      <div className="messages-area">
        {error && <div className="error-message">{error}</div>}
        {messages && <div className="message">{messages}</div>}
        {!messages && !error && (
          <div className="placeholder">Start a conversation...</div>
        )}
      </div>
      
      <form onSubmit={handleSubmit} className="input-form">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          disabled={!isConnected}
          className="message-input"
        />
        <button
          type="submit"
          disabled={!isConnected || !input.trim()}
          className="send-button"
        >
          Send
        </button>
      </form>
    </div>
  );
};
