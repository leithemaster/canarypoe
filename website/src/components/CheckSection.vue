<script setup lang="ts">
const listings = [
  { seller: 'HexQueen', note: 'Online · Dawn of the Hunt', price: '4.0 ex', age: '12m', sel: true },
  { seller: 'TradeGoblin', note: 'Online', price: '4.5 ex', age: '1h' },
  { seller: 'monk_main', note: 'Away', price: '5.0 ex', age: '3h' },
  { seller: 'ritualist', note: 'Online', price: '5.0 ex', age: '4h' },
  { seller: 'es_stacker', note: 'Online', price: '5.5 ex', age: '6h' },
  { seller: 'quietshop', note: 'Away', price: '6.0 ex', age: '9h' },
]
const mods = [
  { text: '+92 to maximum Energy Shield', note: '85 to 99', on: true },
  { text: '+38% to Cold Resistance', note: 'total res', on: true },
  { text: '+41% to Lightning Resistance', note: 'total res', on: true },
  { text: '24% faster start of Energy Shield Recharge', note: 'skipped', on: false },
  { text: '+12 to Intelligence', note: 'skipped', on: false },
]
</script>

<template>
  <section class="section" id="check" aria-labelledby="check-h">
    <div class="wrap">
      <div class="grid section-intro">
        <h2 id="check-h">One key, the price and who is selling</h2>
        <p>
          The overlay reads the item text the game copies, searches the trade site with the mods that
          matter, and shows the price range with every seller. Untick a mod to widen the search.
          <a class="link" href="#faq">How it reads items</a>
        </p>
      </div>

      <div
        class="app"
        role="img"
        aria-label="The overlay up close: 23 listings on the left, the robe's price, its mods and the price spread on the right"
      >
        <div class="pane pane--list">
          <div class="pane__hd"><b>Listings</b><span>23 online</span></div>
          <div v-for="l in listings" :key="l.seller" class="lst" :class="{ 'is-sel': l.sel }">
            <span>{{ l.seller }}<small>{{ l.note }}</small></span>
            <span class="n">{{ l.price }}</span>
            <span class="a">{{ l.age }}</span>
          </div>
        </div>
        <div class="pane">
          <div class="pane__hd"><b>Price check</b><span>Ctrl+D · 2 min ago</span></div>
          <div class="itm">
            <div class="itm__top">
              <div>
                <div class="itm__name">Gale Shroud</div>
                <div class="itm__base">Expert Hexer's Robe · item level 82</div>
              </div>
              <div class="price">4.5<small>Exalted</small></div>
            </div>
            <div class="mods">
              <div v-for="m in mods" :key="m.text" class="mod" :class="m.on ? 'on' : 'off'">
                <span class="bx"></span><span>{{ m.text }}</span><span class="rng">{{ m.note }}</span>
              </div>
            </div>
            <div class="spread">
              <div class="spread__bar"><span class="spread__fill"></span><span class="spread__mk"></span></div>
              <div class="spread__ax"><span>3.8 ex</span><span>most listings</span><span>12 ex</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.app {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  margin-top: var(--s-7);
  height: 470px;
  border: 1px solid var(--line);
  border-radius: 16px;
  font: 400 14px/1.45 var(--sans);
  overflow: hidden;
}

.pane {
  position: relative;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}

.pane + .pane {
  border-left: 1px solid var(--line);
}

.pane::after {
  content: '';
  position: absolute;
  inset: auto 0 0;
  height: 64px;
  background: linear-gradient(transparent, var(--bg));
  pointer-events: none;
}

.pane__hd {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--s-3);
  padding: var(--s-4) 20px;
  border-bottom: 1px solid var(--line);
}

.pane__hd b {
  font-weight: 500;
}

.pane__hd span {
  color: var(--faint);
  font: 400 13px var(--mono);
}

.lst {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 76px 44px;
  gap: var(--s-3);
  align-items: center;
  padding: 11px 20px;
  border-bottom: 1px solid var(--surface-2);
}

.lst .n {
  font-family: var(--mono);
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.lst .a {
  color: var(--faint);
  font: 400 13px var(--mono);
  text-align: right;
}

.lst small {
  display: block;
  color: var(--faint);
  font-size: 13px;
}

.lst.is-sel {
  background: color-mix(in oklab, var(--bird) 14%, transparent);
  color: #f7f1e6;
}

.itm {
  padding: 20px var(--s-5);
  display: grid;
  gap: 20px;
}

.itm__top {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: var(--s-5);
  align-items: end;
}

.itm__name {
  color: var(--rare);
  font-size: 20px;
  font-weight: 500;
}

.itm__base {
  color: var(--muted);
}

.price {
  font: 500 48px/1 var(--mono);
  color: var(--price);
  letter-spacing: -0.02em;
}

.price small {
  font: 500 15px var(--sans);
  color: var(--muted);
  margin-left: var(--s-2);
  letter-spacing: 0;
}

.mods {
  display: grid;
  gap: 2px;
}

.mod {
  display: grid;
  grid-template-columns: 22px minmax(0, 1fr) auto;
  gap: var(--s-3);
  align-items: center;
  padding: 9px var(--s-3);
  color: var(--magic);
}

.bx {
  width: 18px;
  height: 18px;
  border-radius: 5px;
  border: 1px solid var(--line-2);
  display: grid;
  place-items: center;
  font: 500 12px var(--mono);
  color: var(--bg);
}

.mod.on .bx {
  background: var(--bird);
  border-color: var(--bird);
}

.mod.on .bx::after {
  content: '✓';
}

.mod.off {
  color: var(--off);
}

.rng {
  font: 400 13px var(--mono);
  color: var(--faint);
}

.spread {
  display: grid;
  gap: var(--s-2);
}

.spread__bar {
  position: relative;
  height: 10px;
  border-radius: 5px;
  background: #243044;
}

.spread__fill {
  position: absolute;
  inset: 0 auto 0 0;
  width: 24%;
  border-radius: 5px;
  background: color-mix(in oklab, var(--bird) 55%, transparent);
}

.spread__mk {
  position: absolute;
  left: 12%;
  top: -5px;
  width: 2px;
  height: 20px;
  background: var(--price);
}

.spread__ax {
  display: flex;
  justify-content: space-between;
  font: 400 13px var(--mono);
  color: var(--faint);
}

@media (max-width: 1023px) {
  .app {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto minmax(0, 1fr);
    height: auto;
  }

  .pane--list {
    max-height: 252px;
  }

  .pane--list::after {
    display: none;
  }

  .pane + .pane {
    border-left: 0;
    border-top: 1px solid var(--line);
  }
}

@media (max-width: 639px) {
  .pane--list {
    display: none;
  }

  .pane + .pane {
    border-top: 0;
  }

  .price {
    font-size: 36px;
  }

  .mod.off,
  .rng {
    display: none;
  }
}
</style>
