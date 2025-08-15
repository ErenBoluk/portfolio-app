<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const { locale, t } = useI18n()

const isDark = ref(false)
const isMobileMenuOpen = ref(false)

const toggleTheme = () => {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark', isDark.value)
  localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
}

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

// Watch for theme changes and apply to document
watch(isDark, (newVal) => {
  document.documentElement.classList.toggle('dark', newVal)
})

onMounted(() => {
  // Check for saved theme preference or respect OS preference
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme) {
    isDark.value = savedTheme === 'dark'
  } else {
    isDark.value = window.matchMedia('(prefers-color-scheme: dark)').matches
  }
  
  // Apply theme to document element
  document.documentElement.classList.toggle('dark', isDark.value)
})
</script>

<template>
  <header class="glass-effect fixed w-full z-50 py-4 px-6 subtle-shadow">
    <div class="container mx-auto flex justify-between items-center">
      <div class="text-2xl font-bold heading-primary">Portfolio</div>
      
      <nav class="hidden md:flex space-x-8">
        <router-link to="/" class="text-muted hover:text-white transition-colors font-medium" active-class="text-white heading-secondary">Home</router-link>
        <router-link to="/about" class="text-muted hover:text-white transition-colors font-medium" active-class="text-white heading-secondary">About</router-link>
        <router-link to="/projects" class="text-muted hover:text-white transition-colors font-medium" active-class="text-white heading-secondary">Projects</router-link>
        <router-link to="/services" class="text-muted hover:text-white transition-colors font-medium" active-class="text-white heading-secondary">Services</router-link>
        <router-link to="/blog" class="text-muted hover:text-white transition-colors font-medium" active-class="text-white heading-secondary">Blog</router-link>
        <router-link to="/contact" class="text-muted hover:text-white transition-colors font-medium" active-class="text-white heading-secondary">Contact</router-link>
      </nav>
      
      <div class="flex items-center space-x-4">
        <!-- Language Switcher -->
        <div class="relative">
          <select 
            v-model="locale" 
            class="bg-[#111111] border border-[#2d2d2d] rounded-md py-1 px-2 text-sm text-[#e2e8f0] focus:outline-none focus:ring-1 focus:ring-[#3a3a3a]"
          >
            <option value="en" class="bg-[#111111]">EN</option>
            <option value="tr" class="bg-[#111111]">TR</option>
            <option value="es" class="bg-[#111111]">ES</option>
          </select>
        </div>
        
        <!-- Theme Toggle -->
        <button 
          @click="toggleTheme" 
          class="p-2 rounded-full bg-[#111111] hover:bg-[#1a1a1a] transition-colors border border-[#2d2d2d]"
          :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
        >
          <ion-icon :name="isDark ? 'sunny-outline' : 'moon-outline'" class="text-xl text-[#e2e8f0]"></ion-icon>
        </button>
        
        <!-- Mobile menu button -->
        <button 
          @click="toggleMobileMenu" 
          class="md:hidden p-2 rounded-md bg-[#111111] border border-[#2d2d2d]"
          aria-label="Toggle menu"
        >
          <ion-icon name="menu-outline" class="text-xl text-[#e2e8f0]"></ion-icon>
        </button>
      </div>
    </div>
    
    <!-- Mobile Menu -->
    <div v-if="isMobileMenuOpen" class="md:hidden mt-4 py-4 px-6 glass-effect rounded-lg">
      <nav class="flex flex-col space-y-4">
        <router-link to="/" @click="closeMobileMenu" class="text-muted hover:text-white transition-colors font-medium" active-class="text-white heading-secondary">Home</router-link>
        <router-link to="/about" @click="closeMobileMenu" class="text-muted hover:text-white transition-colors font-medium" active-class="text-white heading-secondary">About</router-link>
        <router-link to="/projects" @click="closeMobileMenu" class="text-muted hover:text-white transition-colors font-medium" active-class="text-white heading-secondary">Projects</router-link>
        <router-link to="/services" @click="closeMobileMenu" class="text-muted hover:text-white transition-colors font-medium" active-class="text-white heading-secondary">Services</router-link>
        <router-link to="/blog" @click="closeMobileMenu" class="text-muted hover:text-white transition-colors font-medium" active-class="text-white heading-secondary">Blog</router-link>
        <router-link to="/contact" @click="closeMobileMenu" class="text-muted hover:text-white transition-colors font-medium" active-class="text-white heading-secondary">Contact</router-link>
      </nav>
    </div>
  </header>
</template>