export interface AzuraCastNowPlaying {
  station: AzuraCastStation;
  listeners: AzuraCastListeners;
  live: AzuraCastLive;
  now_playing: AzuraCastNowPlayingTrack | null;
  playing_next: AzuraCastPlayingNext | null;
  song_history: AzuraCastSongHistory[];
  is_online: boolean;
}

export interface AzuraCastStation {
  id: number;
  name: string;
  shortcode: string;
  description: string;
  listen_url: string;
  url: string;
  public_player_url: string;
  is_public: boolean;
  mounts: AzuraCastMount[];
  hls_enabled: boolean;
  hls_url: string | null;
}

export interface AzuraCastMount {
  id: number;
  name: string;
  url: string;
  bitrate: number;
  format: string;
  listeners: { total: number; unique: number; current: number };
  path: string;
  is_default: boolean;
}

export interface AzuraCastListeners {
  total: number;
  unique: number;
  current: number;
}

export interface AzuraCastLive {
  is_live: boolean;
  streamer_name: string;
  broadcast_start: string | null;
  art: string | null;
}

export interface AzuraCastSong {
  id: string;
  art: string;
  text: string;
  artist: string;
  title: string;
  album: string;
  genre: string;
}

export interface AzuraCastNowPlayingTrack {
  sh_id: number;
  played_at: number;
  duration: number;
  playlist: string;
  streamer: string;
  is_request: boolean;
  song: AzuraCastSong;
  elapsed: number;
  remaining: number;
}

export interface AzuraCastPlayingNext {
  cued_at: number;
  played_at: number;
  duration: number;
  playlist: string;
  is_request: boolean;
  song: AzuraCastSong;
}

export interface AzuraCastSongHistory {
  sh_id: number;
  played_at: number;
  duration: number;
  playlist: string;
  streamer: string;
  is_request: boolean;
  song: AzuraCastSong;
}