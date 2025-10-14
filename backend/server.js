import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { AccessToken } from 'livekit-server-sdk';
import { startAgentInRoom } from './ai/agent.js';

// Load environment variables
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const LIVEKIT_API_KEY = process.env.LIVEKIT_API_KEY;
const LIVEKIT_API_SECRET = process.env.LIVEKIT_API_SECRET;
const LIVEKIT_URL = process.env.LIVEKIT_URL;

// Health check endpoint
app.get('/', (req, res) => {
  res.json({
    status: 'OK',
    service: 'LiveKit AI Agent Backend',
    timestamp: new Date().toISOString()
  });
});

// Route: Create Room Token
app.post('/create-room', async (req, res) => {
  try {
    const { roomName, participantName, withAgent } = req.body;

    if (!roomName || !participantName) {
      return res.status(400).json({ error: 'Missing roomName or participantName' });
    }

    // Generate Access Token
    const at = new AccessToken(LIVEKIT_API_KEY, LIVEKIT_API_SECRET, {
      identity: participantName,
    });

    at.addGrant({
      roomJoin: true,
      room: roomName,
      canPublish: true,
      canSubscribe: true,
    });

    const token = await at.toJwt();

    // Start AI agent if requested
    let agentStarted = false;
    if (withAgent) {
      try {
        const agent = await startAgentInRoom(roomName);
        agentStarted = agent && agent.success;
      } catch (agentError) {
      }
    }

    res.json({
      token,
      url: LIVEKIT_URL,
      roomName,
      withAgent: agentStarted
    });

  } catch (err) {
    console.error('Error creating room token:', err);
    res.status(500).json({ error: 'Failed to create room token' });
  }
});

// Get room status
app.get('/room/:roomName', async (req, res) => {
  try {
    // This would require RoomServiceClient for more detailed info
    res.json({
      roomName: req.params.roomName,
      status: 'active'
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to get room status' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
});

export default app;
