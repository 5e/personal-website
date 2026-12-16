<template>
  <dl class="skills">
    <div v-for="item in items" :key="item.text">
      <dt>{{ item.text }}</dt>
      <dd class="mono">{{ years(item.yearStarted) }}y</dd>
    </div>
  </dl>
</template>

<script setup>
const items = [
  { text: "JavaScript", yearStarted: "2018-01-01" },
  { text: "SQL", yearStarted: "2018-09-09" },
  { text: "Vue.js", yearStarted: "2019-09-09" },
  { text: "Vuetify", yearStarted: "2019-09-09" },
  { text: "C#", yearStarted: "2019-09-09" },
  { text: "REST APIs", yearStarted: "2019-09-09" },
  { text: "Python", yearStarted: "2022-01-01" },
  { text: "MongoDB", yearStarted: "2024-06-24" },
  { text: "AWS", yearStarted: "2024-06-24" },
];

function years(input) {
  const start = new Date(input);
  const now = new Date();
  return now.getFullYear() - start.getFullYear();
}
</script>

<style scoped>
.skills {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(120px, 100%), 1fr));
  gap: 16px 28px;
  margin: 0;
  padding-block: 18px;
  font-size: 14px;
}
.skills div {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 6px;
}
dd {
  margin: 0;
  color: var(--ink-soft);
  font-size: 12px;
}
</style>
