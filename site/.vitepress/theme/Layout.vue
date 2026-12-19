<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import DefaultTheme from 'vitepress/theme'
import ChapterNav from './components/ChapterNav.vue'
import PwaInstall from './components/PwaInstall.vue'

const { Layout } = DefaultTheme

const zoomSrc = ref('')
const zoomCaption = ref('')

function handleDocClick(e: MouseEvent) {
  const target = e.target as HTMLElement | null
  if (!target) return
  if (target.tagName === 'IMG' && target.closest('.vp-doc figure')) {
    const img = target as HTMLImageElement
    const fig = target.closest('figure')
    const cap = fig?.querySelector('figcaption')?.textContent?.trim() || img.alt || ''
    zoomSrc.value = img.src
    zoomCaption.value = cap
  }
}

function closeZoom() {
  zoomSrc.value = ''
  zoomCaption.value = ''
}

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && zoomSrc.value) closeZoom()
}

onMounted(() => {
  document.addEventListener('click', handleDocClick)
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleDocClick)
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <Layout>
    <template #nav-bar-content-before>
      <ChapterNav placement="navbar" />
    </template>
    <template #doc-before>
      <ChapterNav placement="inline" />
    </template>
  </Layout>

  <PwaInstall />

  <Teleport to="body">
    <div
      v-if="zoomSrc"
      class="fig-modal-backdrop"
      role="dialog"
      aria-modal="true"
      @click.self="closeZoom"
    >
      <div class="fig-modal-card">
        <div class="fig-modal-header">
          <div class="fig-modal-title">Phóng to hình minh họa</div>
          <div class="fig-modal-actions">
            <button type="button" class="fig-modal-close" aria-label="Đóng" @click="closeZoom">
              ✕
            </button>
          </div>
        </div>
        <div class="fig-modal-body">
          <img :src="zoomSrc" :alt="zoomCaption" class="fig-modal-img" />
        </div>
        <div class="fig-modal-caption" v-if="zoomCaption">
          {{ zoomCaption }}
        </div>
      </div>
    </div>
  </Teleport>
</template>
