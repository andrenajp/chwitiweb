import { writable, derived } from 'svelte/store';
import type { AzuraCastNowPlaying, AzuraCastSong } from '$lib/types/azuracast';

interface RadioState {
  isPlaying: boolean;
  volume: number;
  isLoading: boolean;
  nowPlaying: AzuraCastNowPlaying | null;
  error: string | null;
}

function createRadioStore() {
  const { subscribe, set, update } = writable<RadioState>({
    isPlaying: false,
    volume: 80,
    isLoading: false,
    nowPlaying: null,
    error: null,
  });

  let audio: HTMLAudioElement | null = null;
  let pollInterval: ReturnType<typeof setInterval> | null = null;
  const STREAM_URL = 'https://radio.chwitiweb.com/listen/chwitiweb/radio.mp3';

  async function fetchNowPlaying() {
    try {
      const response = await fetch('/api/nowplaying');
      if (!response.ok) throw new Error('Failed to fetch now playing');
      const data: AzuraCastNowPlaying = await response.json();
      update((state) => ({ ...state, nowPlaying: data, error: null }));
    } catch (err) {
      update((state) => ({
        ...state,
        error: err instanceof Error ? err.message : 'Unknown error',
      }));
    }
  }

  function startPolling() {
    fetchNowPlaying();
    pollInterval = setInterval(fetchNowPlaying, 30000);
  }

  function stopPolling() {
    if (pollInterval) {
      clearInterval(pollInterval);
      pollInterval = null;
    }
  }

  function play() {
    if (!audio) {
      audio = new Audio(STREAM_URL);
      audio.volume = 0.8;
      audio.addEventListener('playing', () => {
        update((state) => ({ ...state, isPlaying: true, isLoading: false }));
      });
      audio.addEventListener('waiting', () => {
        update((state) => ({ ...state, isLoading: true }));
      });
      audio.addEventListener('error', () => {
        update((state) => ({
          ...state,
          isPlaying: false,
          isLoading: false,
          error: 'Stream error',
        }));
      });
    }
    update((state) => ({ ...state, isLoading: true }));
    audio.play().catch(() => {
      update((state) => ({ ...state, isLoading: false, isPlaying: false }));
    });
    startPolling();
  }

  function pause() {
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
      update((state) => ({ ...state, isPlaying: false }));
    }
    stopPolling();
  }

  function toggle() {
    let currentState: RadioState | undefined;
    const unsub = subscribe((state) => (currentState = state));
    unsub();
    if (currentState?.isPlaying) {
      pause();
    } else {
      play();
    }
  }

  function setVolume(volume: number) {
    if (audio) {
      audio.volume = volume / 100;
    }
    update((state) => ({ ...state, volume }));
  }

  return {
    subscribe,
    play,
    pause,
    toggle,
    setVolume,
    fetchNowPlaying,
  };
}

export const radio = createRadioStore();

export const currentSong = derived(radio, ($radio) => {
  if (!$radio.nowPlaying?.now_playing?.song) return null;
  return $radio.nowPlaying.now_playing.song;
});

export const isLive = derived(radio, ($radio) => {
  return $radio.nowPlaying?.live?.is_live ?? false;
});

export const currentListeners = derived(radio, ($radio) => {
  return $radio.nowPlaying?.listeners?.current ?? 0;
});

export const songHistory = derived(radio, ($radio) => {
  return $radio.nowPlaying?.song_history ?? [];
});

export const streamUrl = 'https://radio.chwitiweb.com/listen/chwitiweb/radio.mp3';