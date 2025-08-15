<script setup lang="ts">
import Header from '@/components/common/Header.vue'
import Footer from '@/components/common/Footer.vue'
import { ref, computed } from 'vue'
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
  },
  {
    id: 4,
    title: "Social Media API",
    description: "Backend service for a social networking application",
    category: "backend",
    technologies: ["Node.js", "PostgreSQL", "Redis"],
    image: "https://placehold.co/600x400/f59e0b/ffffff?text=API"
  },
  {
    id: 5,
    title: "Fitness Tracker",
    description: "Mobile application for tracking workouts and nutrition",
    category: "mobile",
    technologies: ["Flutter", "Firebase"],
    image: "https://placehold.co/600x400/ef4444/ffffff?text=Fitness"
  },
  {
    id: 6,
    title: "Content Management System",
    description: "Custom CMS for managing website content",
    category: "web",
    technologies: ["Vue.js", "Laravel", "MySQL"],
    image: "https://placehold.co/600x400/06b6d4/ffffff?text=CMS"
  }
])

const activeFilter = ref('all')
const searchQuery = ref('')

const filteredProjects = computed(() => {
  let result = projects.value
  
  // Apply category filter
  if (activeFilter.value !== 'all') {
    result = result.filter(project => project.category === activeFilter.value)
  }
  
  // Apply search filter
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(project => 
      project.title.toLowerCase().includes(query) || 
      project.description.toLowerCase().includes(query) ||
      project.technologies.some(tech => tech.toLowerCase().includes(query))
    )
  }
  
  return result
})

const filterProjects = (category: string) => {
  activeFilter.value = category
}
</script>

<template>
  <div>
    <Header />
    <main class="pt-24 pb-20">
      <div class="container mx-auto px-6">
        <div class="text-center mb-16">
          <h1 class="text-4xl font-bold mb-4">{{ t('projects.title') }}</h1>
          <p class="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Explore my portfolio of projects and see what I've been working on
          </p>
        </div>
        
        <!-- Filters and Search -->
        <div class="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          <div class="flex flex-wrap gap-2">
            <button 
              @click="filterProjects('all')" 
              :class="['px-4 py-2 rounded-lg transition-colors', activeFilter === 'all' ? 'bg-primary-600 text-white' : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600']"
            >
              {{ t('projects.all') }}
            </button>
            <button 
              @click="filterProjects('web')" 
              :class="['px-4 py-2 rounded-lg transition-colors', activeFilter === 'web' ? 'bg-primary-600 text-white' : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600']"
            >
              {{ t('projects.web') }}
            </button>
            <button 
              @click="filterProjects('mobile')" 
              :class="['px-4 py-2 rounded-lg transition-colors', activeFilter === 'mobile' ? 'bg-primary-600 text-white' : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600']"
            >
              {{ t('projects.mobile') }}
            </button>
            <button 
              @click="filterProjects('backend')" 
              :class="['px-4 py-2 rounded-lg transition-colors', activeFilter === 'backend' ? 'bg-primary-600 text-white' : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600']"
            >
              {{ t('projects.backend') }}
            </button>
          </div>
          
          <div class="relative w-full md:w-auto">
            <input 
              v-model="searchQuery"
              type="text" 
              :placeholder="t('projects.search')" 
              class="w-full md:w-64 pl-10 pr-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
            <ion-icon name="search-outline" class="absolute left-3 top-2.5 text-gray-400"></ion-icon>
          </div>
        </div>
        
        <!-- Projects Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div 
            v-for="project in filteredProjects" 
            :key="project.id" 
            class="project-card bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg transition-all duration-300"
          >
            <div class="h-48 bg-gray-200 border-2 border-dashed"></div>
            <div class="p-6">
              <div class="flex justify-between items-start mb-4">
                <h3 class="text-xl font-bold">{{ project.title }}</h3>
                <span class="text-xs bg-primary-100 dark:bg-primary-900/30 text-primary-800 dark:text-primary-200 px-2 py-1 rounded capitalize">
                  {{ project.category }}
                </span>
              </div>
              <p class="text-gray-600 dark:text-gray-300 mb-4">{{ project.description }}</p>
              <div class="flex flex-wrap gap-2 mb-6">
                <span 
                  v-for="tech in project.technologies" 
                  :key="tech" 
                  class="text-xs bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-2 py-1 rounded"
                >
                  {{ tech }}
                </span>
              </div>
              <div class="flex justify-between">
                <a 
                  href="#" 
                  class="text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300 font-medium flex items-center"
                >
                  GitHub
                  <ion-icon name="logo-github" class="ml-2"></ion-icon>
                </a>
                <a 
                  href="#" 
                  class="text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300 font-medium flex items-center"
                >
                  Demo
                  <ion-icon name="open-outline" class="ml-2"></ion-icon>
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <!-- No projects message -->
        <div v-if="filteredProjects.length === 0" class="text-center py-20">
          <ion-icon name="folder-open-outline" class="text-5xl text-gray-400 mb-4"></ion-icon>
          <h3 class="text-2xl font-bold mb-2">No projects found</h3>
          <p class="text-gray-600 dark:text-gray-300">Try adjusting your search or filter criteria</p>
        </div>
      </div>
    </main>
    <Footer />
  </div>
</template>