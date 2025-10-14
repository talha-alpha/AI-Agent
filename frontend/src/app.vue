<template>
  <div id="app" class="min-h-screen bg-neutral-950">
    <header class="bg-neutral-950 shadow-sm border-b border-neutral-800">
      <div class="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-4">
          <div class="flex items-center cursor-pointer">
            <h1 class="text-2xl font-bold text-neutral-100">LiveKit AI Agent</h1>
          </div>
        </div>
      </div>
    </header>

    <main class="max-w-8xl h-[calc(100vh-118px)] mx-auto py-6 sm:px-6 lg:px-8">
      <div class="px-4 py-6 sm:px-0">
        <div class="rounded-lg shadow">
          <div class="px-4 py-5 sm:p-6">
            <LivekitRoom />
          </div>
        </div>
      </div>
    </main>

    <footer class="bg-neutral-900 border-t border-neutral-800 mt-auto">
      <div class="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <p class="text-center text-sm text-neutral-400">
          © 2025 LiveKit AI Agent. Built with Vue.js, LiveKit, and Tailwind CSS.
        </p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import LivekitRoom from './components/LivekitRoom.vue';
</script>
