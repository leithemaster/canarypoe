<script setup lang="ts">
// CanaryPoE landing page. Design: DESIGN.md at the repo root.
import SiteNav from './components/SiteNav.vue'
import HeroSection from './components/HeroSection.vue'
import CheckSection from './components/CheckSection.vue'
import RegexSection from './components/RegexSection.vue'
import FaqSection from './components/FaqSection.vue'
import SiteFooter from './components/SiteFooter.vue'
</script>

<template>
  <SiteNav />
  <main id="main">
    <HeroSection />
    <CheckSection />
    <RegexSection />
    <FaqSection />
  </main>
  <SiteFooter />
</template>
