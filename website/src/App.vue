<script setup lang="ts">
// Placeholder landing page: a fake magazine cover. Layout and copy are temporary.

interface CoverLine {
  kicker: string
  title: string
  body: string
}

const coverLines: CoverLine[] = [
  {
    kicker: 'Regex builder',
    title: 'Find it in seconds',
    body: 'Waystones, tablets and vendor searches, built on this site.',
  },
  {
    kicker: 'Live market',
    title: 'Currency at a glance',
    body: 'poe.ninja prices without burning your trade calls.',
  },
  {
    kicker: 'Open source',
    title: 'Free. Forever.',
    body: 'MIT licensed. Read every line on GitHub.',
  },
]

const artUrl = `${import.meta.env.BASE_URL}cover-art.webp`
const repoUrl = 'https://github.com/leithemaster/canarypoe'
const coffeeUrl = 'https://buymeacoffee.com/liamnewgen'

// Decorative barcode: fixed bar widths so it renders the same every time.
const bars = [3, 1, 2, 1, 1, 3, 2, 1, 3, 1, 1, 2, 1, 3, 2, 2, 1, 1, 3, 1, 2, 1, 1, 3, 1, 2, 2, 1]
</script>

<template>
  <main class="stage">
    <article class="cover" aria-label="CanaryPoE, coming soon">
      <img class="art" :src="artUrl" alt="" width="1024" height="1536" />
      <div class="grain" aria-hidden="true"></div>

      <header class="strip">
        <span>Path of Exile 2 companion</span>
        <span>Issue 00</span>
        <span>Free</span>
      </header>

      <h1 class="masthead">
        <span class="word">Canary</span>
        <span class="tag">PoE</span>
      </h1>
      <p class="tagline">Price checking services</p>

      <section class="lead">
        <p class="lead-kicker">Exclusive</p>
        <p class="lead-title">One key.<br />Real price.</p>
        <p class="lead-body">Hover an item, press <kbd>Ctrl</kbd>+<kbd>D</kbd>, and see what it's worth.</p>
      </section>

      <div class="fade" aria-hidden="true"></div>
      <ul class="lines">
        <li v-for="line in coverLines" :key="line.kicker">
          <span class="kicker">{{ line.kicker }}</span>
          <span class="title">{{ line.title }}</span>
          <span class="body">{{ line.body }}</span>
        </li>
      </ul>

      <div class="sticker" aria-hidden="true">
        <span>Coming</span>
        <span>soon</span>
      </div>

      <footer class="barcode">
        <div class="bars" aria-hidden="true">
          <i v-for="(w, i) in bars" :key="i" :style="{ flexGrow: w }" :class="{ gap: i % 2 === 1 }"></i>
        </div>
        <span class="code">CNRY-00 · WIN</span>
      </footer>
    </article>

    <p class="note">
      Placeholder page. The real site is in the works.
      <a :href="repoUrl" target="_blank" rel="noopener">Follow on GitHub</a>
    </p>
    <a class="coffee" :href="coffeeUrl" target="_blank" rel="noopener">
      <img
        src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png"
        alt="Buy Me a Coffee"
        width="217"
        height="60"
      />
    </a>
    <p class="legal">CanaryPoE is not affiliated with or endorsed by Grinding Gear Games.</p>
  </main>
</template>

<style scoped>
.stage {
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: clamp(1rem, 4vw, 3rem) 1rem 2rem;
}

/* ---- The cover. Everything inside scales with its width (cqw). ---- */
.cover {
  position: relative;
  width: min(92vw, calc((100svh - 11rem) * 2 / 3), 640px);
  min-width: 300px;
  aspect-ratio: 2 / 3;
  overflow: hidden;
  container-type: inline-size;
  background: var(--ink);
  box-shadow:
    0 0 0 1px rgb(255 255 255 / 0.06),
    0 30px 80px -20px rgb(0 0 0 / 0.8),
    0 0 120px -30px rgb(232 56 47 / 0.35);
  animation: rise 700ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
}

.art {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 60% 30%;
  transform: translateY(9cqw) scale(1.04);
}

.grain {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: radial-gradient(rgb(255 255 255 / 0.07) 1px, transparent 1px);
  background-size: 3px 3px;
  mix-blend-mode: overlay;
}

.strip {
  position: absolute;
  top: 2.4cqw;
  left: 4cqw;
  right: 4cqw;
  display: flex;
  justify-content: space-between;
  font: 500 2.1cqw/1 'IBM Plex Mono', monospace;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--cream);
  opacity: 0.8;
}

.masthead {
  position: absolute;
  top: 4.4cqw;
  left: 3cqw;
  right: 3cqw;
  margin: 0;
  display: flex;
  align-items: flex-start;
  font: 400 27cqw/0.86 'Anton', Impact, sans-serif;
  text-transform: uppercase;
  letter-spacing: -0.01em;
  color: var(--red);
  text-shadow: 0.6cqw 0.6cqw 0 rgb(0 0 0 / 0.45);
}

.tag {
  margin: 2.2cqw 0 0 1.4cqw;
  padding: 0.6cqw 1.4cqw 0.9cqw;
  font-size: 6.4cqw;
  line-height: 1;
  text-transform: none;
  color: var(--ink);
  background: var(--canary);
  text-shadow: none;
  transform: rotate(4deg);
}

