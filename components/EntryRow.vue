<template>
  <article class="entry">
    <h3>
      <a v-if="headingHref" :href="headingHref" target="_blank" rel="noopener">
        {{ heading }}<ExternalArrow />
      </a>
      <template v-else>{{ heading }}</template>
    </h3>
    <div class="meta">
      <a v-if="orgHref" :href="orgHref" target="_blank" rel="noopener">
        {{ org }}<ExternalArrow />
      </a>
      <span v-else>{{ org }}</span>
      <span v-if="period" class="period mono">{{ period }}</span>
    </div>
    <p v-if="description">{{ description }}</p>
    <div v-if="tags?.length" class="stack">{{ tags.join(" · ") }}</div>
  </article>
</template>

<script setup>
defineProps({
  heading: { type: String, required: true },
  headingHref: { type: String, default: "" },
  period: { type: String, default: "" },
  org: { type: String, default: "" },
  orgHref: { type: String, default: "" },
  description: { type: String, default: "" },
  tags: { type: Array, default: () => [] },
});
</script>

<style scoped>
.entry {
  padding-block: 18px;
}
.entry + .entry {
  border-top: 1px solid var(--rule);
}
h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 570;
  text-wrap: balance;
}
.meta {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: baseline;
  gap: 12px;
  margin-top: 4px;
  font-size: 14px;
  color: var(--ink-soft);
}
a {
  color: var(--accent);
  width: fit-content;
}
a:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}
.period {
  font-size: 12px;
  white-space: nowrap;
}
p {
  margin: 10px 0 0;
  font-size: 14px;
  line-height: 1.6;
  color: var(--ink-soft);
  text-wrap: pretty;
}
.stack {
  margin-top: 10px;
  font-size: 13px;
  color: var(--ink-faint);
  text-wrap: pretty;
}
</style>
