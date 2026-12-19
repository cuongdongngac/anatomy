import { defineConfig } from 'vitepress'
import { CHAPTERS } from './data/chapters'

const sidebar: Record<string, { text: string; items: { text: string; link: string }[] }[]> = {}
for (const ch of CHAPTERS) {
  sidebar[`/${ch.id}/`] = [
    {
      text: ch.title,
      items: ch.items.map((it) => ({ text: it.text, link: it.link }))
    }
  ]
}

export default defineConfig({
  lang: 'vi-VN',
  title: 'Giải Phẫu Người',
  description: 'Giáo trình Giải phẫu Người — Bộ môn Giải phẫu, Trường Đại học Y Hà Nội (NXB Y học, 2006)',
  cleanUrls: true,
  lastUpdated: false,
  head: [
    ['link', { rel: 'manifest', href: '/manifest.webmanifest' }],
    ['meta', { name: 'theme-color', content: '#0f62fe' }],
    ['meta', { name: 'mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'default' }],
    ['meta', { name: 'apple-mobile-web-app-title', content: 'Giải Phẫu' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/icons/icon-192.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/icons/apple-touch-icon.png' }]
  ],
  themeConfig: {
    siteTitle: 'Giải Phẫu Người',
    nav: [
      { text: 'Mục lục', link: '/' }
    ],
    sidebar,
    outline: {
      level: [2, 3],
      label: 'Mục lục bài học'
    },
    docFooter: {
      prev: 'Bài trước',
      next: 'Bài tiếp theo'
    },
    sidebarMenuLabel: 'Danh mục bài học',
    returnToTopLabel: 'Lên đầu trang',
    darkModeSwitchLabel: 'Giao diện',
    lightModeSwitchTitle: 'Chuyển sang giao diện sáng',
    darkModeSwitchTitle: 'Chuyển sang giao diện tối',
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: 'Tìm kiếm',
            buttonAriaLabel: 'Tìm kiếm nội dung sách'
          },
          modal: {
            displayDetails: 'Hiển thị chi tiết',
            resetButtonTitle: 'Xóa tìm kiếm',
            backButtonTitle: 'Đóng tìm kiếm',
            noResultsText: 'Không tìm thấy kết quả phù hợp',
            footer: {
              selectText: 'Chọn',
              navigateText: 'Di chuyển',
              closeText: 'Đóng'
            }
          }
        }
      }
    }
  }
})
