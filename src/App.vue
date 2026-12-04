<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { listen } from "@tauri-apps/api/event";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { openUrl } from "@tauri-apps/plugin-opener";
import { parseItem, type ParsedItem } from "./parser/item";
import { getLeagues, priceCheck, type League, type SearchResult } from "./trade/api";

const win = getCurrentWindow();

const leagues = ref<League[]>([]);
const league = ref(localStorage.getItem("league") ?? "Standard");
const item = ref<ParsedItem | null>(null);
const result = ref<SearchResult | null>(null);
const error = ref<string | null>(null);
const loading = ref(false);

function setLeague(id: string) {
  league.value = id;
  localStorage.setItem("league", id);
  if (item.value) run(item.value);
}

async function run(parsed: ParsedItem) {
  loading.value = true;
  error.value = null;
  result.value = null;
  try {
    result.value = await priceCheck(parsed, league.value);
  } catch (e) {
    error.value = (e as Error).message ?? String(e);
  } finally {
    loading.value = false;
  }
}

const title = computed(() =>
  item.value ? [item.value.name, item.value.baseType].filter(Boolean).join(" · ") : "",
);

function age(iso: string) {
  const mins = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (mins < 60) return `${mins}m`;
  if (mins < 60 * 24) return `${Math.round(mins / 60)}h`;
  return `${Math.round(mins / 1440)}d`;
}

function hide() {
  win.hide();
}

onMounted(async () => {
  await listen<string>("price-check", (e) => {
    const parsed = parseItem(e.payload);
    item.value = parsed;
    if (parsed) run(parsed);
    else error.value = "Couldn't read that item.";
  });
  await win.onFocusChanged(({ payload: focused }) => {
    if (!focused) hide();
  });
  window.addEventListener("keydown", (e) => e.key === "Escape" && hide());

  try {
    leagues.value = await getLeagues();
  } catch {
    /* league list is optional; keep the saved one */
  }
});
</script>

<template>
  <main class="panel">
    <header>
      <span class="brand">CanaryPoE</span>
      <select :value="league" @change="setLeague(($event.target as HTMLSelectElement).value)">
        <option v-if="!leagues.some((l) => l.id === league)" :value="league">{{ league }}</option>
        <option v-for="l in leagues" :key="l.id" :value="l.id">{{ l.text }}</option>
      </select>
    </header>

    <p v-if="!item && !error" class="hint">Hover an item in game and press <kbd>Ctrl</kbd>+<kbd>D</kbd>.</p>

    <section v-if="item" class="item" :class="item.rarity.toLowerCase()">
      <div class="name">{{ title }}</div>
      <div class="meta">
        {{ item.itemClass }}
        <span v-if="item.itemLevel"> · ilvl {{ item.itemLevel }}</span>
        <span v-if="item.corrupted" class="corrupted"> · Corrupted</span>
      </div>
    </section>

    <p v-if="loading" class="hint">Checking prices…</p>
    <p v-if="error" class="error">{{ error }}</p>

    <template v-if="result">
      <p v-if="!result.listings.length" class="hint">No online listings.</p>
      <table v-else>
        <tbody>
          <tr v-for="l in result.listings" :key="l.id">
            <td class="price">{{ l.amount }} <span class="cur">{{ l.currency }}</span></td>
            <td class="age">{{ age(l.indexed) }}</td>
            <td class="acct" :class="{ online: l.online }">{{ l.account }}</td>
          </tr>
        </tbody>
      </table>
      <footer>
        {{ result.total }} listed ·
        <a href="#" @click.prevent="openUrl(result.url)">open trade site</a>
      </footer>
    </template>
  </main>
</template>

<style>
:root {
  font-family: "Segoe UI", system-ui, sans-serif;
  font-size: 13px;
  color: #e6e1d6;
  background: transparent;
}
html, body { margin: 0; background: transparent; overflow: hidden; }

.panel {
  margin: 6px;
  padding: 10px 12px;
  background: rgba(18, 16, 14, 0.94);
  border: 1px solid #4a3f2f;
  border-radius: 6px;
  max-height: calc(100vh - 36px);
  overflow-y: auto;
}
header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
.brand { color: #f2c94c; font-weight: 600; letter-spacing: 0.03em; }
select { background: #26221d; color: inherit; border: 1px solid #4a3f2f; border-radius: 4px; padding: 2px 4px; }

.item { padding: 6px 0 8px; border-bottom: 1px solid #332c22; margin-bottom: 6px; }
.item .name { font-size: 15px; font-weight: 600; }
.item.unique .name { color: #af6025; }
.item.rare .name { color: #ffff77; }
.item.magic .name { color: #8888ff; }
.item.currency .name { color: #aa9e82; }
.meta { color: #8f877a; font-size: 12px; }
.corrupted { color: #d20000; }

table { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; }
td { padding: 3px 2px; border-bottom: 1px solid #241f19; }
.price { font-weight: 600; white-space: nowrap; }
.cur { color: #8f877a; font-weight: 400; }
.age { color: #8f877a; text-align: right; width: 3em; }
.acct { color: #6d665b; text-align: right; overflow: hidden; text-overflow: ellipsis; max-width: 140px; white-space: nowrap; }
.acct.online { color: #7fbf7f; }

.hint { color: #8f877a; }
.error { color: #ff7b6b; }
footer { margin-top: 8px; color: #8f877a; font-size: 12px; }
a { color: #f2c94c; }
kbd { background: #26221d; border: 1px solid #4a3f2f; border-radius: 3px; padding: 0 4px; }
</style>
