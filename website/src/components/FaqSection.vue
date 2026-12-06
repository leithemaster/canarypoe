<script setup lang="ts">
const faqs = [
  {
    q: 'Account safety and the price checker',
    a: 'When you press Ctrl+D it sends the game one Ctrl+C, so the game copies the item text, then asks the official trade site. One game action per key press. It never reads game memory and never trades for you.',
  },
  {
    q: 'Trade site limits in the overlay',
    a: 'It keeps to the limits the trade site sends back and waits when it has to, so a busy evening of checks does not get you locked out.',
  },
  {
    q: 'The price of CanaryPoE',
    a: 'Nothing. The code is MIT licensed and public on GitHub, and you can read every line before you run it.',
  },
  {
    q: 'Leagues the overlay prices',
    a: 'The leagues the trade site lists, Standard and the current challenge league included. You pick the one you play.',
  },
]
const clip = `Item Class: Body Armours
Rarity: Rare
Gale Shroud
Expert Hexer's Robe
--------
Energy Shield: 412 (augmented)
--------
Item Level: 82
--------
+92 to maximum Energy Shield
+38% to Cold Resistance
+41% to Lightning Resistance
24% faster start of Energy Shield Recharge
+12 to Intelligence`
</script>

<template>
  <section class="section" id="faq" aria-labelledby="faq-h">
    <div class="wrap">
      <h2 id="faq-h" class="head">CanaryPoE questions players ask first</h2>
      <div class="grid">
        <div class="faq">
          <div v-for="f in faqs" :key="f.q" class="item">
            <h3>{{ f.q }}</h3>
            <p>{{ f.a }}</p>
          </div>
        </div>
        <figure class="clip" role="img" aria-label="The item text the game copies with Ctrl+C, which is all the overlay reads">
          <div class="clip__hd"><span>Clipboard</span><span>copied by the game</span></div>
          <pre>{{ clip }}</pre>
        </figure>
      </div>
    </div>
  </section>
</template>

<style scoped>
.head {
  max-width: 760px;
  margin-bottom: var(--s-7);
}

.faq {
  grid-column: 1 / span 6;
  display: grid;
  gap: var(--s-5);
  align-content: start;
}

.item {
  display: grid;
  gap: var(--s-2);
  padding-bottom: var(--s-5);
  border-bottom: 1px solid var(--line);
}

.item:last-child {
  border-bottom: 0;
}

.item p {
  max-width: 62ch;
}

.clip {
  grid-column: 7 / span 6;
  margin: 0;
  align-self: start;
  border: 1px solid var(--line);
  border-radius: 16px;
  overflow: hidden;
  background: var(--surface);
}

.clip__hd {
  display: flex;
  justify-content: space-between;
  padding: var(--s-3) var(--s-4);
  border-bottom: 1px solid var(--line);
  font: 500 13px var(--sans);
  color: var(--muted);
}

.clip pre {
  margin: 0;
  padding: var(--s-4);
  font: 400 14px/1.6 var(--mono);
  white-space: pre-wrap;
}

@media (max-width: 1023px) {
  .faq,
  .clip {
    grid-column: 1 / -1;
  }

  .clip {
    margin-top: var(--s-5);
  }
}

@media (max-width: 639px) {
  .clip pre {
    font-size: 13px;
    line-height: 1.5;
  }
}
</style>
