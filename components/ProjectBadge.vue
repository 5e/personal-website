<template>
  <span :class="icon" aria-hidden="true">
    <svg v-if="icon === 'oneuse'" width="24" height="24" viewBox="0 0 32 32" fill="none">
      <path d="M8 9L14 16L8 23" stroke="#39ff88" stroke-width="2.5" stroke-linecap="square" stroke-linejoin="miter" />
      <rect x="17" y="20" width="8" height="2.5" fill="#e7e4d8" />
    </svg>
    <svg
      v-else
      width="15" height="15" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" stroke-width="1.75" stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path :d="paths[icon]" />
    </svg>
  </span>
</template>

<script setup>
defineProps({ icon: { type: String, required: true } });
const paths = {
  mergency: "M12 2L2 7L12 12L22 7L12 2Z M2 17L12 22L22 17 M2 12L12 17L22 12",
  meter: "M4 18a10 10 0 1 1 16 0M12 15l5-7M6 14H4m16 0h-2M12 6V4",
  car: "M2 16v-4l3-2 3-5h8l3 5 3 2v4h-3m-4 0H9m-4 0H2m3 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0m10 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0M5 10h14",
  check: "m4 12 5 5L20 6",
};
</script>

<style scoped>
span {
  flex: none;
  display: inline-grid;
  place-items: center;
  width: 24px;
  aspect-ratio: 1;
  border-radius: 27%;
  color: white;
  box-shadow: inset 0 0 0 1px #0001, inset 0 2px 3px #fff5, 0 2px 3px #15192212;
}
.oneuse { background: linear-gradient(155deg, #383d33, #0a0b09); }
.mergency {
  background: linear-gradient(155deg, #40547e, #16213c);
  color: #fcfaf8;
}
.mergency svg {
  width: 13.5px;
  height: 13.5px;
  stroke-width: 2;
  stroke-linecap: butt;
}
.meter { background: linear-gradient(155deg, #717783, #191a1f); }
.car { background: linear-gradient(155deg, #74c8fe, #2458f2); }
.check { background: linear-gradient(155deg, #49e1b1, #048762); }
</style>
