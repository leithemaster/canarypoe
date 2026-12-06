<script setup lang="ts">
import LogoMark from './LogoMark.vue'
import { coffeeUrl, getLabel, getUrl, repoUrl } from '../links'
</script>

<template>
  <footer class="footer" aria-labelledby="close-h">
    <div class="wrap">
      <div class="cta">
        <h2 id="close-h">Price your next drop in one key</h2>
        <p>The first Windows release is on its way. Watch the repository on GitHub to hear when it lands.</p>
        <a class="btn btn--primary btn--xl" :href="getUrl"
          >{{ getLabel
          }}<svg class="arrow" viewBox="0 0 12 12" aria-hidden="true"><path d="M1 6h8M4.5 2.5 8 6l-3.5 3.5" /></svg
        ></a>
      </div>

      <div class="grid links">
        <div class="about">
          <a class="brand" href="#top"><LogoMark />CanaryPoE</a>
          <p class="lede">A free price checker and regex builder for Path of Exile 2.</p>
          <a class="coffee" :href="coffeeUrl" target="_blank" rel="noopener">
            <img
              src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png"
              alt="Buy Me a Coffee"
              width="174"
              height="48"
              loading="lazy"
            />
          </a>
        </div>
        <div class="col col--first">
          <h3>Overlay</h3>
          <ul>
            <li><a href="#check">Price check</a></li>
            <li><a href="#faq">Safety</a></li>
          </ul>
        </div>
        <div class="col">
          <h3>Regex</h3>
          <ul>
            <li><a href="#regex">Waystones</a></li>
            <li><a href="#regex">Tablets</a></li>
          </ul>
        </div>
        <div class="col">
          <h3>Help</h3>
          <ul>
            <li><a href="#faq">FAQ</a></li>
            <li><a :href="repoUrl">GitHub</a></li>
          </ul>
        </div>
      </div>

      <div class="legal">
        <span>© 2026 CanaryPoE. Not affiliated with or endorsed by Grinding Gear Games.</span>
        <span
          >Hero photo:
          <a href="https://commons.wikimedia.org/wiki/File:Tartu_Toomkiriku_varemed_%C3%B6%C3%B6sel_2.jpg"
            >“Tartu Toomkiriku varemed öösel 2”</a
          >
          by Hei1972,
          <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a></span
        >
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  min-height: 100svh;
  padding: calc(var(--nav-h) + var(--s-7)) 0 var(--s-8);
  display: flex;
}

.footer > .wrap {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--s-8);
}

.cta {
  display: flex;
  flex-direction: column;
  gap: var(--s-5);
}

.cta h2 {
  max-width: 576px;
}

.cta p {
  max-width: 720px;
  font-size: 20px;
  line-height: 1.5;
}

.btn--xl {
  margin-top: var(--s-4);
  height: auto;
  padding: var(--s-6) var(--s-7);
  justify-content: space-between;
  font-size: clamp(22px, 2.2vw, 32px);
  letter-spacing: -0.025em;
}

.btn--xl .arrow {
  width: 24px;
  height: 24px;
}

.links {
  row-gap: var(--s-6);
}

.about {
  grid-column: 1 / span 4;
  display: grid;
  gap: var(--s-4);
  justify-items: start;
  align-content: start;
}

.brand {
  display: flex;
  align-items: center;
  gap: var(--s-2);
  font: 500 22px/1 var(--sans);
  letter-spacing: -0.02em;
  text-decoration: none;
}

.lede {
  max-width: 360px;
  font: 500 20px/1.25 var(--sans);
  letter-spacing: -0.025em;
}

.coffee {
  display: block;
  line-height: 0;
  border-radius: 8px;
  transition: transform 160ms var(--ease);
}

.coffee:hover {
  transform: translateY(-2px);
}

.coffee:active {
  transform: translateY(0) scale(0.98);
}

.coffee img {
  width: 174px;
  height: auto;
}

.col {
  grid-column: span 2;
}

.col--first {
  grid-column: 7 / span 2;
}

.col h3 {
  margin-bottom: var(--s-4);
  font: 500 14px var(--sans);
  color: var(--muted);
}

.col ul {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: var(--s-2);
  font-size: 14px;
}

.col a {
  text-decoration: none;
}

.col a:hover {
  text-decoration: underline;
  text-decoration-color: var(--sun);
  text-underline-offset: 4px;
}

.legal {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--s-4) var(--s-6);
  padding-top: var(--s-5);
  border-top: 1px solid var(--line);
  font-size: 13px;
  color: var(--muted);
}

.legal a {
  text-underline-offset: 3px;
}

@media (max-width: 1023px) {
  .footer {
    min-height: 0;
    padding-bottom: calc(var(--s-8) + 72px);
  }

  .about {
    grid-column: 1 / -1;
  }

  .col,
  .col--first {
    grid-column: span 4;
  }
}

@media (max-width: 639px) {
  .btn--xl {
    padding: var(--s-5);
    font-size: 20px;
  }

  .cta p {
    font-size: 18px;
  }
}
</style>
