<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

const DISMISS_KEY = 'gpn-pwa-dismissed-at'
const DISMISS_DAYS = 7

const deferredPrompt = ref<BeforeInstallPromptEvent | null>(null)
const isStandalone = ref(false)
const isIos = ref(false)
const dismissed = ref(false)
const showIosSheet = ref(false)
const updateReady = ref(false)
let registration: ServiceWorkerRegistration | null = null

function detectPlatform() {
  const ua = navigator.userAgent || ''
  const iosUA = /iphone|ipad|ipod/i.test(ua)
  const iPadDesktopUA =
    /macintosh/i.test(ua) && typeof document !== 'undefined' &&
    'ontouchend' in document && navigator.maxTouchPoints > 1
  isIos.value = iosUA || iPadDesktopUA
  const standalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    (navigator as unknown as { standalone?: boolean }).standalone === true
  isStandalone.value = standalone
}

function wasRecentlyDismissed() {
  try {
    const raw = localStorage.getItem(DISMISS_KEY)
    if (!raw) return false
    const elapsed = Date.now() - Number(raw)
    return elapsed < DISMISS_DAYS * 24 * 3600 * 1000
  } catch {
    return false
  }
}

function onBeforeInstallPrompt(e: Event) {
  e.preventDefault()
  deferredPrompt.value = e as BeforeInstallPromptEvent
}

function onAppInstalled() {
  deferredPrompt.value = null
  dismissed.value = true
  isStandalone.value = true
}

async function installApp() {
  if (deferredPrompt.value) {
    const evt = deferredPrompt.value
    deferredPrompt.value = null
    await evt.prompt()
    const { outcome } = await evt.userChoice
    if (outcome === 'dismissed') dismiss()
    return
  }
  if (isIos.value) showIosSheet.value = true
}

function dismiss() {
  dismissed.value = true
  showIosSheet.value = false
  try {
    localStorage.setItem(DISMISS_KEY, String(Date.now()))
  } catch {
    /* bỏ qua khi trình duyệt chặn storage */
  }
}

function trackUpdates(reg: ServiceWorkerRegistration) {
  registration = reg
  if (reg.waiting) {
    updateReady.value = true
    return
  }
  reg.addEventListener('updatefound', () => {
    const worker = reg.installing
    if (!worker) return
    worker.addEventListener('statechange', () => {
      if (worker.state === 'installed' && navigator.serviceWorker.controller) {
        updateReady.value = true
      }
    })
  })
}

function reloadApp() {
  updateReady.value = false
  if (registration?.waiting) {
    registration.waiting.postMessage('SKIP_WAITING')
  } else {
    window.location.reload()
  }
}

function onControllerChange() {
  window.location.reload()
}

onMounted(() => {
  detectPlatform()
  dismissed.value = wasRecentlyDismissed()
  window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt)
  window.addEventListener('appinstalled', onAppInstalled)

  if (import.meta.env.PROD && 'serviceWorker' in navigator) {
    navigator.serviceWorker
      .register('/sw.js')
      .then(trackUpdates)
      .catch(() => undefined)
    navigator.serviceWorker.addEventListener('controllerchange', onControllerChange)
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt)
  window.removeEventListener('appinstalled', onAppInstalled)
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.removeEventListener('controllerchange', onControllerChange)
  }
})
</script>

<template>
  <div v-if="!isStandalone && !dismissed && (deferredPrompt || isIos)" class="pwa-install">
    <button type="button" class="pwa-install__fab" aria-label="Cài đặt ứng dụng" @click="installApp">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 3v12" />
        <path d="m7 10 5 5 5-5" />
        <path d="M4 21h16" />
      </svg>
      <span>Cài đặt app</span>
    </button>
    <button type="button" class="pwa-install__close" aria-label="Ẩn nút cài đặt" @click="dismiss">
      ✕
    </button>
  </div>

  <Teleport to="body">
    <div v-if="showIosSheet" class="pwa-sheet-backdrop" @click.self="showIosSheet = false">
      <div class="pwa-sheet" role="dialog" aria-modal="true" aria-label="Hướng dẫn cài đặt">
        <div class="pwa-sheet__header">
          <strong>Cài app Giải Phẫu về iPhone/iPad</strong>
          <button type="button" class="pwa-sheet__close" aria-label="Đóng" @click="showIosSheet = false">
            ✕
          </button>
        </div>
        <ol class="pwa-sheet__steps">
          <li>Nhấn nút <strong>Chia sẻ</strong> trên thanh công cụ Safari.</li>
          <li>Cuộn xuống, chọn <strong>Thêm vào Màn hình chính</strong>.</li>
          <li>Nhấn <strong>Thêm</strong> để hoàn tất.</li>
        </ol>
        <p class="pwa-sheet__note">Sau khi cài, bạn mở sách ngay từ màn hình chính và đọc được cả khi mất mạng.</p>
      </div>
    </div>

    <div v-if="updateReady" class="pwa-update" role="status">
      <span>Đã có nội dung mới.</span>
      <button type="button" @click="reloadApp">Tải lại</button>
    </div>
  </Teleport>
</template>