.tagline {
  position: absolute;
  top: 28.6cqw;
  left: 4cqw;
  margin: 0;
  font: 700 2.9cqw/1 'Archivo Narrow', sans-serif;
  letter-spacing: 0.32em;
  text-transform: uppercase;
  color: var(--cream);
}

/* ---- Cover lines ---- */
.lead {
  position: absolute;
  top: 84cqw;
  left: 4cqw;
  width: 42cqw;
}

.lead-kicker,
.kicker {
  display: inline-block;
  font: 700 2.3cqw/1 'Archivo Narrow', sans-serif;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--ink);
  background: var(--canary);
  padding: 0.7cqw 1.2cqw;
}

.lead-kicker {
  margin: 0;
  background: var(--red);
  color: var(--cream);
}

.lead-title {
  margin: 1.4cqw 0 0;
  font: 400 9.4cqw/0.92 'Anton', Impact, sans-serif;
  text-transform: uppercase;
  color: var(--cream);
  text-shadow: 0 0.5cqw 2cqw rgb(0 0 0 / 0.7);
}

.lead-body {
  margin: 1.6cqw 0 0;
  font: 500 2.9cqw/1.3 'Archivo Narrow', sans-serif;
  color: var(--cream);
  text-shadow: 0 0.3cqw 1.2cqw rgb(0 0 0 / 0.9);
}

kbd {
  font: 500 0.85em/1 'IBM Plex Mono', monospace;
  padding: 0.1em 0.35em;
  border: 1px solid rgb(244 234 216 / 0.5);
  border-bottom-width: 2px;
  border-radius: 0.25em;
  background: rgb(0 0 0 / 0.35);
}

.fade {
  position: absolute;
  inset: auto 0 0;
  height: 46cqw;
  pointer-events: none;
  background: linear-gradient(to top, rgb(22 23 26 / 0.94) 45%, transparent);
}

.lines {
  position: absolute;
  left: 4cqw;
  right: 4cqw;
  bottom: 4.5cqw;
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 3cqw;
}

.lines li {
  display: grid;
  align-content: start;
  justify-items: start;
  gap: 0.9cqw;
  padding-left: 1.8cqw;
  border-left: 0.6cqw solid var(--red);
}

.title {
  font: 400 4cqw/1 'Anton', Impact, sans-serif;
  text-transform: uppercase;
  color: var(--cream);
  text-shadow: 0 0.4cqw 1.6cqw rgb(0 0 0 / 0.85);
}

.body {
  font: 500 2.4cqw/1.25 'Archivo Narrow', sans-serif;
  color: rgb(244 234 216 / 0.88);
  text-shadow: 0 0.3cqw 1.2cqw rgb(0 0 0 / 0.95);
}

/* ---- Sticker + barcode ---- */
.sticker {
  position: absolute;
  right: 5cqw;
  top: 33cqw;
  width: 19cqw;
  aspect-ratio: 1;
  border-radius: 50%;
  display: grid;
  place-content: center;
  text-align: center;
  font: 400 4.4cqw/0.95 'Anton', Impact, sans-serif;
  text-transform: uppercase;
  color: var(--ink);
  background: var(--canary);
  box-shadow: 0 0 0 0.8cqw var(--ink), 0 0 0 1.3cqw var(--canary);
  transform: rotate(-12deg);
  animation: wobble 4s ease-in-out infinite;
}

.barcode {
  position: absolute;
  right: 4cqw;
  bottom: 31cqw;
  width: 22cqw;
  padding: 1.6cqw 1.8cqw 1.2cqw;
  background: var(--cream);
  display: grid;
  gap: 0.8cqw;
}

.bars {
  display: flex;
  height: 9cqw;
}

.bars i {
  background: var(--ink);
}

.bars i.gap {
  background: transparent;
}

.code {
  font: 500 1.7cqw/1 'IBM Plex Mono', monospace;
  letter-spacing: 0.08em;
  color: var(--ink);
}

/* ---- Below the cover ---- */
.note,
.legal {
  margin: 0;
  max-width: 40rem;
  text-align: center;
}

.note {
  font: 500 0.95rem/1.5 'Archivo Narrow', sans-serif;
  color: rgb(244 234 216 / 0.75);
}

.note a {
  color: var(--canary);
  text-underline-offset: 0.2em;
}

.coffee {
  display: block;
  line-height: 0;
  border-radius: 10px;
  transition: transform 160ms ease-out;
}

.coffee img {
  width: 174px;
  height: auto;
}

.coffee:hover {
  transform: translateY(-2px);
}

.coffee:active {
  transform: translateY(0) scale(0.98);
}

.coffee:focus-visible {
  outline: 2px solid var(--canary);
  outline-offset: 3px;
}

.legal {
  font: 500 0.75rem/1.4 'IBM Plex Mono', monospace;
  color: rgb(244 234 216 / 0.4);
}

@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
}

@keyframes wobble {
  50% {
    transform: rotate(-6deg) scale(1.03);
  }
}

@media (prefers-reduced-motion: reduce) {
  .cover,
  .sticker {
    animation: none;
  }
}
</style>
