# LiveKit AI Agent - Backend

A Node.js backend server for LiveKit AI Agent application with real-time video/audio communication and AI-powered voice responses.

## Features

- 🚀 **LiveKit Integration**: WebRTC-based video/audio rooms
- 🤖 **AI Agent Support**: Integration with OpenAI, Deepgram, and Cartesia
- 🔐 **JWT Authentication**: Secure room access tokens
- 📡 **Real-time Communication**: WebSocket-based audio streaming
- 🎵 **Text-to-Speech**: Voice synthesis for AI responses

## Prerequisites

- Node.js 18+
- LiveKit Cloud account (or self-hosted LiveKit server)
- OpenAI API key (for AI agent functionality)
- Deepgram API key (for speech recognition)
- Cartesia API key (for voice synthesis)

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-agent-livekit/backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env .env.local
   ```

   Edit `.env.local` with your API keys:
   ```env
   LIVEKIT_URL=wss://your-livekit-server.livekit.cloud
   LIVEKIT_API_KEY=your-livekit-api-key
   LIVEKIT_API_SECRET=your-livekit-api-secret
   OPENAI_API_KEY=your-openai-api-key
   DEEPGRAM_API_KEY=your-deepgram-api-key
   CARTESIA_API_KEY=your-cartesia-api-key
   ```

## Usage

### Development
```bash
npm run dev
```

### Production
```bash
npm start
```

The server will run on `http://localhost:3001`

## API Endpoints

### POST `/create-room`
Creates a new LiveKit room and returns an access token.

**Request Body:**
```json
{
  "roomName": "my-room",
  "participantName": "user-123",
  "withAgent": true
}
```

**Response:**
```json
{
  "token": "jwt-token",
  "url": "wss://livekit-server.livekit.cloud",
  "roomName": "my-room",
  "withAgent": true
}
```

### GET `/`
Health check endpoint.

## Project Structure

```
backend/
├── ai/
│   ├── agent.js      # Main AI agent logic
│   └── tts.js        # Text-to-speech functionality
├── server.js         # Main Express server
├── package.json      # Dependencies and scripts
└── .env             # Environment variables template
```

## AI Agent Integration

The AI agent integrates multiple services:

1. **Speech Recognition**: Deepgram Nova-2 for real-time speech-to-text
2. **Language Model**: OpenAI GPT-4 for intelligent responses
3. **Voice Synthesis**: Cartesia Sonic for natural voice responses
4. **Real-time Audio**: LiveKit WebRTC for seamless audio streaming

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `LIVEKIT_URL` | LiveKit server WebSocket URL | ✅ |
| `LIVEKIT_API_KEY` | LiveKit API key | ✅ |
| `LIVEKIT_API_SECRET` | LiveKit API secret | ✅ |
| `OPENAI_API_KEY` | OpenAI API key | ✅ |
| `DEEPGRAM_API_KEY` | Deepgram API key | ❌ |
| `CARTESIA_API_KEY` | Cartesia API key | ❌ |
| `PORT` | Server port (default: 3001) | ❌ |

## Development

The AI agent uses a modular architecture:

- `agent.js`: Main agent coordination
- `tts.js`: Voice synthesis wrapper
- `server.js`: HTTP API and WebSocket handling

## Deployment

For production deployment:

1. Set all environment variables
2. Use `npm start` for production
3. Configure reverse proxy (nginx recommended)
4. Set up SSL certificates for HTTPS
5. Configure firewall for WebSocket connections

## Troubleshooting

### Common Issues

1. **Connection Refused**: Ensure LiveKit server is running and accessible
2. **Invalid Token**: Check API keys and LiveKit server configuration
3. **Audio Issues**: Verify microphone permissions and WebRTC support
4. **AI Agent Not Responding**: Check OpenAI API quota and keys

### Logs

Enable debug logging by setting:
```env
NODE_ENV=development
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details.
