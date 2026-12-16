<template>
  <a class="proj" ref="rowEl" :href="href" target="_blank" rel="noopener">
    <span class="name">{{ name }}</span>
    <ExternalArrow />
    <span class="description">
      {{ description }}
      <template v-if="count !== null">
        {{ countPrefix }} <span class="count mono">{{ formattedCount }}+</span>
        {{ countSuffix }}
      </template>
    </span>
  </a>
</template>

<script setup>
const props = defineProps({
  name: { type: String, required: true },
  icon: String,
  href: { type: String, required: true },
  description: { type: String, required: true },
  count: { type: Number, default: null },
  countPrefix: { type: String, default: "" },
  countSuffix: { type: String, default: "" },
});

const displayCount = ref(0);
const rowEl = ref(null);
const hasEntered = ref(false);
let rafId = null;
let observer = null;

function animateTo(target) {
  const start = displayCount.value;
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (reduceMotion || start === target) {
    displayCount.value = target;
    return;
  }
  const duration = 2200;
  const startTime = performance.now();
  cancelAnimationFrame(rafId);

  function tick(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    displayCount.value = Math.round(start + (target - start) * eased);
    if (progress < 1) rafId = requestAnimationFrame(tick);
  }
  rafId = requestAnimationFrame(tick);
}

watch(
  [() => props.count, hasEntered],
  ([count, entered]) => {
    if (count !== null && entered) animateTo(count);
  },
  { immediate: true },
);

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          hasEntered.value = true;
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 },
  );
  if (rowEl.value) observer.observe(rowEl.value);
});

onUnmounted(() => {
  cancelAnimationFrame(rafId);
  observer?.disconnect();
});

const formattedCount = computed(() =>
  displayCount.value.toLocaleString("en-GB"),
);
</script>

<style scoped>
.proj {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 4px 12px;
  padding-block: 16px;
}
.proj + .proj {
  border-top: 1px solid var(--rule);
}
.name {
  font-weight: 570;
}
.proj svg {
  margin: 0;
  color: var(--ink-soft);
}
.proj:hover .name, .proj:hover svg {
  color: var(--accent);
}
.description {
  grid-column: 1 / -1;
  font-size: 14px;
  line-height: 1.6;
  color: var(--ink-soft);
  text-wrap: pretty;
}
.count {
  font-size: 0.94em;
  font-weight: 600;
  white-space: nowrap;
}
</style>
