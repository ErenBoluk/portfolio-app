<script setup lang="ts">
import Header from '@/components/common/Header.vue'
import Footer from '@/components/common/Footer.vue'
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const form = ref({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const errors = ref<Record<string, string>>({})
const isSubmitting = ref(false)
const submitSuccess = ref(false)
const submitError = ref(false)

const validateForm = () => {
  const newErrors: Record<string, string> = {}
  
  // Name validation
  if (!form.value.name) {
    newErrors.name = 'This field is required'
  }
  
  // Email validation
  if (!form.value.email) {
    newErrors.email = 'This field is required'
  } else if (!/^\S+@\S+\.\S+$/.test(form.value.email)) {
    newErrors.email = 'Please enter a valid email'
  }
  
  // Subject validation
  if (!form.value.subject) {
    newErrors.subject = 'This field is required'
  }
  
  // Message validation
  if (!form.value.message) {
    newErrors.message = 'This field is required'
  } else if (form.value.message.length < 10) {
    newErrors.message = 'Minimum 10 characters required'
  }
  
  errors.value = newErrors
  return Object.keys(newErrors).length === 0
}

const submitForm = () => {
  if (validateForm()) {
    isSubmitting.value = true
    submitSuccess.value = false
    submitError.value = false
    
    // Simulate API call
    setTimeout(() => {
      isSubmitting.value = false
      submitSuccess.value = true
      
      // Reset form
      form.value = {
        name: '',
        email: '',
        subject: '',
        message: ''
      }
      
      // Hide success message after 5 seconds
      setTimeout(() => {
        submitSuccess.value = false
      }, 5000)
    }, 1500)
  }
}

// Watch for changes in form fields to clear errors
watch(form, () => {
  errors.value = {}
}, { deep: true })
</script>

<template>
  <div class="dark-gradient min-h-screen textured-bg">
    <Header />
    <main class="pt-24 pb-20">
      <div class="container mx-auto px-6">
        <div class="text-center mb-16">
          <h1 class="text-4xl font-bold heading-primary mb-4">Get In Touch</h1>
          <p class="text-muted max-w-2xl mx-auto">
            Have a project in mind or want to discuss potential opportunities? Get in touch!
          </p>
        </div>
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <!-- Contact Form -->
          <div class="glass-effect p-8">
            <form @submit.prevent="submitForm">
              <div class="mb-6">
                <label for="name" class="block heading-secondary mb-2">Your Name</label>
                <input 
                  v-model="form.name"
                  type="text" 
                  id="name" 
                  class="form-input w-full px-4 py-2"
                  :class="{ 'border-red-500': errors.name }"
                >
                <p v-if="errors.name" class="text-red-500 text-sm mt-1">{{ errors.name }}</p>
              </div>
              
              <div class="mb-6">
                <label for="email" class="block heading-secondary mb-2">Your Email</label>
                <input 
                  v-model="form.email"
                  type="email" 
                  id="email" 
                  class="form-input w-full px-4 py-2"
                  :class="{ 'border-red-500': errors.email }"
                >
                <p v-if="errors.email" class="text-red-500 text-sm mt-1">{{ errors.email }}</p>
              </div>
              
              <div class="mb-6">
                <label for="subject" class="block heading-secondary mb-2">Subject</label>
                <input 
                  v-model="form.subject"
                  type="text" 
                  id="subject" 
                  class="form-input w-full px-4 py-2"
                  :class="{ 'border-red-500': errors.subject }"
                >
                <p v-if="errors.subject" class="text-red-500 text-sm mt-1">{{ errors.subject }}</p>
              </div>
              
              <div class="mb-6">
                <label for="message" class="block heading-secondary mb-2">Your Message</label>
                <textarea 
                  v-model="form.message"
                  id="message" 
                  rows="5" 
                  class="form-input w-full px-4 py-2"
                  :class="{ 'border-red-500': errors.message }"
                ></textarea>
                <p v-if="errors.message" class="text-red-500 text-sm mt-1">{{ errors.message }}</p>
              </div>
              
              <button 
                type="submit" 
                class="btn-primary w-full py-3 rounded-lg transition-colors"
                :disabled="isSubmitting"
              >
                <span v-if="!isSubmitting">Send Message</span>
                <span v-else>Sending...</span>
              </button>
              
              <div v-if="submitSuccess" class="mt-4 p-4 bg-green-900/30 text-green-400 rounded-lg border border-green-800/50">
                Your message has been sent successfully!
              </div>
              
              <div v-if="submitError" class="mt-4 p-4 bg-red-900/30 text-red-400 rounded-lg border border-red-800/50">
                There was an error sending your message. Please try again.
              </div>
            </form>
          </div>
          
          <!-- Contact Information -->
          <div>
            <div class="glass-effect p-8 mb-8">
              <h2 class="text-2xl font-bold heading-secondary mb-6">Contact Information</h2>
              <div class="space-y-6">
                <div class="flex items-start">
                  <div class="w-12 h-12 bg-[#111111] rounded-lg flex items-center justify-center mr-4 border border-[#2d2d2d]">
                    <ion-icon name="location-outline" class="text-[#e2e8f0] text-xl"></ion-icon>
                  </div>
                  <div>
                    <h3 class="font-bold heading-secondary mb-1">Address</h3>
                    <p class="text-muted">123 Developer Street, Tech City</p>
                  </div>
                </div>
                
                <div class="flex items-start">
                  <div class="w-12 h-12 bg-[#111111] rounded-lg flex items-center justify-center mr-4 border border-[#2d2d2d]">
                    <ion-icon name="call-outline" class="text-[#e2e8f0] text-xl"></ion-icon>
                  </div>
                  <div>
                    <h3 class="font-bold heading-secondary mb-1">Phone</h3>
                    <p class="text-muted">+1 (555) 123-4567</p>
                  </div>
                </div>
                
                <div class="flex items-start">
                  <div class="w-12 h-12 bg-[#111111] rounded-lg flex items-center justify-center mr-4 border border-[#2d2d2d]">
                    <ion-icon name="mail-outline" class="text-[#e2e8f0] text-xl"></ion-icon>
                  </div>
                  <div>
                    <h3 class="font-bold heading-secondary mb-1">Email</h3>
                    <p class="text-muted">contact@example.com</p>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Social Media -->
            <div class="glass-effect p-8 mb-8">
              <h2 class="text-2xl font-bold heading-secondary mb-6">Follow Me</h2>
              <div class="flex space-x-4">
                <a href="#" class="w-12 h-12 bg-[#111111] hover:bg-[#1a1a1a] rounded-lg flex items-center justify-center transition-colors border border-[#2d2d2d]">
                  <ion-icon name="logo-github" class="text-xl"></ion-icon>
                </a>
                <a href="#" class="w-12 h-12 bg-[#111111] hover:bg-[#1a1a1a] rounded-lg flex items-center justify-center transition-colors border border-[#2d2d2d]">
                  <ion-icon name="logo-linkedin" class="text-xl"></ion-icon>
                </a>
                <a href="#" class="w-12 h-12 bg-[#111111] hover:bg-[#1a1a1a] rounded-lg flex items-center justify-center transition-colors border border-[#2d2d2d]">
                  <ion-icon name="logo-twitter" class="text-xl"></ion-icon>
                </a>
                <a href="#" class="w-12 h-12 bg-[#111111] hover:bg-[#1a1a1a] rounded-lg flex items-center justify-center transition-colors border border-[#2d2d2d]">
                  <ion-icon name="logo-instagram" class="text-xl"></ion-icon>
                </a>
              </div>
            </div>
            
            <!-- Map Placeholder -->
            <div class="glass-effect p-8">
              <h2 class="text-2xl font-bold heading-secondary mb-6">Location</h2>
              <div class="bg-[#111111] border border-[#2d2d2d] rounded-xl w-full h-64"></div>
            </div>
          </div>
        </div>
      </div>
    </main>
    <Footer />
  </div>
</template>