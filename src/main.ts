import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

// Import translations
import en from './locales/en.json'
import tr from './locales/tr.json'
import es from './locales/es.json'

// Create i18n instance
import { createI18n } from 'vue-i18n'

const i18n = createI18n({
  legacy: false, // Set to false to use Composition API
  locale: 'en',
  fallbackLocale: 'en',
  messages: {
    en,
    tr,
    es
  }
})

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(i18n)

app.mount('#app')