<script setup lang="ts">
import { getLabel, getUrl } from '../links'

const base = import.meta.env.BASE_URL
const listings = [
  { seller: 'HexQueen', online: true, price: '4.0 ex', age: '12m', sel: true },
  { seller: 'TradeGoblin', online: true, price: '4.5 ex', age: '1h', sel: false },
  { seller: 'monk_main', online: false, price: '5.0 ex', age: '3h', sel: false },
]
// where each listing (and the market price) sits between 3.8 and 6.0
const dots = [0, 9, 55, 100]
</script>

<template>
  <section class="hero" id="top" aria-labelledby="hero-h">
    <div class="wrap grid hero__grid">
      <div class="hero__text enter">
        <div>
          <h1 id="hero-h">Price checks and map regex for Path of Exile 2</h1>
          <p class="lead">
            Hover an item, press Ctrl+D, and the price sits beside it before you look away from the
            fight. Free, open source, and it never touches the game's memory.
          </p>
          <div class="btn-row">
            <a class="btn btn--primary" :href="getUrl"
              >{{ getLabel
              }}<svg class="arrow" viewBox="0 0 12 12" aria-hidden="true"><path d="M1 6h8M4.5 2.5 8 6l-3.5 3.5" /></svg
            ></a>
            <a class="btn btn--text" href="#regex">Build a regex</a>
          </div>
          <p class="proof">In development: the first Windows release is on its way. MIT licensed.</p>
        </div>
      </div>

      <div
        class="hero__art"
        role="img"
        aria-label="The CanaryPoE overlay over the game, pricing a rare robe at 4.5 Exalted, with a waystone regex being built beside it"
      >
        <img
          class="scene"
          :src="`${base}img/scene-960.jpg`"
          :srcset="`${base}img/scene-960.jpg 960w, ${base}img/scene-1280.jpg 1280w`"
          sizes="(max-width: 1023px) 100vw, 50vw"
          alt=""
          fetchpriority="high"
        />

        <div class="ov" aria-hidden="true">
          <div class="ov__hd">
            <div class="ov__name">Gale Shroud</div>
            <div class="ov__sub">Expert Hexer's Robe · item level 82</div>
          </div>
          <div class="ov__read">
            <div class="ov__price">4.5<small>Exalted</small></div>
            <div class="range">
              <div class="range__track"></div>
              <div class="range__fill"></div>
              <i v-for="(d, n) in dots" :key="d" :class="{ sel: n === 1 }" :style="{ left: `${d}%` }"></i>
              <b style="left: 32%"></b>
            </div>
            <div class="range__ends"><span>3.8</span><span>23 listed · 2 min ago</span><span>6.0</span></div>
          </div>
          <div class="ov__rows">
            <div v-for="l in listings" :key="l.seller" class="ov__row" :class="{ 'is-sel': l.sel }">
              <span><span v-if="l.online" class="ov__dot"></span>{{ l.seller }}</span>
              <span class="n">{{ l.price }}</span>
              <span class="n a">{{ l.age }}</span>
            </div>
          </div>
          <div class="ov__ft">
            <span><kbd>↵</kbd> trade site</span><span><kbd>↑↓</kbd> pick</span><span><kbd>esc</kbd> close</span>
          </div>
        </div>

        <div class="rx-card" aria-hidden="true">
          <h5>Waystone regex <span class="tag">38 / 250</span></h5>
          <div class="ln"><i class="ok">+</i><span>Rarity 30% or more</span></div>
          <div class="ln"><i class="ok">+</i><span>Pack size 70% or more</span></div>
          <div class="ln"><i>−</i><code>"!leech|regen"</code></div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  min-height: 100svh;
  padding: calc(var(--nav-h) + var(--s-7)) 0 var(--s-8);
  display: flex;
}

.hero__grid {
  flex: 1;
  align-items: stretch;
}

.hero__text {
  grid-column: 1 / span 5;
  display: flex;
  align-items: center;
}

.lead {
  margin-top: var(--s-5);
  max-width: 504px;
  font-size: 20px;
  line-height: 1.5;
}

.btn-row {
  margin-top: var(--s-6);
  display: flex;
  flex-wrap: wrap;
  gap: var(--s-3);
  align-items: center;
}

.proof {
  margin-top: var(--s-5);
  font-size: 14px;
  color: var(--muted);
}

.hero__art {
  grid-column: 7 / span 6;
  position: relative;
  min-height: 560px;
  border-radius: 20px;
  overflow: hidden;
  background: #08090b;
  animation: rise 700ms var(--ease) 150ms both;
}

.scene {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 40%;
  filter: saturate(0.8) brightness(0.75);
}

