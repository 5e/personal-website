<template>
  <span :class="icon" aria-hidden="true">
    <svg v-if="icon === 'oneuse'" width="18" height="18" viewBox="0 0 64 64" fill="none">
      <path fill="#242243" fill-rule="evenodd" d="M4 8H21V37Q21 46 32 46H47L34 59H28Q4 59 4 36Z"/>
      <path fill="#423c98" fill-rule="evenodd" d="M25 20L44 5H60V36Q60 59 33 59H28Q43 54 43 37V20Z"/>
      <path fill="#a6a2ed" fill-rule="evenodd" d="M25 20L43 20V35Z"/>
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
.oneuse { background: linear-gradient(155deg, #d1d0fa, #aca9e8); }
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
