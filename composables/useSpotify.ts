export interface Playback {
  is_playing: boolean;
  progress_ms: number;
  item: {
    name: string;
    duration_ms: number;
    external_urls: { spotify: string };
    artists?: { name: string }[];
    album?: { images: { url: string }[] };
  };
}

export function useSpotify() {
  const playback = shallowRef<Playback | null>(null);
  const controller = new AbortController();
  let timer: ReturnType<typeof setTimeout>;

  async function poll() {
    try {
      const data = await $fetch<Playback | null>(
        "https://cloudflare-spotify.5egt.workers.dev/song",
        { signal: controller.signal, retry: 0, timeout: 8000 },
      );
      playback.value = data?.item?.external_urls?.spotify ? data : null;
    } catch {
      playback.value = null;
    }
    if (!controller.signal.aborted) timer = setTimeout(poll, 5000);
  }

  onMounted(poll);
  onUnmounted(() => {
    controller.abort();
    clearTimeout(timer);
  });
  return playback;
}
