import DefaultTheme from 'vitepress/theme'
import HomeHero from './components/HomeHero.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }: { app: any }) {
    app.component('HomeHero', HomeHero)
  }
}
