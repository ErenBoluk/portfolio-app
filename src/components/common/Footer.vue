<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <footer class="bg-gray-800 text-white py-12">
    <div class="container mx-auto px-6">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 class="text-xl font-bold mb-4">Portfolio</h3>
          <p class="text-gray-400">Creating amazing digital experiences with modern web technologies.</p>
        </div>
        
        <div>
          <h4 class="text-lg font-semibold mb-4">Navigation</h4>
          <ul class="space-y-2">
            <li><router-link to="/" class="text-gray-400 hover:text-white transition-colors">{{ t('nav.home') }}</router-link></li>
            <li><router-link to="/about" class="text-gray-400 hover:text-white transition-colors">{{ t('nav.about') }}</router-link></li>
            <li><router-link to="/projects" class="text-gray-400 hover:text-white transition-colors">{{ t('nav.projects') }}</router-link></li>
            <li><router-link to="/services" class="text-gray-400 hover:text-white transition-colors">{{ t('nav.services') }}</router-link></li>
          </ul>
        </div>
        
        <div>
          <h4 class="text-lg font-semibold mb-4">{{ t('nav.contact') }}</h4>
          <ul class="space-y-2 text-gray-400">
            <li class="flex items-start">
              <ion-icon name="location-outline" class="mt-1 mr-2"></ion-icon>
              <span>{{ t('contact.address') }}</span>
            </li>
            <li class="flex items-center">
              <ion-icon name="call-outline" class="mr-2"></ion-icon>
              <span>{{ t('contact.phone') }}</span>
            </li>
            <li class="flex items-center">
              <ion-icon name="mail-outline" class="mr-2"></ion-icon>
              <span>{{ t('contact.emailLabel') }}</span>
            </li>
          </ul>
        </div>
        
        <div>
          <h4 class="text-lg font-semibold mb-4">{{ t('contact.social') }}</h4>
          <div class="flex space-x-4">
            <a href="#" class="bg-gray-700 hover:bg-primary-600 w-10 h-10 rounded-full flex items-center justify-center transition-colors">
              <ion-icon name="logo-github"></ion-icon>
            </a>
            <a href="#" class="bg-gray-700 hover:bg-primary-600 w-10 h-10 rounded-full flex items-center justify-center transition-colors">
              <ion-icon name="logo-linkedin"></ion-icon>
            </a>
            <a href="#" class="bg-gray-700 hover:bg-primary-600 w-10 h-10 rounded-full flex items-center justify-center transition-colors">
              <ion-icon name="logo-twitter"></ion-icon>
            </a>
          </div>
        </div>
      </div>
      
      <div class="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
        <p>&copy; {{ new Date().getFullYear() }} My Portfolio. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>