<script setup lang="ts">
const props = withDefaults(defineProps<{
  type?: 'objectives' | 'clinical' | 'note' | 'answer'
  title?: string
}>(), {
  type: 'note',
  title: ''
})

const defaultTitles: Record<string, string> = {
  objectives: 'Mục tiêu học tập',
  clinical: 'Liên hệ lâm sàng',
  note: 'Ghi chú',
  answer: 'Đáp án & Giải thích'
}

const badgeText = props.title || defaultTitles[props.type] || 'Ghi chú'
</script>

<template>
  <aside class="callout-box" :class="`callout-box--${type}`">
    <div class="callout-box__header">
      <span class="callout-box__badge">{{ badgeText }}</span>
    </div>
    <div class="callout-box__content">
      <slot />
    </div>
  </aside>
</template>
