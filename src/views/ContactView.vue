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
    newErrors.name = t('forms.validation.required')
  }
  
  // Email validation
  if (!form.value.email) {
    newErrors.email = t('forms.validation.required')
  } else if (!/^\S+@\S+\.\S+$/.test(form.value.email)) {
    newErrors.email = t('forms.validation.email')
  }
  
  // Subject validation
  if (!form.value.subject) {
    newErrors.subject = t('forms.validation.required')
  }
  
  // Message validation
  if (!form.value.message) {
    newErrors.message = t('forms.validation.required')
  } else if (form.value.message.length < 10) {
    newErrors.message = t('forms.validation.minLength', { count: 10 })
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
  <div>
    <Header />
    <main class="pt-24 pb-20">
      <div class="container mx-auto px-6">
        <div class="text-center mb-16">
          <h1 class="text-4xl font-bold mb-4">{{ t('contact.title') }}</h1>
          <p class="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Have a project in mind or want to discuss potential opportunities? Get in touch!
          </p>
        </div>
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <!-- Contact Form -->
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
            <form @submit.prevent="submitForm">
              <div class="mb-6">
                <label for="name" class="block text-gray-700 dark:text-gray-300 mb-2">{{ t('contact.name') }}</label>
                <input 
                  v-model="form.name"
                  type="text" 
                  id="name" 
                  class="w-full px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  :class="{ 'border-red-500': errors.name }"
                >
                <p v-if="errors.name" class="text-red-500 text-sm mt-1">{{ errors.name }}</p>
              </div>
              
              <div class="mb-6">
                <label for="email" class="block text-gray-700 dark:text-gray-300 mb-2">{{ t('contact.email') }}</label>
                <input 
                  v-model="form.email"
                  type="email" 
                  id="email" 
                  class="w-full px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  :class="{ 'border-red-500': errors.email }"
                >
                <p v-if="errors.email" class="text-red-500 text-sm mt-1">{{ errors.email }}</p>
              </div>
              
              <div class="mb-6">
                <label for="subject" class="block text-gray-700 dark:text-gray-300 mb-2">{{ t('contact.subject') }}</label>
                <input 
                  v-model="form.subject"
                  type="text" 
                  id="subject" 
                  class="w-full px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  :class="{ 'border-red-500': errors.subject }"
                >
                <p v-if="errors.subject" class="text-red-500 text-sm mt-1">{{ errors.subject }}</p>
              </div>
              
              <div class="mb-6">
                <label for="message" class="block text-gray-700 dark:text-gray-300 mb-2">{{ t('contact.message') }}</label>
                <textarea 
                  v-model="form.message"
                  id="message" 
                  rows="5" 
                  class="w-full px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  :class="{ 'border-red-500': errors.message }"
                ></textarea>
                <p v-if="errors.message" class="text-red-500 text-sm mt-1">{{ errors.message }}</p>
              </div>
              
              <button 
                type="submit" 
                class="w-full bg-primary-600 hover:bg-primary-700 text-white font-medium py-3 rounded-lg transition-colors"
                :disabled="isSubmitting"
              >
                <span v-if="!isSubmitting">{{ t('contact.send') }}</span>
                <span v-else>Sending...</span>
              </button>
              
              <div v-if="submitSuccess" class="mt-4 p-4 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-lg">
                Your message has been sent successfully!
              </div>
              
              <div v-if="submitError" class="mt-4 p-4 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-lg">
                There was an error sending your message. Please try again.
              </div>
            </form>
          </div>
          
          <!-- Contact Information -->
          <div>
            <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 mb-8">
              <h2 class="text-2xl font-bold mb-6">{{ t('contact.info') }}</h2>
              <div class="space-y-6">
                <div class="flex items-start">
                  <div class="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center mr-4">
                    <ion-icon name="location-outline" class="text-primary-600 dark:text-primary-400 text-xl"></ion-icon>
                  </div>
                  <div>
                    <h3 class="font-bold mb-1">Address</h3>
                    <p class="text-gray-600 dark:text-gray-300">{{ t('contact.address') }}</p>
                  </div>
                </div>
                
                <div class="flex items-start">
                  <div class="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center mr-4">
                    <ion-icon name="call-outline" class="text-primary-600 dark:text-primary-400 text-xl"></ion-icon>
                  </div>
                  <div>
                    <h3 class="font-bold mb-1">Phone</h3>
                    <p class="text-gray-600 dark:text-gray-300">{{ t('contact.phone') }}</p>
                  </div>
                </div>
                
                <div class="flex items-start">
                  <div class="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center mr-4">
                    <ion-icon name="mail-outline" class="text-primary-600 dark:text-primary-400 text-xl"></ion-icon>
                  </div>
                  <div>
                    <h3 class="font-bold mb-1">Email</h3>
                    <p class="text-gray-600 dark:text-gray-300">{{ t('contact.emailLabel') }}</p>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Social Media -->
            <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
              <h2 class="text-2xl font-bold mb-6">{{ t('contact.social') }}</h2>
              <div class="flex space-x-4">
                <a href="#" class="w-12 h-12 bg-gray-100 dark:bg-gray-700 hover:bg-primary-600 rounded-lg flex items-center justify-center transition-colors">
                  <ion-icon name="logo-github" class="text-xl"></ion-icon>
                </a>
                <a href="#" class="w-12 h-12 bg-gray-100 dark:bg-gray-700 hover:bg-primary-600 rounded-lg flex items-center justify-center transition-colors">
                  <ion-icon name="logo-linkedin" class="text-xl"></ion-icon>
                </a>
                <a href="#" class="w-12 h-12 bg-gray-100 dark:bg-gray-700 hover:bg-primary-600 rounded-lg flex items-center justify-center transition-colors">
                  <ion-icon name="logo-twitter" class="text-xl"></ion-icon>
                </a>
                <a href="#" class="w-12 h-12 bg-gray-100 dark:bg-gray-700 hover:bg-primary-600 rounded-lg flex items-center justify-center transition-colors">
                  <ion-icon name="logo-instagram" class="text-xl"></ion-icon>
                </a>
              </div>
            </div>
            
            <!-- Map Placeholder -->
            <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 mt-8">
              <h2 class="text-2xl font-bold mb-6">Location</h2>
              <div class="bg-gray-200 border-2 border-dashed rounded-xl w-full h-64"></div>
            </div>
          </div>
        </div>
      </div>
    </main>
    <Footer />
  </div>
</template>