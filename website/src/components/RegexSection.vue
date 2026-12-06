<script setup lang="ts">
// A small working preview of the regex builder: search mods by what you
// remember, click once to want a mod, twice to avoid it.
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref } from 'vue'

type Kind = 'rewards' | 'danger' | 'monster'
type State = 'want' | 'avoid'
interface Mod {
  text: string
  kind: Kind
  key: string
}

const MODS: Mod[] = [
  { text: 'Monsters have +X% to all Elemental Resistances', kind: 'danger', key: 'res' },
  { text: 'Monsters have +X% Lightning Resistance', kind: 'danger', key: 'lres' },
  { text: 'Monsters have +X% Cold Resistance', kind: 'danger', key: 'cres' },
  { text: 'Players have −X% to all maximum Elemental Resistances', kind: 'danger', key: 'maxr' },
  { text: 'Players are Cursed with Elemental Weakness', kind: 'danger', key: 'elew' },
  { text: 'X% increased Rarity of Items found', kind: 'rewards', key: 'rar' },
  { text: 'X% increased Monster pack size', kind: 'rewards', key: 'pack' },
  { text: 'Area contains X additional packs of Ezomyte', kind: 'monster', key: 'ezo' },
  { text: 'Monsters deal X% extra Damage as Fire', kind: 'danger', key: 'xfire' },
  { text: 'Monsters have X% chance to Poison', kind: 'monster', key: 'pois' },
  { text: 'Players have X% less Recovery of Life and Energy Shield', kind: 'danger', key: 'recov' },
  { text: 'Monsters reflect X% of Elemental Damage', kind: 'danger', key: 'refl' },
]
const ALIAS: Record<string, string> = { ele: 'elemental', res: 'resistance', rar: 'rarity', es: 'energy', ms: 'movement' }
const FACETS: { id: Kind; label: string }[] = [
  { id: 'rewards', label: 'Rewards' },
  { id: 'danger', label: 'Danger' },
  { id: 'monster', label: 'Monsters' },
]

const query = ref('ele res')
const facets = reactive(new Set<Kind>())
const picked = reactive(new Map<number, State>([[3, 'want'], [11, 'avoid']]))
const copied = ref('')
const list = ref<HTMLElement>()
const search = ref<HTMLInputElement>()

const words = computed(() =>
  query.value
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => ALIAS[w] ?? w),
)
const hit = (t: string) => words.value.every((w) => t.toLowerCase().includes(w.slice(0, 4)))

const rows = computed(() =>
  MODS.map((m, i) => ({ m, i })).filter(
    ({ m, i }) => picked.has(i) || ((!words.value.length || hit(m.text)) && (!facets.size || facets.has(m.kind))),
  ),
)

// split a mod into plain and matched parts, so matches can be underlined safely
function parts(text: string) {
  const out: { t: string; hit: boolean }[] = []
  let rest = text
  for (const w of words.value) {
    const k = w.slice(0, 4).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const m = new RegExp(`${k}[a-z]*`, 'i').exec(rest)
    if (!m) continue
    out.push({ t: rest.slice(0, m.index), hit: false }, { t: m[0], hit: true })
    rest = rest.slice(m.index + m[0].length)
  }
  out.push({ t: rest, hit: false })
  return out
}

const regex = computed(() => {
  const want = [...picked].filter(([, s]) => s === 'want').map(([i]) => `"${MODS[i].key}"`)
  const avoid = [...picked].filter(([, s]) => s === 'avoid').map(([i]) => MODS[i].key)
  let s = want.join(' ')
  if (avoid.length) s += (s ? ' ' : '') + `"!${avoid.join('|')}"`
  return s
})

async function cycle(i: number, to?: State) {
  const now = picked.get(i)
  const next = to ?? (now === 'want' ? 'avoid' : now === 'avoid' ? undefined : 'want')
  if (next) picked.set(i, next)
  else picked.delete(i)
  await nextTick()
  list.value?.querySelector<HTMLElement>(`[data-i="${i}"]`)?.focus()
}

