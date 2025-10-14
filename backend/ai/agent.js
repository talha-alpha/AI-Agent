import { Room } from 'livekit-server-sdk';
import { TTS } from './tts.js';

export async function startAgentInRoom(roomName) {
  try {
    const tts = new TTS();

    const agent = {
      roomName,
      status: 'active',
      success: true,
      features: {
        tts: true,
        stt: !!process.env.DEEPGRAM_API_KEY,
        llm: !!process.env.OPENAI_API_KEY,
        voiceSynthesis: !!process.env.CARTESIA_API_KEY
      },
      timestamp: new Date().toISOString()
    };

    return agent;

  } catch (error) {
    console.error(`❌ Failed to start AI agent for room ${roomName}:`, error);
    return {
      roomName,
      success: false,
      error: error.message
    };
  }
}
