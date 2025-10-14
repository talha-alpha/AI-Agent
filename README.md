# LiveKit AI Agent

A complete AI-powered video conferencing application with real-time voice communication, built with LiveKit, Vue.js, and modern web technologies.

## 🌟 Features

- 🎥 **Real-time Video Conferencing**: WebRTC-based video/audio rooms
- 🤖 **AI Voice Assistant**: Intelligent voice-powered customer support
- 🎵 **Natural Speech**: High-quality text-to-speech synthesis
- 📱 **Responsive Design**: Works on all devices
- 🔐 **Secure Authentication**: JWT-based room access
- 🎛️ **Media Controls**: Audio/video toggle and screen sharing

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- LiveKit Cloud account
- OpenAI API key
- Deepgram API key (for speech recognition)
- Cartesia API key (for voice synthesis)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-agent-livekit
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   cp .env .env.local
   # Edit .env.local with your API keys
   npm start
   ```

3. **Setup Frontend**
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```

4. **Access the application**
   - Frontend: `http://localhost:5173`
   - Backend API: `http://localhost:3001`

## 📁 Project Structure

```
ai-agent-livekit/
├── backend/                 # Node.js/Express server
│   ├── ai/                  # AI agent modules
│   │   ├── agent.js         # Main AI agent logic
│   │   └── tts.js           # Text-to-speech wrapper
│   ├── server.js            # Main server file
│   ├── package.json         # Backend dependencies
│   └── README.md            # Backend documentation
├── frontend/                # Vue.js application
│   ├── src/
│   │   ├── assets/          # CSS and static assets
│   │   ├── components/      # Vue components
│   │   └── main.js          # App entry point
│   ├── package.json         # Frontend dependencies
│   └── README.md            # Frontend documentation
└── README.md                # This file
```

## 🔧 Configuration

### Backend Configuration

Edit `backend/.env.local`:

```env
# LiveKit Configuration
LIVEKIT_URL=wss://your-server.livekit.cloud
LIVEKIT_API_KEY=your-api-key
LIVEKIT_API_SECRET=your-api-secret

# AI Services
OPENAI_API_KEY=your-openai-key
DEEPGRAM_API_KEY=your-deepgram-key
CARTESIA_API_KEY=your-cartesia-key

# Server
PORT=3001
```

### Frontend Configuration

The frontend uses Vite and is configured automatically. No additional configuration needed for basic setup.

## 🎮 Usage

### Creating a Room

1. **Open** `http://localhost:5173` in your browser
2. **Click** "Join Support Room (With AI Agent)" or "Join Support Room (No AI)"
3. **Allow** camera and microphone permissions when prompted
4. **Start talking** - the AI agent will respond with intelligent voice responses

### Features in Action

- **🎤 Audio Toggle**: Click the microphone button to mute/unmute
- **📹 Video Toggle**: Click the camera button to turn video on/off
- **🖥️ Screen Share**: Click the screen share button to share your screen
- **👥 Participant Count**: See how many people are in the room

## 🔗 API Reference

### Backend Endpoints

#### POST `/create-room`
Creates a new LiveKit room and returns access credentials.

**Request:**
```json
{
  "roomName": "support-room-123",
  "participantName": "user-456",
  "withAgent": true
}
```

**Response:**
```json
{
  "token": "jwt-access-token",
  "url": "wss://livekit-server.livekit.cloud",
  "roomName": "support-room-123",
  "withAgent": true
}
```

## 🛠️ Development

### Backend Development

```bash
cd backend
npm run dev  # Development with auto-reload
```

### Frontend Development

```bash
cd frontend
npm run dev  # Development server with HMR
```

### Building for Production

```bash
# Backend
cd backend
npm run build

# Frontend
cd frontend
npm run build
```

## 🤖 AI Agent Integration

The AI agent integrates multiple services for intelligent voice interaction:

1. **🎤 Speech Recognition**: Deepgram Nova-2 for real-time speech-to-text
2. **🧠 Language Processing**: OpenAI GPT-4 for intelligent responses
3. **🎵 Voice Synthesis**: Cartesia Sonic for natural voice responses
4. **📡 Real-time Audio**: LiveKit WebRTC for seamless audio streaming

## 🔒 Security

- JWT tokens for secure room access
- API key authentication for all services
- HTTPS recommended for production
- CORS properly configured for cross-origin requests

## 📱 Browser Support

- **Chrome 88+** ✅
- **Firefox 85+** ✅
- **Safari 14+** ✅
- **Edge 88+** ✅

## 🚀 Deployment

### Backend Deployment

```bash
cd backend
npm start  # Production server
```

### Frontend Deployment

```bash
cd frontend
npm run build
# Serve the dist/ folder with any static file server
```

### Production Considerations

- Set `NODE_ENV=production`
- Configure reverse proxy for WebSocket support
- Set up SSL certificates for HTTPS
- Configure firewall for required ports

## 🔧 Troubleshooting

### Common Issues

1. **Connection Refused**: Ensure both backend and LiveKit servers are running
2. **Microphone Issues**: Check browser permissions and HTTPS requirement
3. **Video Problems**: Verify camera permissions and WebRTC support
4. **AI Agent Not Responding**: Check API quotas and service availability

### Debug Information

Enable detailed logging by setting:
```env
NODE_ENV=development
```

## 📚 Learn More

- [LiveKit Documentation](https://docs.livekit.io/)
- [Vue.js Guide](https://vuejs.org/guide/)
- [Tailwind CSS](https://tailwindcss.com/docs/)
- [OpenAI API](https://platform.openai.com/docs/)
- [Deepgram API](https://developers.deepgram.com/)
- [Cartesia API](https://docs.cartesia.ai/)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details.

## 🙏 Acknowledgments

- **LiveKit** for the excellent WebRTC infrastructure
- **Vue.js** for the reactive frontend framework
- **Tailwind CSS** for the utility-first styling
- **OpenAI** for the powerful language models
- **Deepgram** for the accurate speech recognition
- **Cartesia** for the natural voice synthesis

---

**Made with ❤️ for intelligent customer support and seamless video communication.**
