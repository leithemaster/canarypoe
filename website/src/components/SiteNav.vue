<script setup lang="ts">
import { ref } from 'vue'
import LogoMark from './LogoMark.vue'
import { getLabel, getUrl } from '../links'

const open = ref(false)
const close = () => (open.value = false)
</script>

<template>
  <header class="nav">
    <a class="skip" href="#main">Skip to content</a>
    <div class="wrap nav__bar">
      <a class="brand" href="#top" @click="close"><LogoMark />CanaryPoE</a>
      <nav class="nav__links" :class="{ 'is-open': open }" aria-label="Main">
        <a href="#check" @click="close">Overlay</a>
        <div class="nav__item">
          <a href="#regex" @click="close"
            >Regex
            <svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" /></svg
          ></a>
          <div class="nav__menu">
            <p class="label">Build a regex for</p>
            <a href="#regex" @click="close">Waystones<span>Pack size, rarity, danger mods</span></a>
            <a href="#regex" @click="close">Tablets<span>Breach, Delirium, Ritual</span></a>
            <a href="#regex" @click="close">Vendors<span>Movement speed, resistances</span></a>
          </div>
        </div>
        <a href="#faq" @click="close">FAQ</a>
      </nav>
      <div class="nav__actions">
        <a class="btn btn--primary" :href="getUrl">{{ getLabel }}</a>
      </div>
      <button
        class="nav__toggle"
        type="button"
        :aria-expanded="open"
        aria-label="Menu"
        @click="open = !open"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
          <path v-if="!open" d="M2 5h14M2 13h14" />
          <path v-else d="M4 4l10 10M14 4L4 14" />
        </svg>
      </button>
    </div>
  </header>
  <nav class="actionbar" aria-label="Quick actions">
    <a class="btn btn--primary" :href="getUrl">{{ getLabel }}</a>
  </nav>
</template>

<style scoped>
.nav {
  position: fixed;
  inset: 0 0 auto;
  z-index: 20;
  height: var(--nav-h);
  background: var(--bg);
  border-bottom: 1px solid var(--line);
}

.skip {
  position: absolute;
  left: var(--s-4);
  top: -60px;
  padding: var(--s-2) var(--s-4);
  background: var(--sun);
  color: var(--on-sun);
  border-radius: 8px;
  z-index: 2;
}

.skip:focus {
  top: var(--s-3);
}

.nav__bar {
  height: 100%;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: var(--s-8);
}

.brand {
  display: flex;
  align-items: center;
  gap: var(--s-2);
  font: 500 22px/1 var(--sans);
  letter-spacing: -0.02em;
  text-decoration: none;
  justify-self: start;
}

.nav__links {
  display: flex;
  gap: var(--s-1);
  height: 100%;
  align-items: center;
}

.nav__links a,
.nav__item > a {
  display: flex;
  align-items: center;
  gap: var(--s-1);
  height: 36px;
  padding: 0 var(--s-3);
  border-radius: 8px;
  font: 500 15px var(--sans);
  text-decoration: none;
  transition: background-color 160ms var(--ease);
}

.nav__links > a:hover,
.nav__item > a:hover {
  background: var(--surface);
}

.chev {
  width: 12px;
  height: 12px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.nav__item {
  position: relative;
  height: 100%;
  display: flex;
  align-items: center;
}

.nav__menu {
  position: absolute;
  top: calc(100% - 4px);
  left: 50%;
  width: 300px;
  translate: -50% 4px;
  padding: var(--s-4);
  display: grid;
  gap: var(--s-1);
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 12px;
  box-shadow: var(--shadow);
  opacity: 0;
  visibility: hidden;
  transition:
    opacity 160ms var(--ease),
    translate 160ms var(--ease),
    visibility 160ms;
}

.nav__item:hover .nav__menu,
.nav__item:focus-within .nav__menu {
  opacity: 1;
  visibility: visible;
  translate: -50% 0;
}

.nav__menu .label {
  padding: 0 var(--s-3) var(--s-1);
}

.nav__menu a {
  height: auto;
  padding: var(--s-2) var(--s-3);
  display: grid;
  gap: 2px;
}

.nav__menu a:hover {
  background: var(--surface-2);
}

.nav__menu a span {
  font: 400 13px var(--sans);
  color: var(--muted);
}

.nav__actions {
  justify-self: end;
}

.nav__actions .btn {
  font-size: 15px;
}

.nav__toggle {
  display: none;
  justify-self: end;
  width: 44px;
  height: 44px;
  border: 1px solid var(--line-2);
  border-radius: 8px;
  background: none;
  color: var(--ink);
  cursor: pointer;
}

.nav__toggle svg {
  margin: auto;
  display: block;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: round;
}

.actionbar {
  display: none;
}

@media (max-width: 1023px) {
  .nav__bar {
    grid-template-columns: 1fr auto;
    gap: var(--s-4);
  }

  .nav__links {
    position: fixed;
    inset: var(--nav-h) 0 auto;
    height: auto;
    flex-direction: column;
    align-items: stretch;
    padding: var(--s-4) var(--edge) var(--s-5);
    background: var(--bg);
    border-bottom: 1px solid var(--line);
    display: none;
  }

  .nav__links.is-open {
    display: flex;
  }

  .nav__links a,
  .nav__item > a {
    height: 48px;
    font-size: 17px;
  }

  .nav__item {
    display: block;
  }

  .nav__item .chev,
  .nav__menu {
    display: none;
  }

  .nav__actions {
    display: none;
  }

  .nav__toggle {
    display: block;
  }

  .actionbar {
    display: block;
    position: fixed;
    inset: auto 0 0;
    z-index: 19;
    padding: var(--s-3) var(--edge) calc(var(--s-3) + env(safe-area-inset-bottom));
    background: color-mix(in oklab, var(--bg) 92%, transparent);
    border-top: 1px solid var(--line);
  }

  .actionbar .btn {
    width: 100%;
  }
}
</style>
