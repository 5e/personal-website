<template>
  <div class="footer-row">
    <div class="link-row">
      <div class="profiles">
        <a href="https://github.com/5e" target="_blank" rel="noopener">
          GitHub<ExternalArrow />
        </a>
        <a
          href="https://www.linkedin.com/in/dominik-p-45036a269/"
          target="_blank"
          rel="noopener"
        >
          LinkedIn<ExternalArrow />
        </a>
      </div>
      <slot />
    </div>

    <span class="location">
      <svg
        width="15" height="15" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M20 10c0 5.2-8 12-8 12S4 15.2 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.8" />
      </svg>
      Wales, UK
    </span>
  </div>
</template>

<style scoped>
.footer-row, .link-row, .profiles, .location {
  display: flex;
  align-items: center;
}
.footer-row, .link-row, .profiles {
  flex-wrap: wrap;
  gap: 12px 20px;
}
.footer-row {
  justify-content: space-between;
  font-size: 14px;
}
.link-row {
  font-weight: 520;
}
a:hover {
  color: var(--accent);
}
.location {
  gap: 5px;
  color: var(--ink-soft);
  white-space: nowrap;
}
.location svg {
  color: var(--accent);
}
</style>
