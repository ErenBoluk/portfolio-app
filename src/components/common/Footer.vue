<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <footer class="glass-effect py-12 mt-20 border-t border-[#1a1a1a]">
    <div class="container mx-auto px-6">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 class="text-xl font-bold heading-primary mb-4">Portfolio</h3>
          <p class="text-muted">Creating amazing digital experiences with modern web technologies.</p>
        </div>
        
        <div>
          <h4 class="text-lg font-semibold heading-secondary mb-4">Navigation</h4>
          <ul class="space-y-2">
            <li><router-link to="/" class="text-muted hover:text-white transition-colors">Home</router-link></li>
            <li><router-link to="/about" class="text-muted hover:text-white transition-colors">About</router-link></li>
            <li><router-link to="/projects" class="text-muted hover:text-white transition-colors">Projects</router-link></li>
            <li><router-link to="/services" class="text-muted hover:text-white transition-colors">Services</router-link></li>
          </ul>
        </div>
        
        <div>
          <h4 class="text-lg font-semibold heading-secondary mb-4">Contact</h4>
          <ul class="space-y-2 text-muted">
            <li class="flex items-start">
              <ion-icon name="location-outline" class="mt-1 mr-2"></ion-icon>
              <span>123 Developer Street, Tech City</span>
            </li>
            <li class="flex items-center">
              <ion-icon name="call-outline" class="mr-2"></ion-icon>
              <span>+1 (555) 123-4567</span>
            </li>
            <li class="flex items-center">
              <ion-icon name="mail-outline" class="mr-2"></ion-icon>
              <span>contact@example.com</span>
            </li>
          </ul>
        </div>
        
        <div>
          <h4 class="text-lg font-semibold heading-secondary mb-4">Follow Me</h4>
          <div class="flex space-x-4">
            <a href="#" class="w-10 h-10 bg-[#111111] hover:bg-[#1a1a1a] rounded-lg flex items-center justify-center transition-colors border border-[#2d2d2d]">
              <ion-icon name="logo-github"></ion-icon>
            </a>
            <a href="#" class="w-10 h-10 bg-[#111111] hover:bg-[#1a1a1a] rounded-lg flex items-center justify-center transition-colors border border-[#2d2d2d]">
              <ion-icon name="logo-linkedin"></ion-icon>
            </a>
            <a href="#" class="w-10 h-10 bg-[#111111] hover:bg-[#1a1a1a] rounded-lg flex items-center justify-center transition-colors border border-[#2d2d2d]">
              <ion-icon name="logo-twitter"></ion-icon>
            </a>
          </div>
        </div>
      </div>
      
      <div class="border-t border-[#1a1a1a] mt-8 pt-8 text-center text-muted text-sm">
        <p>&copy; {{ new Date().getFullYear() }} My Portfolio. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>