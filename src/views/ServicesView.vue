<script setup lang="ts">
import Header from '@/components/common/Header.vue'
import Footer from '@/components/common/Footer.vue'
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

// Mock data
const services = ref([
  {
    id: 1,
    title: "web.title",
    description: "web.description",
    icon: "code"
  },
  {
    id: 2,
    title: "mobile.title",
    description: "mobile.description",
    icon: "phone-portrait"
  },
  {
    id: 3,
    title: "ui.title",
    description: "ui.description",
    icon: "color-palette"
  },
  {
    id: 4,
    title: "consultation.title",
    description: "consultation.description",
    icon: "chatbubbles"
  }
])
</script>

<template>
  <div>
    <Header />
    <main class="pt-24 pb-20">
      <div class="container mx-auto px-6">
        <div class="text-center mb-16">
          <h1 class="text-4xl font-bold mb-4">{{ t('services.title') }}</h1>
          <p class="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Explore the services I offer to help bring your ideas to life
          </p>
        </div>
        
        <!-- Services Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div 
            v-for="service in services" 
            :key="service.id" 
            class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300"
          >
            <div class="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center mb-6">
              <ion-icon 
                :name="service.icon + '-outline'" 
                class="text-primary-600 dark:text-primary-400 text-2xl"
              ></ion-icon>
            </div>
            <h3 class="text-xl font-bold mb-4">{{ t('services.' + service.title) }}</h3>
            <p class="text-gray-600 dark:text-gray-300">
              {{ t('services.' + service.description) }}
            </p>
          </div>
        </div>
        
        <!-- Pricing Section -->
        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 mb-16">
          <h2 class="text-3xl font-bold text-center mb-12">{{ t('services.pricing.title') }}</h2>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <!-- Basic Plan -->
            <div class="border border-gray-200 dark:border-gray-700 rounded-xl p-8 text-center">
              <h3 class="text-2xl font-bold mb-4">{{ t('services.pricing.basic') }}</h3>
              <div class="text-4xl font-bold mb-6">$299<span class="text-lg text-gray-600 dark:text-gray-300">/project</span></div>
              <ul class="space-y-4 mb-8">
                <li class="flex items-center">
                  <ion-icon name="checkmark-circle-outline" class="text-green-500 mr-2"></ion-icon>
                  <span>Basic Website</span>
                </li>
                <li class="flex items-center">
                  <ion-icon name="checkmark-circle-outline" class="text-green-500 mr-2"></ion-icon>
                  <span>Up to 5 Pages</span>
                </li>
                <li class="flex items-center">
                  <ion-icon name="checkmark-circle-outline" class="text-green-500 mr-2"></ion-icon>
                  <span>Responsive Design</span>
                </li>
                <li class="flex items-center opacity-50">
                  <ion-icon name="close-circle-outline" class="text-red-500 mr-2"></ion-icon>
                  <span>Content Management</span>
                </li>
                <li class="flex items-center opacity-50">
                  <ion-icon name="close-circle-outline" class="text-red-500 mr-2"></ion-icon>
                  <span>E-commerce Features</span>
                </li>
              </ul>
              <button class="w-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-medium py-3 rounded-lg transition-colors">
                Get Started
              </button>
            </div>
            
            <!-- Pro Plan -->
            <div class="border-2 border-primary-500 rounded-xl p-8 text-center relative">
              <div class="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-primary-500 text-white text-sm font-bold px-4 py-1 rounded-full">
                POPULAR
              </div>
              <h3 class="text-2xl font-bold mb-4">{{ t('services.pricing.pro') }}</h3>
              <div class="text-4xl font-bold mb-6">$799<span class="text-lg text-gray-600 dark:text-gray-300">/project</span></div>
              <ul class="space-y-4 mb-8">
                <li class="flex items-center">
                  <ion-icon name="checkmark-circle-outline" class="text-green-500 mr-2"></ion-icon>
                  <span>Custom Web Application</span>
                </li>
                <li class="flex items-center">
                  <ion-icon name="checkmark-circle-outline" class="text-green-500 mr-2"></ion-icon>
                  <span>Unlimited Pages</span>
                </li>
                <li class="flex items-center">
                  <ion-icon name="checkmark-circle-outline" class="text-green-500 mr-2"></ion-icon>
                  <span>Advanced Features</span>
                </li>
                <li class="flex items-center">
                  <ion-icon name="checkmark-circle-outline" class="text-green-500 mr-2"></ion-icon>
                  <span>Content Management</span>
                </li>
                <li class="flex items-center opacity-50">
                  <ion-icon name="close-circle-outline" class="text-red-500 mr-2"></ion-icon>
                  <span>E-commerce Features</span>
                </li>
              </ul>
              <button class="w-full bg-primary-600 hover:bg-primary-700 text-white font-medium py-3 rounded-lg transition-colors">
                Get Started
              </button>
            </div>
            
            <!-- Enterprise Plan -->
            <div class="border border-gray-200 dark:border-gray-700 rounded-xl p-8 text-center">
              <h3 class="text-2xl font-bold mb-4">{{ t('services.pricing.enterprise') }}</h3>
              <div class="text-4xl font-bold mb-6">Custom</div>
              <ul class="space-y-4 mb-8">
                <li class="flex items-center">
                  <ion-icon name="checkmark-circle-outline" class="text-green-500 mr-2"></ion-icon>
                  <span>Enterprise Solutions</span>
                </li>
                <li class="flex items-center">
                  <ion-icon name="checkmark-circle-outline" class="text-green-500 mr-2"></ion-icon>
                  <span>Custom Functionality</span>
                </li>
                <li class="flex items-center">
                  <ion-icon name="checkmark-circle-outline" class="text-green-500 mr-2"></ion-icon>
                  <span>Dedicated Support</span>
                </li>
                <li class="flex items-center">
                  <ion-icon name="checkmark-circle-outline" class="text-green-500 mr-2"></ion-icon>
                  <span>Full E-commerce</span>
                </li>
                <li class="flex items-center">
                  <ion-icon name="checkmark-circle-outline" class="text-green-500 mr-2"></ion-icon>
                  <span>Ongoing Maintenance</span>
                </li>
              </ul>
              <button class="w-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-medium py-3 rounded-lg transition-colors">
                Contact Us
              </button>
            </div>
          </div>
        </div>
        
        <!-- FAQ Section -->
        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
          <h2 class="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div class="max-w-3xl mx-auto">
            <div class="border-b border-gray-200 dark:border-gray-700 py-6">
              <h3 class="text-xl font-bold mb-2">What technologies do you work with?</h3>
              <p class="text-gray-600 dark:text-gray-300">
                I specialize in modern web technologies including Vue.js, React, Node.js, and various databases. 
                For mobile development, I use React Native and Flutter.
              </p>
            </div>
            <div class="border-b border-gray-200 dark:border-gray-700 py-6">
              <h3 class="text-xl font-bold mb-2">How long does a typical project take?</h3>
              <p class="text-gray-600 dark:text-gray-300">
                Project timelines vary based on complexity. A basic website might take 2-4 weeks, 
                while a complex web application could take 3-6 months. I'll provide a detailed timeline 
                after discussing your specific requirements.
              </p>
            </div>
            <div class="border-b border-gray-200 dark:border-gray-700 py-6">
              <h3 class="text-xl font-bold mb-2">Do you provide ongoing maintenance?</h3>
              <p class="text-gray-600 dark:text-gray-300">
                Yes, I offer maintenance packages to keep your website or application up-to-date, 
                secure, and running smoothly. This includes updates, security patches, and technical support.
              </p>
            </div>
            <div class="py-6">
              <h3 class="text-xl font-bold mb-2">How do we get started?</h3>
              <p class="text-gray-600 dark:text-gray-300">
                Simply reach out through the contact form or email me directly. We'll schedule a 
                consultation to discuss your project goals, timeline, and budget. From there, 
                I'll provide a proposal and we can move forward.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
    <Footer />
  </div>
</template>