function onKey(e: KeyboardEvent, i: number) {
  const all = [...(list.value?.querySelectorAll<HTMLElement>('[data-i]') ?? [])]
  const at = all.findIndex((b) => b.dataset.i === String(i))
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault()
    all[Math.max(0, Math.min(all.length - 1, at + (e.key === 'ArrowDown' ? 1 : -1)))]?.focus()
  }
  if (e.key === 'x' || e.key === 'X') cycle(i, 'avoid')
}

function toggleFacet(f: Kind) {
  if (facets.has(f)) facets.delete(f)
  else facets.add(f)
}

async function copy() {
  try {
    await navigator.clipboard.writeText(regex.value)
    copied.value = 'Copied'
  } catch {
    copied.value = 'Copy failed'
  }
  setTimeout(() => (copied.value = ''), 1600)
}

function slashToSearch(e: KeyboardEvent) {
  const tag = (document.activeElement?.tagName ?? '').toLowerCase()
  if (e.key === '/' && tag !== 'input' && tag !== 'textarea') {
    e.preventDefault()
    search.value?.focus()
  }
}

// the lens opening as the section scrolls into view
const section = ref<HTMLElement>()
const armed = ref(false)
const opened = ref(false)
let io: IntersectionObserver | undefined

onMounted(() => {
  document.addEventListener('keydown', slashToSearch)
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
  armed.value = true
  io = new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting) {
        opened.value = true
        io?.disconnect()
      }
    },
    // The observer measures the clipped area, so the small closed circle
    // must count as visible: any part of it above the lower 40% of the screen.
    { threshold: 0, rootMargin: '0px 0px -40% 0px' },
  )
  if (section.value) io.observe(section.value)
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', slashToSearch)
  io?.disconnect()
})
</script>

<template>
  <section
    ref="section"
    class="section light"
    :class="{ iris: armed, 'is-open': opened }"
    id="regex"
    aria-labelledby="regex-h"
  >
    <div class="wrap">
      <div class="grid section-intro">
        <h2 id="regex-h">The regex builder finds waystone mods by name</h2>
        <p>
          Type what you remember. “ele res” finds every elemental resistance mod and “pack” finds
          monster pack size. Click once to want a mod, twice to avoid it.
        </p>
      </div>

      <div class="pk">
        <div class="panel">
          <label class="search">
            <span aria-hidden="true">⌕</span>
            <input ref="search" v-model="query" type="search" aria-label="Search waystone mods" />
            <kbd>/</kbd>
          </label>
          <div class="facets" role="group" aria-label="Filter by kind">
            <button
              v-for="f in FACETS"
              :key="f.id"
              class="facet"
              type="button"
              :aria-pressed="facets.has(f.id)"
              @click="toggleFacet(f.id)"
            >
              {{ f.label }}
            </button>
          </div>
          <div ref="list" class="list">
            <button
              v-for="{ m, i } in rows"
              :key="i"
              class="mod"
              type="button"
              :data-i="i"
              :data-s="picked.get(i)"
              :aria-label="m.text + (picked.get(i) ? `, ${picked.get(i)}` : '')"
              @click="cycle(i)"
              @keydown="onKey($event, i)"
            >
              <span class="st" aria-hidden="true"></span>
              <span class="tx"
                ><template v-for="(p, n) in parts(m.text)" :key="n"
                  ><mark v-if="p.hit">{{ p.t }}</mark
                  ><template v-else>{{ p.t }}</template></template
                ></span
              >
              <span class="cat">{{ m.kind }}</span>
            </button>
            <p v-if="!rows.length" class="keys">No mod matches that. Try “pack” or “curse”.</p>
          </div>
        </div>

        <div class="panel out">
          <p class="label">Your regex</p>
          <div class="code" aria-live="polite">{{ regex || 'Pick a mod to start' }}</div>
          <div class="meter"><i :style="{ width: `${Math.min(100, Math.round(regex.length / 2.5))}%` }"></i></div>
          <span class="count">{{ regex.length }} of 250 characters</span>
          <button class="btn btn--text copy" type="button" @click="copy">
            {{ copied || 'Copy the regex' }}
          </button>
          <p class="keys">Press / to search, arrows to move, Enter to want, X to avoid.</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.iris {
  clip-path: circle(12% at 50% 55%);
  transition: clip-path 900ms var(--ease);
}

