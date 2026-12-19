<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { withBase, useRoute } from 'vitepress'
import figsData from '../../data/figs.json'

interface FigEntry {
  id: string
  src: string
  caption: string
  page: string
}

const props = defineProps<{
  figs: string
}>()

const route = useRoute()
const isOpen = ref(false)
const activeIdx = ref(0)

const entries = computed<FigEntry[]>(() => {
  const keys = props.figs
    .split(/[\s,;]+/)
    .map((k) => k.trim())
    .filter(Boolean)
  const dict = figsData as Record<string, FigEntry>
  return keys.map((k) => dict[k]).filter(Boolean)
})

const current = computed(() => entries.value[activeIdx.value] || null)

function openModal() {
  if (!entries.value.length) return
  activeIdx.value = 0
  isOpen.value = true
}

function closeModal() {
  isOpen.value = false
}

function jumpToFigure() {
  const item = current.value
  if (!item) return
  closeModal()
  const currentClean = route.path.replace(/\/$/, '').replace(/\.html$/, '')
  const targetClean = item.page.replace(/\/$/, '').replace(/\.html$/, '')
  if (currentClean === targetClean) {
    const el = document.getElementById(item.id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      el.classList.add('fig-highlight')
      setTimeout(() => el.classList.remove('fig-highlight'), 1800)
      return
    }
  }
  window.location.href = `${withBase(item.page)}#${item.id}`
}

function onKeydown(e: KeyboardEvent) {
  if (!isOpen.value) return
  if (e.key === 'Escape') closeModal()
  if (e.key === 'ArrowRight' && entries.value.length > 1) {
    activeIdx.value = (activeIdx.value + 1) % entries.value.length
  }
  if (e.key === 'ArrowLeft' && entries.value.length > 1) {
    activeIdx.value = (activeIdx.value - 1 + entries.value.length) % entries.value.length
  }
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <button
    v-if="entries.length"
    type="button"
    class="fig-ref-btn"
    :title="`Xem nhanh ${current?.caption || 'hình minh họa'}`"
    @click="openModal"
  >
    <slot />
  </button>
  <span v-else class="fig-ref-plain"><slot /></span>

  <Teleport to="body">
    <div
      v-if="isOpen && current"
      class="fig-modal-backdrop"
      role="dialog"
      aria-modal="true"
      @click.self="closeModal"
    >
      <div class="fig-modal-card">
        <div class="fig-modal-header">
          <div class="fig-modal-tabs" v-if="entries.length > 1">
            <button
              v-for="(item, idx) in entries"
              :key="item.id"
              type="button"
              class="fig-modal-tab"
              :class="{ 'is-active': idx === activeIdx }"
              @click="activeIdx = idx"
            >
              Hình {{ item.id.replace(/^fig-/, '').replace(/-/g, '.') }}
            </button>
          </div>
          <div class="fig-modal-title" v-else>
            Hình minh họa
          </div>
          <div class="fig-modal-actions">
            <button type="button" class="fig-modal-jump" @click="jumpToFigure">
              Đi tới hình trong bài ↗
            </button>
            <button type="button" class="fig-modal-close" aria-label="Đóng" @click="closeModal">
              ✕
            </button>
          </div>
        </div>
        <div class="fig-modal-body">
          <img :src="withBase(current.src)" :alt="current.caption" class="fig-modal-img" />
        </div>
        <div class="fig-modal-caption" v-if="current.caption">
          {{ current.caption }}
        </div>
      </div>
    </div>
  </Teleport>
</template>
