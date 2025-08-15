<script setup lang="ts">
import Header from '@/components/common/Header.vue'
import Footer from '@/components/common/Footer.vue'
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

// Mock data
const blogPosts = ref([
  {
    id: 1,
    title: "Understanding Vue 3 Composition API",
    excerpt: "A deep dive into the new Composition API in Vue 3 and how it changes component structure...",
    category: "Vue.js",
    date: "2023-05-15",
    readTime: "5 min read"
  },
  {
    id: 2,
    title: "Building Accessible Web Applications",
    excerpt: "Key principles and techniques for creating web applications that are accessible to all users...",
    category: "Accessibility",
    date: "2023-04-22",
    readTime: "8 min read"
  },
  {
    id: 3,
    title: "Optimizing Performance in React Apps",
    excerpt: "Practical tips and techniques to improve the performance of your React applications...",
    category: "React",
    date: "2023-03-10",
    readTime: "6 min read"
  }
])

const activeFilter = ref('all')
const searchQuery = ref('')

const filteredPosts = computed(() => {
  let result = blogPosts.value
  
  // Apply category filter
  if (activeFilter.value !== 'all') {
    result = result.filter(post => post.category === activeFilter.value)
  }
  
  // Apply search filter
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(post => 
      post.title.toLowerCase().includes(query) || 
      post.excerpt.toLowerCase().includes(query) ||
      post.category.toLowerCase().includes(query)
    )
  }
  
  return result
})

const filterPosts = (category: string) => {
  activeFilter.value = category
}
</script>

<template>
  <div>
    <Header />
    <main class="pt-24 pb-20">
      <div class="container mx-auto px-6">
        <div class="text-center mb-16">
          <h1 class="text-4xl font-bold mb-4">{{ t('blog.title') }}</h1>
          <p class="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Thoughts, stories and ideas about web development and technology
          </p>
        </div>
        
        <!-- Search and Filter -->
        <div class="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          <div class="relative w-full md:w-auto">
            <input 
              v-model="searchQuery"
              type="text" 
              :placeholder="t('blog.search')" 
              class="w-full md:w-80 pl-10 pr-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
            <ion-icon name="search-outline" class="absolute left-3 top-2.5 text-gray-400"></ion-icon>
          </div>
          
          <div class="flex flex-wrap gap-2">
            <button 
              @click="filterPosts('all')" 
              :class="['px-4 py-2 rounded-lg transition-colors', activeFilter === 'all' ? 'bg-primary-600 text-white' : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600']"
            >
              {{ t('blog.all') }}
            </button>
            <button 
              @click="filterPosts('Vue.js')" 
              :class="['px-4 py-2 rounded-lg transition-colors', activeFilter === 'Vue.js' ? 'bg-primary-600 text-white' : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600']"
            >
              Vue.js
            </button>
            <button 
              @click="filterPosts('React')" 
              :class="['px-4 py-2 rounded-lg transition-colors', activeFilter === 'React' ? 'bg-primary-600 text-white' : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600']"
            >
              React
            </button>
            <button 
              @click="filterPosts('Accessibility')" 
              :class="['px-4 py-2 rounded-lg transition-colors', activeFilter === 'Accessibility' ? 'bg-primary-600 text-white' : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600']"
            >
              {{ t('blog.category') }}
            </button>
          </div>
        </div>
        
        <!-- Blog Posts Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div 
            v-for="post in filteredPosts" 
            :key="post.id" 
            class="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl"
          >
            <div class="h-48 bg-gray-200 border-2 border-dashed"></div>
            <div class="p-6">
              <div class="flex justify-between items-center mb-4">
                <span class="text-xs bg-primary-100 dark:bg-primary-900/30 text-primary-800 dark:text-primary-200 px-2 py-1 rounded">
                  {{ post.category }}
                </span>
                <span class="text-sm text-gray-500 dark:text-gray-400">{{ post.date }}</span>
              </div>
              <h3 class="text-xl font-bold mb-3">{{ post.title }}</h3>
              <p class="text-gray-600 dark:text-gray-300 mb-4">{{ post.excerpt }}</p>
              <div class="flex justify-between items-center">
                <span class="text-sm text-gray-500 dark:text-gray-400">{{ post.readTime }}</span>
                <router-link 
                  to="/blog/post/1" 
                  class="text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300 font-medium flex items-center"
                >
                  {{ t('blog.read') }}
                  <ion-icon name="arrow-forward-outline" class="ml-2"></ion-icon>
                </router-link>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Pagination -->
        <div class="flex justify-center mt-12">
          <nav class="flex items-center space-x-2">
            <button class="w-10 h-10 flex items-center justify-center rounded-lg bg-primary-600 text-white">
              <ion-icon name="chevron-back-outline"></ion-icon>
            </button>
            <button class="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600">
              1
            </button>
            <button class="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600">
              2
            </button>
            <button class="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600">
              3
            </button>
            <button class="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600">
              ...
            </button>
            <button class="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600">
              10
            </button>
            <button class="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600">
              <ion-icon name="chevron-forward-outline"></ion-icon>
            </button>
          </nav>
        </div>
      </div>
    </main>
    <Footer />
  </div>
</template>