.iris.is-open {
  clip-path: circle(150% at 50% 55%);
}

.pk {
  margin-top: var(--s-7);
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: var(--s-5);
}

.panel {
  background: var(--l-surface);
  border: 1px solid color-mix(in oklab, var(--l-ink) 14%, transparent);
  border-radius: 16px;
  padding: var(--s-5);
  display: grid;
  gap: var(--s-4);
  align-content: start;
}

.search {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 48px;
  padding: 0 14px;
  border-radius: 10px;
  border: 1px solid var(--l-sun);
  background: var(--l-bg);
}

.search input {
  all: unset;
  flex: 1;
  align-self: stretch;
  font: 400 16px var(--sans);
  color: var(--l-ink);
}

.search kbd {
  color: var(--l-muted);
  border-color: color-mix(in oklab, var(--l-ink) 22%, transparent);
}

.facets {
  display: flex;
  flex-wrap: wrap;
  gap: var(--s-2);
}

.facet {
  font: 500 13px var(--sans);
  padding: 6px var(--s-3);
  min-height: 32px;
  border-radius: 99px;
  border: 1px solid color-mix(in oklab, var(--l-ink) 18%, transparent);
  background: none;
  color: var(--l-ink);
  cursor: pointer;
}

.facet[aria-pressed='true'] {
  background: var(--l-ink);
  color: var(--l-bg);
  border-color: var(--l-ink);
}

.list {
  display: grid;
  gap: 2px;
  align-content: start;
  min-height: 330px;
}

.mod {
  all: unset;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: 24px minmax(0, 1fr) auto;
  gap: var(--s-3);
  align-items: center;
  min-height: 44px;
  padding: 10px var(--s-3);
  border-radius: 10px;
  cursor: pointer;
  font: 400 15px/1.35 var(--sans);
}

.mod:hover {
  background: color-mix(in oklab, var(--l-ink) 6%, transparent);
}

.mod:focus-visible {
  outline: 2px solid var(--l-sun);
  outline-offset: 1px;
}

.st {
  width: 22px;
  height: 22px;
  border-radius: 6px;
  border: 1px solid color-mix(in oklab, var(--l-ink) 25%, transparent);
  display: grid;
  place-items: center;
  font: 500 14px var(--mono);
}

.mod[data-s='want'] .st {
  background: var(--l-sun);
  border-color: var(--l-sun);
  color: #fff;
}

.mod[data-s='want'] .st::after {
  content: '+';
}

.mod[data-s='avoid'] .st {
  border-color: var(--l-ink);
}

.mod[data-s='avoid'] .st::after {
  content: '−';
}

.mod[data-s='avoid'] .tx {
  text-decoration: line-through;
  color: var(--l-muted);
}

.cat {
  font: 400 13px var(--mono);
  color: var(--l-muted);
}

mark {
  background: none;
  color: inherit;
  font-weight: 500;
  text-decoration: underline;
  text-decoration-color: var(--l-sun);
  text-decoration-thickness: 2px;
  text-underline-offset: 3px;
}

.code {
  font: 500 15px/1.5 var(--mono);
  word-break: break-all;
  padding: var(--s-4);
  min-height: 96px;
  border-radius: 10px;
  background: var(--l-bg);
  border: 1px solid color-mix(in oklab, var(--l-ink) 14%, transparent);
}

.meter {
  height: 6px;
  border-radius: 3px;
  background: color-mix(in oklab, var(--l-ink) 10%, transparent);
  overflow: hidden;
}

.meter i {
  display: block;
  height: 100%;
  background: var(--l-sun);
  transition: width 300ms var(--ease);
}

.count {
  font: 400 13px var(--mono);
  color: var(--l-muted);
}

.copy {
  justify-self: start;
}

.copy:hover {
  text-decoration-color: var(--l-sun);
}

.keys {
  font-size: 14px;
}

@media (max-width: 1023px) {
  .pk {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--s-4);
  }

  .out .keys {
    display: none;
  }

  .list {
    min-height: 0;
  }

  .panel {
    padding: var(--s-4);
    gap: var(--s-3);
  }
}

@media (max-width: 639px) {
  .cat,
  .facets,
  .meter {
    display: none;
  }
}
</style>
