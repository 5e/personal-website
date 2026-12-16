<template>
  <a
    class="track"
    :href="item.external_urls.spotify"
    target="_blank"
    rel="noopener"
    :aria-label="description"
    @mouseenter="dismissed = false"
    @focus="dismissed = false"
    @keydown.esc="dismissed = true"
  >
    <span class="record" :style="{ '--progress': progress + '%' }">
      <img
        v-if="art && !failed"
        :src="art" width="24" height="24" alt=""
        @error="failed = true"
      />
      <span v-else aria-hidden="true">♪</span>
    </span>
    <span class="equaliser" :class="{ paused: !playback.is_playing }" aria-hidden="true">
      <i></i><i></i><i></i>
    </span>
    <span class="metadata">
      <strong>{{ item.name }}</strong><template v-if="artist"> · {{ artist }}</template>
    </span>
    <ExternalArrow />
    <span v-if="!dismissed" class="tooltip" aria-hidden="true">
      {{ playback.is_playing ? "Currently listening to" : "Paused" }}
    </span>
  </a>
</template>

<script setup lang="ts">
import type { Playback } from "~/composables/useSpotify";

const props = defineProps<{ playback: Playback }>();
const item = computed(() => props.playback.item);
const artist = computed(() => item.value.artists?.map(a => a.name).join(", "));
const art = computed(() => {
  const images = item.value.album?.images;
  return images?.[1]?.url || images?.[0]?.url;
});
const failed = ref(false);
watch(art, () => { failed.value = false; });

const dismissed = ref(false);
const description = computed(() => {
  const track = artist.value ? `${item.value.name} by ${artist.value}` : item.value.name;
  return props.playback.is_playing
    ? `Listening to ${track} on Spotify`
    : `${track} · Paused on Spotify`;
});

// Interpolate between polls without mutating Spotify's last reported position.
const position = ref(0);
watch(() => props.playback, (playback, _, onCleanup) => {
  const start = Date.now();
  const initial = playback.progress_ms || 0;
  position.value = initial;
  if (!playback.is_playing) return;
  const timer = setInterval(() => {
    position.value = initial + (Date.now() - start);
  }, 1000);
  onCleanup(() => clearInterval(timer));
}, { immediate: true });

const progress = computed(() => {
  const duration = item.value.duration_ms;
  return duration > 0 ? Math.max(0, Math.min(100, position.value / duration * 100)) : 0;
});
</script>

<style scoped>
.track {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 16px;
  font-size: 14px;
  color: var(--ink-soft);
  width: fit-content;
  max-width: 100%;
}
.tooltip {
  position: absolute;
  bottom: 100%;
  left: 0;
  width: max-content;
  max-width: min(290px, 100vw - 2 * var(--gutter) - var(--label-width) - var(--indent) - 1px);
  padding: 7px 11px;
  border-radius: 8px;
  background: var(--ink);
  color: var(--bg);
  font-size: 13px;
  letter-spacing: -0.01em;
  overflow-wrap: anywhere;
  visibility: hidden;
}
.track:focus-visible .tooltip {
  visibility: visible;
}
@media (hover: hover) {
  .track:hover .tooltip {
    visibility: visible;
  }
}
.record {
  flex: none;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: conic-gradient(var(--current) var(--progress), var(--rule) 0);
}
.record > * {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  object-fit: cover;
  border-radius: 50%;
  box-shadow: 0 0 0 2px var(--bg);
  color: var(--accent);
  background: var(--surface);
}
.metadata {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
strong {
  color: var(--ink);
  font-weight: 540;
}
.track svg {
  flex: none;
  margin-left: 0;
}
.track:hover strong, .track:hover svg {
  color: var(--accent);
}
.equaliser {
  display: flex;
  align-items: center;
  gap: 2px;
  color: var(--current);
}
.equaliser i {
  width: 2px;
  height: 12px;
  border-radius: 2px;
  background: currentColor;
  transform: scaleY(.6);
}
.equaliser i:nth-child(2) {
  transform: none;
  animation-delay: -.45s;
}
.equaliser i:last-child {
  animation-delay: -.25s;
}
@media (prefers-reduced-motion: no-preference) {
  .equaliser:not(.paused) i {
    animation-name: beat;
    animation-duration: .65s;
    animation-direction: alternate;
    animation-iteration-count: infinite;
  }
}
@keyframes beat {
  from { transform: scaleY(.3); }
  to { transform: scaleY(1); }
}
.paused i {
  height: 10px;
  transform: none;
  background: var(--ink-soft);
}
.paused i:last-child {
  display: none;
}
</style>
