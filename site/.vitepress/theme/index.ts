import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import Layout from './Layout.vue'
import ChapterNav from './components/ChapterNav.vue'
import FigRef from './components/FigRef.vue'
import CalloutBox from './components/CalloutBox.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('ChapterNav', ChapterNav)
    app.component('FigRef', FigRef)
    app.component('CalloutBox', CalloutBox)
  }
} satisfies Theme
