<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<style>
  @font-face {
    font-family: Inter;
    src: url("/fonts/inter.woff2") format("woff2");
    font-weight: 100 900;
    font-display: swap;
  }

  :root {
    --bg: #f8faf9;
    --surface: #edf3ef;
    --ink: #15251f;
    --ink-soft: color-mix(in srgb, var(--ink) 65%, var(--bg));
    --ink-faint: #5e7169;
    --accent: #216e50;
    --rule: #dce5df;
    --track: #cbd6d0;
    --marker: #b5c4bc;
    --current: #24895d;
    --halo: #dceee3;
    color-scheme: light;
  }

  * {
    box-sizing: border-box;
  }
  html,
  body {
    margin: 0;
    padding: 0;
  }
  body {
    background: var(--bg);
    color: var(--ink);
    font: 450 16px/1.5 Inter, Arial, sans-serif;
    letter-spacing: -0.025em;
    scroll-behavior: smooth;
  }
  @media (prefers-reduced-motion: reduce) {
    body {
      scroll-behavior: auto;
    }
  }

  button {
    background: none;
    border: none;
    color: inherit;
    font: inherit;
    letter-spacing: inherit;
    padding: 0;
    cursor: pointer;
    text-align: inherit;
  }

  body:has(dialog[open]) {
    overflow: hidden;
  }

  a {
    color: var(--ink);
    text-decoration: none;
  }
  a:focus-visible,
  button:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
    border-radius: 2px;
  }
  ::selection {
    background: var(--accent);
    color: var(--bg);
  }

  .mono {
    font-family: ui-monospace, "Cascadia Mono", "SF Mono", Consolas, monospace;
    font-variant-numeric: tabular-nums;
  }

  /* scroll-reveal, applied via the v-reveal directive */
  .reveal {
    opacity: 0;
    transform: translateY(10px);
    transition: opacity 0.5s ease, transform 0.5s ease;
  }
  .reveal.in {
    opacity: 1;
    transform: translateY(0);
  }
</style>
