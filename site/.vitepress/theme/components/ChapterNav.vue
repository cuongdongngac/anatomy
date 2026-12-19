<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount, nextTick, watch } from 'vue'
import { useRoute, withBase } from 'vitepress'
import { CHAPTERS } from '../../data/chapters'

const props = defineProps<{
  placement?: 'navbar' | 'inline'
}>()

const route = useRoute()
const scrollerRef = ref<HTMLElement | null>(null)
const canLeft = ref(false)
const canRight = ref(false)

const activeChapterId = computed(() => {
  const path = route.path
  const m = path.match(/\/(ch\d{2})\//)
  return m ? m[1] : ''
})

function updateArrows() {
  const el = scrollerRef.value
  if (!el) return
  canLeft.value = el.scrollLeft > 4
  canRight.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 4
}

function scrollByStep(dir: -1 | 1) {
  const el = scrollerRef.value
  if (!el) return
  el.scrollBy({ left: dir * Math.max(180, el.clientWidth * 0.55), behavior: 'smooth' })
}

function scrollActiveIntoView() {
  nextTick(() => {
    const el = scrollerRef.value
    if (!el) return
    const active = el.querySelector('.chapter-pill.is-active') as HTMLElement | null
    if (active) {
      active.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
    }
    setTimeout(updateArrows, 220)
  })
}

let ro: ResizeObserver | null = null

onMounted(() => {
  updateArrows()
  scrollActiveIntoView()
  if (scrollerRef.value && typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(updateArrows)
    ro.observe(scrollerRef.value)
  }
  window.addEventListener('resize', updateArrows)
})

onBeforeUnmount(() => {
  ro?.disconnect()
  window.removeEventListener('resize', updateArrows)
})

watch(() => route.path, () => {
  scrollActiveIntoView()
})
</script>

<template>
  <nav
    class="chapter-nav"
    :class="placement === 'inline' ? 'chapter-nav--inline' : 'chapter-nav--navbar'"
    aria-label="Điều hướng chương"
  >
    <button
      type="button"
      class="chapter-nav__arrow"
      :class="{ 'is-disabled': !canLeft }"
      :disabled="!canLeft"
      aria-label="Cuộn sang trái"
      @click="scrollByStep(-1)"
    >
      ‹
    </button>

    <div
      ref="scrollerRef"
      class="chapter-nav__scroller"
      @scroll.passive="updateArrows"
    >
      <a
        v-for="ch in CHAPTERS"
        :key="ch.id"
        :href="withBase(ch.firstLink)"
        class="chapter-pill"
        :class="{ 'is-active': activeChapterId === ch.id }"
        :title="ch.title"
      >
        {{ ch.shortLabel }}
      </a>
    </div>

    <button
      type="button"
      class="chapter-nav__arrow"
      :class="{ 'is-disabled': !canRight }"
      :disabled="!canRight"
      aria-label="Cuộn sang phải"
      @click="scrollByStep(1)"
    >
      ›
    </button>
  </nav>
</template>
