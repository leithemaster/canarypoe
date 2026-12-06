<script setup lang="ts">
// The CanaryPoE mark: a sun rising over the water, its bite forming the C,
// and a bird that has already flown clear. Keep in step with public/favicon.svg.
import { useId } from 'vue'

const id = useId()
</script>

<template>
  <svg class="logo-mark" viewBox="-3 -3 70 70" aria-hidden="true">
    <mask :id="`${id}-m`">
      <rect x="-4" y="-4" width="72" height="72" fill="#fff" />
      <circle cx="45.5" cy="27" r="11.5" fill="#000" />
    </mask>
    <clipPath :id="`${id}-c`">
      <rect x="-4" y="-4" width="72" height="50" />
    </clipPath>
    <g :clip-path="`url(#${id}-c)`">
      <circle cx="30" cy="34" r="21" fill="var(--sun)" :mask="`url(#${id}-m)`" />
    </g>
    <path
      d="M4 50H60M14 55.5H46M22 61H38"
      fill="none"
      stroke="var(--sun)"
      stroke-linecap="round"
      stroke-width="3"
    />
    <g transform="translate(12 -19.5) scale(.8)">
      <path
        d="M35 36q5.5-8 11-1.5Q50.5 27 58 28"
        fill="none"
        stroke="var(--bird)"
        stroke-width="4.75"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </g>
  </svg>
</template>

<style scoped>
.logo-mark {
  flex: none;
  width: 26px;
  height: 26px;
}
</style>
