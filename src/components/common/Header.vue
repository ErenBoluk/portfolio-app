<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'

const { locale } = useI18n()
const route = useRoute()

const isDark = ref(false)
const isMobileMenuOpen = ref(false)

const toggleTheme = () => {
  isDark.value = !isDark.value
  document.body.classList.toggle('dark', isDark.value)
  localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
}

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

onMounted(() => {
  // Check for saved theme preference or respect OS preference
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme) {
    isDark.value = savedTheme === 'dark'
  } else {
    isDark.value = window.matchMedia('(prefers-color-scheme: dark)').matches
  }
  
  document.body.classList.toggle('dark', isDark.value)
})
</script>

<template>
  <header class="glass-effect fixed w-full z-50 py-4 px-6 shadow-md transition-all duration-300">
    <div class="container mx-auto flex justify-between items-center">
      <div class="text-2xl font-bold text-primary-600 dark:text-primary-400">Portfolio</div>
      
      <nav class="hidden md:flex space-x-8">
        <router-link to="/" class="hover:text-primary-600 dark:hover:text-primary-400 transition-colors" active-class="text-primary-600 dark:text-primary-400 font-medium">Home</router-link>
        <router-link to="/about" class="hover:text-primary-600 dark:hover:text-primary-400 transition-colors" active-class="text-primary-600 dark:text-primary-400 font-medium">About</router-link>
        <router-link to="/projects" class="hover:text-primary-600 dark:hover:text-primary-400 transition-colors" active-class="text-primary-600 dark:text-primary-400 font-medium">Projects</router-link>
        <router-link to="/services" class="hover:text-primary-600 dark:hover:text-primary-400 transition-colors" active-class="text-primary-600 dark:text-primary-400 font-medium">Services</router-link>
        <router-link to="/blog" class="hover:text-primary-600 dark:hover:text-primary-400 transition-colors" active-class="text-primary-600 dark:text-primary-400 font-medium">Blog</router-link>
        <router-link to="/contact" class="hover:text-primary-600 dark:hover:text-primary-400 transition-colors" active-class="text-primary-600 dark:text-primary-400 font-medium">Contact</router-link>
      </nav>
      
      <div class="flex items-center space-x-4">
        <!-- Language Switcher -->
        <div class="relative">
          <select 
            v-model="locale" 
            class="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md py-1 px-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="en">EN</option>
            <option value="tr">TR</option>
            <option value="es">ES</option>
          </select>
        </div>
        
        <!-- Theme Toggle -->
        <button 
          @click="toggleTheme" 
          class="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
        >
          <ion-icon :name="isDark ? 'sunny-outline' : 'moon-outline'" class="text-xl"></ion-icon>
        </button>
        
        <!-- Mobile menu button -->
        <button 
          @click="toggleMobileMenu" 
          class="md:hidden p-2 rounded-md bg-gray-200 dark:bg-gray-700"
          aria-label="Toggle menu"
        >
          <ion-icon name="menu-outline" class="text-xl"></ion-icon>
        </button>
      </div>
    </div>
    
    <!-- Mobile Menu -->
    <div v-if="isMobileMenuOpen" class="md:hidden mt-4 py-4 px-6 glass-effect rounded-lg">
      <nav class="flex flex-col space-y-4">
        <router-link to="/" @click="closeMobileMenu" class="hover:text-primary-600 dark:hover:text-primary-400 transition-colors" active-class="text-primary-600 dark:text-primary-400 font-medium">Home</router-link>
        <router-link to="/about" @click="closeMobileMenu" class="hover:text-primary-600 dark:hover:text-primary-400 transition-colors" active-class="text-primary-600 dark:text-primary-400 font-medium">About</router-link>
        <router-link to="/projects" @click="closeMobileMenu" class="hover:text-primary-600 dark:hover:text-primary-400 transition-colors" active-class="text-primary-600 dark:text-primary-400 font-medium">Projects</router-link>
        <router-link to="/services" @click="closeMobileMenu" class="hover:text-primary-600 dark:hover:text-primary-400 transition-colors" active-class="text-primary-600 dark:text-primary-400 font-medium">Services</router-link>
        <router-link to="/blog" @click="closeMobileMenu" class="hover:text-primary-600 dark:hover:text-primary-400 transition-colors" active-class="text-primary-600 dark:text-primary-400 font-medium">Blog</router-link>
        <router-link to="/contact" @click="closeMobileMenu" class="hover:text-primary-600 dark:hover:text-primary-400 transition-colors" active-class="text-primary-600 dark:text-primary-400 font-medium">Contact</router-link>
      </nav>
    </div>
  </header>
</template>