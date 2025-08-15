<script setup lang="ts">
import Header from '@/components/common/Header.vue'
import Footer from '@/components/common/Footer.vue'
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

// Mock data
const projects = ref([
  {
    id: 1,
    title: "E-commerce Platform",
    description: "A full-featured online shopping platform with payment integration",
    category: "web",
    technologies: ["Vue.js", "Node.js", "MongoDB"],
    image: "https://placehold.co/600x400/3b82f6/ffffff?text=E-commerce"
  },
  {
    id: 2,
    title: "Task Management App",
    description: "A productivity app for teams to manage projects and tasks",
    category: "mobile",
    technologies: ["React Native", "Firebase"],
    image: "https://placehold.co/600x400/10b981/ffffff?text=Task+App"
  },
  {
    id: 3,
    title: "Analytics Dashboard",
    description: "Real-time data visualization dashboard for business metrics",
    category: "web",
    technologies: ["React", "D3.js", "Express"],
    image: "https://placehold.co/600x400/8b5cf6/ffffff?text=Analytics"
  }
])
</script>

<template>
  <div>
    <Header />
    <main class="pt-20">
      <!-- Hero Section -->
      <section class="min-h-screen flex items-center">
        <div class="container mx-auto px-6 py-20">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div class="fade-in">
              <h1 class="text-4xl md:text-6xl font-bold mb-6">
                {{ t('hero.title') }}
              </h1>
              <p class="text-xl text-gray-600 dark:text-gray-300 mb-8">
                {{ t('hero.subtitle') }}
              </p>
              <div class="flex flex-wrap gap-4">
                <router-link 
                  to="/contact" 
                  class="bg-primary-600 hover:bg-primary-700 text-white font-medium py-3 px-8 rounded-lg transition-colors duration-300 transform hover:-translate-y-1"
                >
                  {{ t('hero.cta') }}
                </router-link>
                <router-link 
                  to="/projects" 
                  class="bg-white dark:bg-gray-800 border border-primary-600 text-primary-600 dark:text-primary-400 hover:bg-primary-50 dark:hover:bg-gray-700 font-medium py-3 px-8 rounded-lg transition-colors duration-300"
                >
                  {{ t('nav.projects') }}
                </router-link>
              </div>
            </div>
            <div class="fade-in">
              <div class="relative">
                <div class="bg-gray-200 border-2 border-dashed rounded-xl w-full h-96" />
                <div class="absolute -bottom-6 -right-6 bg-primary-600 w-32 h-32 rounded-lg"></div>
                <div class="absolute -top-6 -left-6 bg-gray-800 dark:bg-gray-700 w-24 h-24 rounded-lg"></div>
              </div>
            </div>
          </div>
          
          <div class="mt-20 text-center">
            <p class="text-gray-600 dark:text-gray-400 mb-4">{{ t('hero.scroll') }}</p>
            <div class="scroll-indicator flex justify-center">
              <ion-icon name="chevron-down-outline" class="text-3xl animate-bounce"></ion-icon>
            </div>
          </div>
        </div>
      </section>
      
      <!-- About Preview -->
      <section class="py-20 bg-gray-100 dark:bg-gray-800">
        <div class="container mx-auto px-6">
          <div class="text-center mb-16">
            <h2 class="text-3xl font-bold mb-4">{{ t('about.title') }}</h2>
            <p class="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Get to know me better and discover my skills and experience
            </p>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <div class="bg-gray-200 border-2 border-dashed rounded-xl w-full h-96" />
            </div>
            <div>
              <h3 class="text-2xl font-bold mb-4">John Doe</h3>
              <p class="text-gray-600 dark:text-gray-300 mb-6">
                {{ t('about.bio') }}
              </p>
              <router-link 
                to="/about" 
                class="inline-flex items-center text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300 font-medium"
              >
                {{ t('nav.about') }} me
                <ion-icon name="arrow-forward-outline" class="ml-2"></ion-icon>
              </router-link>
            </div>
          </div>
        </div>
      </section>
      
      <!-- Projects Preview -->
      <section class="py-20">
        <div class="container mx-auto px-6">
          <div class="text-center mb-16">
            <h2 class="text-3xl font-bold mb-4">{{ t('projects.title') }}</h2>
            <p class="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Check out some of my recent projects and see what I've been working on
            </p>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div v-for="project in projects" :key="project.id" class="project-card bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg transition-all duration-300">
              <div class="h-48 bg-gray-200 border-2 border-dashed"></div>
              <div class="p-6">
                <h3 class="text-xl font-bold mb-2">{{ project.title }}</h3>
                <p class="text-gray-600 dark:text-gray-300 mb-4">{{ project.description }}</p>
                <router-link 
                  :to="'/projects/' + project.id" 
                  class="text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300 font-medium flex items-center"
                >
                  {{ t('projects.view') }}
                  <ion-icon name="arrow-forward-outline" class="ml-2"></ion-icon>
                </router-link>
              </div>
            </div>
          </div>
          
          <div class="text-center mt-12">
            <router-link 
              to="/projects" 
              class="inline-block bg-primary-600 hover:bg-primary-700 text-white font-medium py-3 px-8 rounded-lg transition-colors"
            >
              {{ t('nav.projects') }}
            </router-link>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
</template>