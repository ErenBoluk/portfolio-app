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
    title: "Web Development",
    description: "Creating responsive and modern websites using the latest technologies.",
    icon: "code"
  },
  {
    id: 2,
    title: "Mobile Development",
    description: "Building cross-platform mobile applications with intuitive user interfaces.",
    icon: "phone-portrait"
  },
  {
    id: 3,
    title: "UI/UX Design",
    description: "Designing beautiful and user-friendly interfaces that enhance user experience.",
    icon: "color-palette"
  },
  {
    id: 4,
    title: "Tech Consultation",
    description: "Providing expert advice on technology choices and implementation strategies.",
    icon: "chatbubbles"
  }
])
</script>

<template>
  <div class="dark-gradient min-h-screen textured-bg">
    <Header />
    <main class="pt-24 pb-20">
      <div class="container mx-auto px-6">
        <div class="text-center mb-16">
          <h1 class="text-4xl font-bold heading-primary mb-4">My Services</h1>
          <p class="text-muted max-w-2xl mx-auto">
            Explore the services I offer to help bring your ideas to life
          </p>
        </div>
        
        <!-- Services Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div 
            v-for="service in services" 
            :key="service.id" 
            class="glass-effect p-8 hover-lift"
          >
            <div class="w-12 h-12 bg-[#111111] rounded-lg flex items-center justify-center mb-6 border border-[#2d2d2d]">
              <ion-icon 
                :name="service.icon + '-outline'" 
                class="text-[#e2e8f0] text-2xl"
              ></ion-icon>
            </div>
            <h3 class="text-xl font-bold heading-secondary mb-4">{{ service.title }}</h3>
            <p class="text-muted">
              {{ service.description }}
            </p>
          </div>
        </div>
        
        <!-- Pricing Section -->
        <div class="glass-effect p-8 mb-16">
          <h2 class="text-3xl font-bold text-center heading-primary mb-12">Pricing Plans</h2>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <!-- Basic Plan -->
            <div class="border border-[#2d2d2d] rounded-xl p-8 text-center">
              <h3 class="text-2xl font-bold heading-secondary mb-4">Basic</h3>
              <div class="text-4xl font-bold heading-primary mb-6">$299<span class="text-lg text-muted">/project</span></div>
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
              <button class="btn-secondary w-full py-3 rounded-lg transition-colors">
                Get Started
              </button>
            </div>
            
            <!-- Pro Plan -->
            <div class="border-2 border-[#3a3a3a] rounded-xl p-8 text-center relative">
              <div class="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#111111] text-white text-sm font-bold px-4 py-1 rounded-full border border-[#3a3a3a]">
                POPULAR
              </div>
              <h3 class="text-2xl font-bold heading-secondary mb-4">Professional</h3>
              <div class="text-4xl font-bold heading-primary mb-6">$799<span class="text-lg text-muted">/project</span></div>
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
              <button class="btn-primary w-full py-3 rounded-lg transition-colors">
                Get Started
              </button>
            </div>
            
            <!-- Enterprise Plan -->
            <div class="border border-[#2d2d2d] rounded-xl p-8 text-center">
              <h3 class="text-2xl font-bold heading-secondary mb-4">Enterprise</h3>
              <div class="text-4xl font-bold heading-primary mb-6">Custom</div>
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
              <button class="btn-secondary w-full py-3 rounded-lg transition-colors">
                Contact Us
              </button>
            </div>
          </div>
        </div>
        
        <!-- FAQ Section -->
        <div class="glass-effect p-8">
          <h2 class="text-3xl font-bold text-center heading-primary mb-12">Frequently Asked Questions</h2>
          <div class="max-w-3xl mx-auto">
            <div class="border-b border-[#1a1a1a] py-6">
              <h3 class="text-xl font-bold heading-secondary mb-2">What technologies do you work with?</h3>
              <p class="text-muted">
                I specialize in modern web technologies including Vue.js, React, Node.js, and various databases. 
                For mobile development, I use React Native and Flutter.
              </p>
            </div>
            <div class="border-b border-[#1a1a1a] py-6">
              <h3 class="text-xl font-bold heading-secondary mb-2">How long does a typical project take?</h3>
              <p class="text-muted">
                Project timelines vary based on complexity. A basic website might take 2-4 weeks, 
                while a complex web application could take 3-6 months. I'll provide a detailed timeline 
                after discussing your specific requirements.
              </p>
            </div>
            <div class="border-b border-[#1a1a1a] py-6">
              <h3 class="text-xl font-bold heading-secondary mb-2">Do you provide ongoing maintenance?</h3>
              <p class="text-muted">
                Yes, I offer maintenance packages to keep your website or application up-to-date, 
                secure, and running smoothly. This includes updates, security patches, and technical support.
              </p>
            </div>
            <div class="py-6">
              <h3 class="text-xl font-bold heading-secondary mb-2">How do we get started?</h3>
              <p class="text-muted">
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