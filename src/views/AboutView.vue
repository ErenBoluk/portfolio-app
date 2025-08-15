<script setup lang="ts">
import Header from '@/components/common/Header.vue'
import Footer from '@/components/common/Footer.vue'
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

// Mock data
const skills = ref([
  { name: "Vue.js", level: 90 },
  { name: "JavaScript", level: 85 },
  { name: "HTML/CSS", level: 95 },
  { name: "Node.js", level: 80 },
  { name: "React", level: 75 },
  { name: "UI/UX Design", level: 70 }
])

const experience = ref([
  {
    id: 1,
    role: "Senior Frontend Developer",
    company: "Tech Solutions Inc.",
    period: "2020 - Present",
    description: "Leading frontend development for enterprise applications"
  },
  {
    id: 2,
    role: "Web Developer",
    company: "Digital Creations LLC",
    period: "2018 - 2020",
    description: "Developed responsive websites for various clients"
  }
])

const education = ref([
  {
    id: 1,
    degree: "MSc in Computer Science",
    institution: "Tech University",
    period: "2016 - 2018",
    description: "Specialized in Web Technologies and Human-Computer Interaction"
  },
  {
    id: 2,
    degree: "BSc in Software Engineering",
    institution: "State University",
    period: "2012 - 2016",
    description: "Focused on Software Development and Algorithms"
  }
])
</script>

<template>
  <div class="dark-gradient min-h-screen textured-bg">
    <Header />
    <main class="pt-24 pb-20">
      <div class="container mx-auto px-6">
        <div class="text-center mb-16">
          <h1 class="text-4xl font-bold heading-primary mb-4">About Me</h1>
          <p class="text-muted max-w-2xl mx-auto">
            Learn more about my background, skills, and experience
          </p>
        </div>
        
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <!-- Left Column -->
          <div class="lg:col-span-2">
            <div class="glass-effect p-8 mb-8">
              <h2 class="text-2xl font-bold heading-secondary mb-6">John Doe</h2>
              <div class="bg-[#111111] border border-[#2d2d2d] rounded-2xl w-full h-96 mb-6" />
              <p class="text-muted mb-6">
                I'm a passionate software developer with expertise in creating modern web applications. With over 5 years of experience, I specialize in Vue.js, React, and Node.js technologies.
              </p>
              <a 
                href="#" 
                class="inline-flex items-center btn-primary py-2 px-6 rounded-lg"
              >
                <ion-icon name="download-outline" class="mr-2"></ion-icon>
                Download Resume
              </a>
            </div>
            
            <!-- Experience -->
            <div class="glass-effect p-8 mb-8">
              <h2 class="text-2xl font-bold heading-secondary mb-6">Experience</h2>
              <div class="space-y-8">
                <div v-for="exp in experience" :key="exp.id" class="border-l-4 border-[#3a3a3a] pl-6 py-2">
                  <h3 class="text-xl font-bold heading-secondary">{{ exp.role }}</h3>
                  <p class="text-[#94a3b8]">{{ exp.company }} | {{ exp.period }}</p>
                  <p class="text-muted mt-2">{{ exp.description }}</p>
                </div>
              </div>
            </div>
            
            <!-- Education -->
            <div class="glass-effect p-8">
              <h2 class="text-2xl font-bold heading-secondary mb-6">Education</h2>
              <div class="space-y-8">
                <div v-for="edu in education" :key="edu.id" class="border-l-4 border-[#3a3a3a] pl-6 py-2">
                  <h3 class="text-xl font-bold heading-secondary">{{ edu.degree }}</h3>
                  <p class="text-[#94a3b8]">{{ edu.institution }} | {{ edu.period }}</p>
                  <p class="text-muted mt-2">{{ edu.description }}</p>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Right Column -->
          <div>
            <!-- Skills -->
            <div class="glass-effect p-8 mb-8">
              <h2 class="text-2xl font-bold heading-secondary mb-6">My Skills</h2>
              <div class="space-y-6">
                <div v-for="skill in skills" :key="skill.name">
                  <div class="flex justify-between mb-2">
                    <span class="heading-secondary">{{ skill.name }}</span>
                    <span class="text-muted">{{ skill.level }}%</span>
                  </div>
                  <div class="skill-bar">
                    <div 
                      class="skill-level" 
                      :style="{ width: skill.level + '%' }"
                    ></div>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Stats -->
            <div class="glass-effect p-8">
              <h2 class="text-2xl font-bold heading-secondary mb-6">Stats</h2>
              <div class="grid grid-cols-2 gap-6">
                <div class="text-center p-4 bg-[#111111] rounded-lg border border-[#2d2d2d]">
                  <div class="text-3xl font-bold heading-primary">5+</div>
                  <div class="text-muted">Years of Experience</div>
                </div>
                <div class="text-center p-4 bg-[#111111] rounded-lg border border-[#2d2d2d]">
                  <div class="text-3xl font-bold heading-primary">50+</div>
                  <div class="text-muted">Projects Completed</div>
                </div>
                <div class="text-center p-4 bg-[#111111] rounded-lg border border-[#2d2d2d]">
                  <div class="text-3xl font-bold heading-primary">30+</div>
                  <div class="text-muted">Happy Clients</div>
                </div>
                <div class="text-center p-4 bg-[#111111] rounded-lg border border-[#2d2d2d]">
                  <div class="text-3xl font-bold heading-primary">100%</div>
                  <div class="text-muted">Satisfaction</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
    <Footer />
  </div>
</template>