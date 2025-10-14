<template>
  <div class="livekit-room">
    <div v-if="!joined" class="join-section">
      <h2 class="text-2xl font-bold mb-6 text-center text-neutral-100">LiveKit Room</h2>
      <div class="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
        <button @click="createRoom(true)" class="join-button bg-blue-600 hover:bg-blue-700 text-neutral-100">
          Create Room (With AI Agent)
        </button>
      </div>
      <div v-if="error" class="error-message bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
        {{ error }}
      </div>
      <p class="text-sm text-neutral-400 text-center mt-4">
        Click a button above to create a room and start your session.
      </p>
    </div>

    <div v-else class="room-section">
      <div class="room-header">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="room-title">Connected to: {{ roomName }}</h3>
            <p class="text-sm text-neutral-200 mt-1">
              {{ withAgent ? 'AI Agent is active in this room' : 'No AI agent in this room' }}
            </p>
          </div>
          <button @click="leaveRoom" class="leave-button bg-red-600 hover:bg-red-700">
            Leave Room
          </button>
        </div>
      </div>

      <div class="video-grid border-none">
        <!-- Local video -->
        <div class="video-container local-video">
          <video ref="localVideoEl" autoplay playsinline muted class="video-element"></video>
          <div class="video-label">You</div>
          <div class="video-controls">
            <button @click="toggleAudio" :class="audioEnabled ? 'control-active' : 'control-muted'" class="control-btn">
              {{ audioEnabled ? '🎤' : '🚫' }}
            </button>
            <button @click="toggleVideo" :class="videoEnabled ? 'control-active' : 'control-muted'" class="control-btn">
              {{ videoEnabled ? '📹' : '🚫' }}
            </button>
            <button @click="toggleScreenShare" class="control-btn screen-share-btn">
              {{ isScreenShareEnabled ? '🖥️' : '💻' }}
            </button>
          </div>
        </div>

        <!-- Remote videos -->
        <div v-for="participant in remoteParticipants" :key="participant.identity" class="video-container remote-video">
          <video :ref="el => setRemoteVideo(participant.identity, el)" autoplay playsinline class="video-element"></video>
          <div class="video-label">{{ participant.identity }}</div>
        </div>

        <!-- Placeholder for more participants -->
        <div v-if="remoteParticipants.length === 0" class="video-container placeholder">
          <div class="placeholder-content">
            <div class="placeholder-icon">👥</div>
            <p class="text-center text-neutral-400 mt-4">
              {{ withAgent ? 'AI Agent is listening...' : 'Waiting for others to join...' }}
            </p>
          </div>
        </div>
      </div>

      <div class="room-controls">
        <div class="participants-count">
          👥 {{ participantCount }} participant{{ participantCount !== 1 ? 's' : '' }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onUnmounted } from 'vue';
import { Room, RoomEvent } from 'livekit-client';

const roomName = ref('ai-agent-room');
const participantName = ref('User-' + Math.floor(Math.random() * 1000));
const joined = ref(false);
const error = ref(null);
const room = ref(null);
const localVideoEl = ref(null);
const audioEnabled = ref(true);
const videoEnabled = ref(true);
const remoteParticipants = ref([]);
const participantCount = ref(1);
const withAgent = ref(false);

// Track refs for remote videos
const remoteVideoRefs = ref({});

// Computed properties for safer template access
const isScreenShareEnabled = computed(() => {
  return room.value?.localParticipant?.isScreenShareEnabled || false;
});

const createRoom = async (useAgent = false) => {
  try {
    error.value = null;
    withAgent.value = useAgent;

    const res = await fetch('http://localhost:3001/create-room', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        roomName: roomName.value,
        participantName: participantName.value,
        withAgent: useAgent
      }),
    });

    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`Server error ${res.status}: ${errorText || 'Unknown error'}`);
    }

    const data = await res.json();

    if (data.token && data.url) {
      await connectToRoom(data.token, data.url, data.roomName, data.withAgent);
    } else {
      throw new Error('Missing token or URL in response');
    }

  } catch (error) {
    console.error('❌ Error creating room:', error);

    // Provide more specific error messages
    if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
      error.value = 'Network error: Cannot connect to backend server. Make sure the backend server is running on http://localhost:3001';
    } else if (error.message.includes('Server error 500')) {
      error.value = 'Server error: The backend server encountered an internal error. Check the server logs for details.';
    } else {
      error.value = `Failed to create room: ${error.message}`;
    }
  }
};