/* the overlay window */
.ov {
  position: absolute;
  top: var(--s-8);
  left: var(--s-8);
  right: var(--s-5);
  max-width: 560px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 14px;
  box-shadow: var(--shadow);
  font: 400 14px/1.4 var(--sans);
  overflow: hidden;
}

.ov__hd {
  padding: 14px var(--s-4) var(--s-3);
  border-bottom: 1px solid var(--line);
}

.ov__name {
  color: var(--rare);
  font-weight: 500;
  font-size: 16px;
}

.ov__sub {
  color: var(--muted);
  font-size: 13px;
}

.ov__read {
  padding: var(--s-4);
  border-bottom: 1px solid var(--line);
}

.ov__price {
  font: 500 40px/1 var(--mono);
  color: var(--price);
  letter-spacing: -0.02em;
}

.ov__price small {
  font: 500 15px var(--sans);
  color: var(--muted);
  margin-left: var(--s-2);
  letter-spacing: 0;
}

.range {
  margin-top: var(--s-3);
  position: relative;
  height: 18px;
}

.range__track,
.range__fill {
  position: absolute;
  top: 8px;
  height: 2px;
  border-radius: 2px;
}

.range__track {
  left: 0;
  right: 0;
  background: var(--line-2);
}

.range__fill {
  left: 0;
  width: 32%;
  background: var(--sun);
}

.range i {
  position: absolute;
  top: 5px;
  width: 8px;
  height: 8px;
  margin-left: -4px;
  border-radius: 50%;
  background: var(--faint);
}

.range i.sel {
  background: var(--bird);
  box-shadow: 0 0 0 3px var(--surface);
}

.range b {
  position: absolute;
  top: 1px;
  width: 2px;
  height: 16px;
  margin-left: -1px;
  border-radius: 1px;
  background: var(--sun);
}

.range__ends {
  display: flex;
  justify-content: space-between;
  font: 400 12px var(--mono);
  color: var(--faint);
}

.ov__rows {
  padding: var(--s-2);
}

.ov__row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 72px 40px;
  gap: var(--s-2);
  align-items: center;
  padding: var(--s-2) 10px;
  border-radius: 9px;
}

.ov__row .n {
  font-family: var(--mono);
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.ov__row .a {
  color: var(--faint);
}

.ov__row.is-sel {
  background: color-mix(in oklab, var(--bird) 16%, transparent);
  color: #f7f1e6;
}

.ov__dot {
  display: inline-block;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--ok);
  margin-right: var(--s-2);
  vertical-align: 1px;
}

.ov__ft {
  display: flex;
  gap: var(--s-4);
  padding: 10px var(--s-4);
  border-top: 1px solid var(--line);
  color: var(--faint);
  font-size: 13px;
}

/* the regex result arriving, line by line */
.rx-card {
  position: absolute;
  left: var(--s-6);
  bottom: var(--s-6);
  width: 300px;
  padding: 14px var(--s-4);
  background: #f4f3ef;
  color: #16171a;
  border-radius: 12px;
  box-shadow: 0 20px 44px -18px rgb(0 0 0 / 0.7);
  font: 400 13px/1.35 var(--sans);
}

.rx-card h5 {
  margin: 0 0 6px;
  font: 500 14px var(--sans);
  display: flex;
  justify-content: space-between;
}

.rx-card .tag {
  font: 500 13px var(--mono);
  color: #5c5c60;
}

.rx-card .ln {
  display: flex;
  gap: 10px;
  padding: 7px 0;
  border-top: 1px solid rgb(0 0 0 / 0.08);
  animation: rise 400ms var(--ease) both;
}

.rx-card .ln:nth-of-type(1) {
  animation-delay: 900ms;
}

.rx-card .ln:nth-of-type(2) {
  animation-delay: 1500ms;
}

.rx-card .ln:nth-of-type(3) {
  animation-delay: 2100ms;
}

.rx-card .ln i {
  flex: none;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font: 500 13px/1 var(--mono);
  font-style: normal;
  background: #fde3e1;
  color: #b3261e;
}

.rx-card .ln i.ok {
  background: #e3f3ec;
  color: #17673f;
}

.rx-card code {
  font: 500 13px var(--mono);
}

@media (max-width: 1023px) {
  .hero {
    min-height: 0;
  }

  .hero__text,
  .hero__art {
    grid-column: 1 / -1;
  }

  .hero__art {
    min-height: 600px;
  }
}

@media (max-width: 639px) {
  .lead {
    font-size: 18px;
  }

  .hero__art {
    min-height: 0;
    padding: var(--s-4);
  }

  .ov {
    position: relative;
    inset: auto;
  }

  .range__ends,
  .rx-card {
    display: none;
  }

  .ov__ft {
    gap: var(--s-3);
  }
}
</style>
