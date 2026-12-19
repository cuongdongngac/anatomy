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