const connectToRoom = async (token, url, roomName, withAgent) => {
  try {
    room.value = new Room({
      adaptiveStream: true,
      dynacast: true,
    });

    await room.value.connect(url, token);
    joined.value = true;

    // Set up local tracks
    await setupLocalTracks();

    // Set up event listeners
    setupRoomEvents();

    if (withAgent) {
    }

  } catch (error) {
    console.error('❌ Failed to connect to room:', error);

    // Provide specific error messages for common issues
    if (error.message.includes('Invalid token')) {
      error.value = 'Authentication error: Invalid or expired token. Please try again.';
    } else if (error.message.includes('Connection failed')) {
      error.value = 'Connection error: Could not connect to LiveKit server. Check your internet connection.';
    } else if (error.message.includes('Room not found')) {
      error.value = 'Room error: The room may have expired or been deleted. Please try creating a new room.';
    } else {
      error.value = `Connection failed: ${error.message}`;
    }
  }
};

const setupLocalTracks = async () => {
  try {
    // Wait for local participant to be available
    if (!room.value || !room.value.localParticipant) {
      // Wait a bit for local participant to be initialized
      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    if (!room.value.localParticipant) {
      throw new Error('Local participant not available');
    }

    const localParticipant = room.value.localParticipant;

    // Create tracks if needed
    if (localParticipant.tracks.size === 0) {
      const localTracks = await localParticipant.createTracks({
        audio: audioEnabled.value,
        video: videoEnabled.value,
      });

      for (const track of localTracks) {
        await localParticipant.publishTrack(track);
      }
    }

    setTimeout(() => {
      attachLocalVideo();
    }, 500);

  } catch (err) {
    console.error('Error setting up local tracks:', err);
    error.value = 'Failed to set up audio/video: ' + err.message;
  }
};

const attachLocalVideo = () => {
  try {
    if (!room.value || !room.value.localParticipant) {
      console.error('Cannot attach video: room or local participant not available');
      return;
    }

    const localParticipant = room.value.localParticipant;

    // Find the video track
    let videoTrack = null;
    for (const track of localParticipant.tracks.values()) {
      if (track.kind === 'video') {
        videoTrack = track;
        break;
      }
    }

    if (videoTrack && localVideoEl.value) {
      videoTrack.attach(localVideoEl.value);
    } else {
      console.warn('No video track found or video element not available');
    }

  } catch (err) {
    console.error('Error attaching local video:', err);
  }
};

const setupRoomEvents = () => {
  if (!room.value) return;

  room.value.on(RoomEvent.ParticipantConnected, (participant) => {
    updateParticipantCount();
  });

  room.value.on(RoomEvent.ParticipantDisconnected, (participant) => {
    updateParticipantCount();
  });

  room.value.on(RoomEvent.TrackSubscribed, (track, publication, participant) => {

    if (track.kind === 'video') {
      const videoEl = remoteVideoRefs.value[participant.identity];
      if (videoEl) {
        track.attach(videoEl);
      }
    }
  });

  room.value.on(RoomEvent.TrackUnsubscribed, (track, publication, participant) => {
  });

  room.value.on(RoomEvent.LocalTrackPublished, (publication, participant) => {
  });

  room.value.on(RoomEvent.LocalTrackUnpublished, (publication, participant) => {
  });
};

const updateParticipantCount = () => {
  if (!room.value) return;
  participantCount.value = room.value.participants.size + 1; // +1 for local participant
  remoteParticipants.value = Array.from(room.value.participants.values());
};

const setRemoteVideo = (participantId, videoEl) => {
  if (videoEl) {
    remoteVideoRefs.value[participantId] = videoEl;
  }
};

const toggleAudio = async () => {
  if (!room.value || !room.value.localParticipant) {
    console.error('Cannot toggle audio: room or local participant not available');
    return;
  }

  try {
    const localParticipant = room.value.localParticipant;
    const audioTrack = localParticipant.getTrack(0); // Audio track

    if (audioTrack) {
      if (audioEnabled.value) {
        await localParticipant.unpublishTrack(audioTrack);
      } else {
        await localParticipant.publishTrack(audioTrack);
      }
      audioEnabled.value = !audioEnabled.value;
    } else {
      console.warn('No audio track found');
    }
  } catch (err) {
    console.error('Error toggling audio:', err);
  }
};

const toggleVideo = async () => {
  if (!room.value || !room.value.localParticipant) {
    console.error('Cannot toggle video: room or local participant not available');
    return;
  }

  try {
    const localParticipant = room.value.localParticipant;
    const videoTrack = localParticipant.getTrack(1); // Video track

    if (videoTrack) {
      if (videoEnabled.value) {
        await localParticipant.unpublishTrack(videoTrack);
      } else {
        await localParticipant.publishTrack(videoTrack);
      }
      videoEnabled.value = !videoEnabled.value;

      // Re-attach video if it was enabled
      if (videoEnabled.value) {
        setTimeout(() => attachLocalVideo(), 500);
      }
    } else {
      console.warn('No video track found');
    }
  } catch (err) {
    console.error('Error toggling video:', err);
  }
};

const toggleScreenShare = async () => {
  if (!room.value || !room.value.localParticipant) {
    console.error('Cannot toggle screen share: room or local participant not available');
    return;
  }

  try {
    const localParticipant = room.value.localParticipant;

    if (localParticipant.isScreenShareEnabled) {
      await localParticipant.setScreenShareEnabled(false);
    } else {
      await localParticipant.setScreenShareEnabled(true);
    }
  } catch (err) {
    console.error('Error toggling screen share:', err);
  }
};

const leaveRoom = async () => {
  if (room.value) {
    await room.value.disconnect();
    room.value = null;
  }
  joined.value = false;
  remoteParticipants.value = [];
  participantCount.value = 0;
  withAgent.value = false;
};

onUnmounted(() => {
  if (room.value) {
    room.value.disconnect();
  }
});
</script>

<style scoped>
.livekit-room {
  @apply max-w-6xl mx-auto p-6;
}

.join-section {
  @apply text-center py-12;
}

.join-button {
  @apply px-8 py-4 text-white text-lg font-semibold rounded-lg transition-colors shadow-lg;
}

.error-message {
  @apply mt-4 p-3 rounded;
}

.room-section {
  @apply space-y-6;
}

.room-header {
  @apply pb-4;
}

.room-title {
  @apply text-xl font-semibold text-green-600;
}

.leave-button {
  @apply px-4 py-2 text-white rounded-lg transition-colors;
}

.video-grid {
  @apply grid grid-cols-1 md:grid-cols-2 gap-6;
}

.video-container {
  @apply relative bg-neutral-900 rounded-lg overflow-hidden;
  aspect-ratio: 16/9;
}

.video-element {
  @apply w-full h-full object-cover;
}

.video-label {
  @apply absolute top-2 left-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-sm;
}

.video-controls {
  @apply absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2;
}

.control-btn {
  @apply w-10 h-10 rounded-full border-2 border-white bg-black bg-opacity-50 text-white flex items-center justify-center hover:bg-opacity-70 transition-all;
}

.control-active {
  @apply bg-green-600 border-green-400;
}

.control-muted {
  @apply bg-red-600 border-red-400;
}

.screen-share-btn {
  @apply bg-blue-600 border-blue-400;
}

.placeholder {
  @apply flex items-center justify-center;
}

.placeholder-content {
  @apply text-center text-neutral-500;
}

.placeholder-icon {
  @apply text-6xl mb-4;
}

.room-controls {
  @apply flex justify-center pt-4;
}

.participants-count {
  @apply text-neutral-400 font-medium;
}

.remote-video {
  @apply ring-2 ring-blue-200;
}
</style>
