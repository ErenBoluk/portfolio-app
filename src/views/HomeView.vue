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
  <div class="dark-gradient min-h-screen textured-bg">
    <Header />
    <main class="pt-20">
      <!-- Hero Section -->
      <section class="min-h-screen flex items-center">
        <div class="container mx-auto px-6 py-20">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div class="slide-in-left">
              <h1 class="text-4xl md:text-5xl font-bold heading-primary mb-6">
                Welcome to My Portfolio
              </h1>
              <p class="text-xl text-muted mb-8">
                I create amazing digital experiences
              </p>
              <div class="flex flex-wrap gap-4">
                <router-link 
                  to="/contact" 
                  class="btn-primary py-3 px-8 rounded-lg transition-all duration-300"
                >
                  Get In Touch
                </router-link>
                <router-link 
                  to="/projects" 
                  class="btn-secondary py-3 px-8 rounded-lg transition-all duration-300"
                >
                  View Projects
                </router-link>
              </div>
            </div>
            <div class="slide-in-right">
              <div class="relative">
                <div class="bg-[#111111] border border-[#2d2d2d] rounded-2xl w-full h-96" />
                <div class="absolute -bottom-6 -right-6 w-32 h-32 rounded-2xl bg-[#1a1a1a] border border-[#2d2d2d]"></div>
                <div class="absolute -top-6 -left-6 w-24 h-24 rounded-2xl bg-[#1a1a1a] border border-[#2d2d2d]"></div>
              </div>
            </div>
          </div>
          
          <div class="mt-20 text-center">
            <p class="text-muted mb-4">Scroll to explore</p>
            <div class="scroll-indicator flex justify-center">
              <ion-icon name="chevron-down-outline" class="text-3xl text-muted animate-bounce"></ion-icon>
            </div>
          </div>
        </div>
      </section>
      
      <!-- About Preview -->
      <section class="py-20">
        <div class="container mx-auto px-6">
          <div class="text-center mb-16">
            <h2 class="text-3xl font-bold heading-primary mb-4">About Me</h2>
            <p class="text-muted max-w-2xl mx-auto">
              Get to know me better and discover my skills and experience
            </p>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div class="glass-effect p-6">
              <div class="bg-[#111111] border border-[#2d2d2d] rounded-2xl w-full h-96" />
            </div>
            <div class="glass-effect p-8">
              <h3 class="text-2xl font-bold heading-secondary mb-4">John Doe</h3>
              <p class="text-muted mb-6">
                I'm a passionate software developer with expertise in creating modern web applications. With over 5 years of experience, I specialize in Vue.js, React, and Node.js technologies.
              </p>
              <router-link 
                to="/about" 
                class="inline-flex items-center text-[#e2e8f0] hover:text-white font-medium"
              >
                About me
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
            <h2 class="text-3xl font-bold heading-primary mb-4">My Projects</h2>
            <p class="text-muted max-w-2xl mx-auto">
              Check out some of my recent projects and see what I've been working on
            </p>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div v-for="project in projects" :key="project.id" class="project-card p-6 hover-lift">
              <div class="h-48 bg-[#111111] border border-[#2d2d2d] rounded-2xl"></div>
              <div class="p-4">
                <h3 class="text-xl font-bold heading-secondary mb-2">{{ project.title }}</h3>
                <p class="text-muted mb-4">{{ project.description }}</p>
                <router-link 
                  :to="'/projects/' + project.id" 
                  class="text-[#e2e8f0] hover:text-white font-medium flex items-center"
                >
                  View Project
                  <ion-icon name="arrow-forward-outline" class="ml-2"></ion-icon>
                </router-link>
              </div>
            </div>
          </div>
          
          <div class="text-center mt-12">
            <router-link 
              to="/projects" 
              class="btn-primary py-3 px-8 rounded-lg transition-all"
            >
              View All Projects
            </router-link>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
</template>