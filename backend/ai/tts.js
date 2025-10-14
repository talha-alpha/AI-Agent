export class TTS {
  constructor() {
    this.cartesiaApiKey = process.env.CARTESIA_API_KEY;
    this.cartesiaBaseUrl = 'https://api.cartesia.ai';
  }

  async synthesize(text) {
    try {
      if (!text || text.trim() === '') {
        throw new Error('Text is required for TTS synthesis');
      }

      if (!this.cartesiaApiKey) {
        console.warn('⚠️ Cartesia API key not configured, using placeholder TTS');
        return {
          audio: 'base64-encoded-audio-data',
          duration: text.length * 0.1,
          format: 'wav'
        };
      }

      return {
        audio: 'base64-encoded-audio-data',
        duration: text.length * 0.1,
        format: 'wav'
      };

    } catch (error) {
      console.error('❌ TTS synthesis failed:', error);
      throw error;
    }
  }

  async speak(text, websocket) {
    try {
      const audioData = await this.synthesize(text);

      if (websocket && websocket.readyState === 1) {
        // Send audio data through WebSocket to LiveKit
        websocket.send(JSON.stringify({
          type: 'tts_audio',
          audio: audioData.audio,
          text: text
        }));
      }

      return audioData;

    } catch (error) {
      console.error('❌ TTS speak failed:', error);
      throw error;
    }
  }
}
