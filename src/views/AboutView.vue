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
  <div>
    <Header />
    <main class="pt-24 pb-20">
      <div class="container mx-auto px-6">
        <div class="text-center mb-16">
          <h1 class="text-4xl font-bold mb-4">{{ t('about.title') }}</h1>
          <p class="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Learn more about my background, skills, and experience
          </p>
        </div>
        
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <!-- Left Column -->
          <div class="lg:col-span-2">
            <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 mb-8">
              <h2 class="text-2xl font-bold mb-6">John Doe</h2>
              <div class="bg-gray-200 border-2 border-dashed rounded-xl w-full h-96 mb-6" />
              <p class="text-gray-600 dark:text-gray-300 mb-6">
                {{ t('about.bio') }}
              </p>
              <a 
                href="#" 
                class="inline-flex items-center bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 px-6 rounded-lg transition-colors"
              >
                <ion-icon name="download-outline" class="mr-2"></ion-icon>
                {{ t('about.resume') }}
              </a>
            </div>
            
            <!-- Experience -->
            <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 mb-8">
              <h2 class="text-2xl font-bold mb-6">{{ t('about.experienceTitle') }}</h2>
              <div class="space-y-8">
                <div v-for="exp in experience" :key="exp.id" class="border-l-4 border-primary-500 pl-6 py-2">
                  <h3 class="text-xl font-bold">{{ exp.role }}</h3>
                  <p class="text-primary-600 dark:text-primary-400">{{ exp.company }} | {{ exp.period }}</p>
                  <p class="text-gray-600 dark:text-gray-300 mt-2">{{ exp.description }}</p>
                </div>
              </div>
            </div>
            
            <!-- Education -->
            <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
              <h2 class="text-2xl font-bold mb-6">{{ t('about.educationTitle') }}</h2>
              <div class="space-y-8">
                <div v-for="edu in education" :key="edu.id" class="border-l-4 border-primary-500 pl-6 py-2">
                  <h3 class="text-xl font-bold">{{ edu.degree }}</h3>
                  <p class="text-primary-600 dark:text-primary-400">{{ edu.institution }} | {{ edu.period }}</p>
                  <p class="text-gray-600 dark:text-gray-300 mt-2">{{ edu.description }}</p>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Right Column -->
          <div>
            <!-- Skills -->
            <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 mb-8">
              <h2 class="text-2xl font-bold mb-6">{{ t('about.skillsTitle') }}</h2>
              <div class="space-y-6">
                <div v-for="skill in skills" :key="skill.name">
                  <div class="flex justify-between mb-2">
                    <span>{{ skill.name }}</span>
                    <span>{{ skill.level }}%</span>
                  </div>
                  <div class="h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
                    <div 
                      class="h-full bg-primary-600 rounded-full" 
                      :style="{ width: skill.level + '%' }"
                    ></div>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Stats -->
            <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
              <h2 class="text-2xl font-bold mb-6">Stats</h2>
              <div class="grid grid-cols-2 gap-6">
                <div class="text-center p-4 bg-primary-50 dark:bg-primary-900/30 rounded-lg">
                  <div class="text-3xl font-bold text-primary-600 dark:text-primary-400">5+</div>
                  <div class="text-gray-600 dark:text-gray-300">{{ t('about.years') }}</div>
                </div>
                <div class="text-center p-4 bg-primary-50 dark:bg-primary-900/30 rounded-lg">
                  <div class="text-3xl font-bold text-primary-600 dark:text-primary-400">50+</div>
                  <div class="text-gray-600 dark:text-gray-300">{{ t('about.projects') }}</div>
                </div>
                <div class="text-center p-4 bg-primary-50 dark:bg-primary-900/30 rounded-lg">
                  <div class="text-3xl font-bold text-primary-600 dark:text-primary-400">30+</div>
                  <div class="text-gray-600 dark:text-gray-300">{{ t('about.clients') }}</div>
                </div>
                <div class="text-center p-4 bg-primary-50 dark:bg-primary-900/30 rounded-lg">
                  <div class="text-3xl font-bold text-primary-600 dark:text-primary-400">100%</div>
                  <div class="text-gray-600 dark:text-gray-300">Satisfaction</div>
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