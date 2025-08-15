import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createI18n } from 'vue-i18n'

import App from './App.vue'
import router from './router'

// Translation files
const translations = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      projects: "Projects",
      services: "Services",
      blog: "Blog",
      contact: "Contact"
    },
    hero: {
      title: "Welcome to My Portfolio",
      subtitle: "I create amazing digital experiences",
      cta: "Get In Touch",
      scroll: "Scroll to explore"
    },
    about: {
      title: "About Me",
      bio: "I'm a passionate software developer with expertise in creating modern web applications. With over 5 years of experience, I specialize in Vue.js, React, and Node.js technologies.",
      skillsTitle: "My Skills",
      experienceTitle: "Experience",
      educationTitle: "Education",
      resume: "Download Resume",
      years: "Years of Experience",
      projects: "Projects Completed",
      clients: "Happy Clients"
    },
    projects: {
      title: "My Projects",
      all: "All",
      web: "Web Apps",
      mobile: "Mobile Apps",
      backend: "Backend",
      search: "Search projects...",
      view: "View Project"
    },
    services: {
      title: "My Services",
      web: {
        title: "Web Development",
        description: "Creating responsive and modern websites using the latest technologies."
      },
      mobile: {
        title: "Mobile Development",
        description: "Building cross-platform mobile applications with intuitive user interfaces."
      },
      ui: {
        title: "UI/UX Design",
        description: "Designing beautiful and user-friendly interfaces that enhance user experience."
      },
      consultation: {
        title: "Tech Consultation",
        description: "Providing expert advice on technology choices and implementation strategies."
      },
      pricing: {
        title: "Pricing Plans",
        basic: "Basic",
        pro: "Professional",
        enterprise: "Enterprise"
      }
    },
    blog: {
      title: "Latest Blog Posts",
      read: "Read More",
      search: "Search posts...",
      category: "Category",
      all: "All Posts"
    },
    contact: {
      title: "Get In Touch",
      name: "Your Name",
      email: "Your Email",
      subject: "Subject",
      message: "Your Message",
      send: "Send Message",
      info: "Contact Information",
      address: "123 Developer Street, Tech City",
      phone: "+1 (555) 123-4567",
      emailLabel: "contact@example.com",
      social: "Follow Me"
    },
    forms: {
      validation: {
        required: "This field is required",
        email: "Please enter a valid email",
        minLength: "Minimum {count} characters required"
      }
    }
  },
  tr: {
    nav: {
      home: "Ana Sayfa",
      about: "Hakkımda",
      projects: "Projeler",
      services: "Hizmetler",
      blog: "Blog",
      contact: "İletişim"
    },
    hero: {
      title: "Portföyüme Hoş Geldiniz",
      subtitle: "Harika dijital deneyimler yaratıyorum",
      cta: "İletişime Geçin",
      scroll: "Keşfetmek için kaydırın"
    },
    about: {
      title: "Hakkımda",
      bio: "Modern web uygulamaları oluşturmak konusunda uzmanlaşmış tutkulu bir yazılım geliştiriciyim. 5 yılı aşkın deneyimle Vue.js, React ve Node.js teknolojilerinde uzmanlaşmış durumdayım.",
      skillsTitle: "Yeteneklerim",
      experienceTitle: "Deneyim",
      educationTitle: "Eğitim",
      resume: "Özgeçmişi İndir",
      years: "Yıllık Deneyim",
      projects: "Tamamlanan Projeler",
      clients: "Mutlu Müşteriler"
    },
    projects: {
      title: "Projelerim",
      all: "Tümü",
      web: "Web Uygulamaları",
      mobile: "Mobil Uygulamalar",
      backend: "Arka Uç",
      search: "Projelerde ara...",
      view: "Projeyi Görüntüle"
    },
    services: {
      title: "Hizmetlerim",
      web: {
        title: "Web Geliştirme",
        description: "En yeni teknolojileri kullanarak duyarlı ve modern web siteleri oluşturma."
      },
      mobile: {
        title: "Mobil Geliştirme",
        description: "Sezgisel kullanıcı arayüzlerine sahip çapraz platform mobil uygulamalar geliştirme."
      },
      ui: {
        title: "UI/UX Tasarımı",
        description: "Kullanıcı deneyimini artıran güzel ve kullanıcı dostu arayüzler tasarlama."
      },
      consultation: {
        title: "Teknoloji Danışmanlığı",
        description: "Teknoloji seçimleri ve uygulama stratejileri konusunda uzman tavsiyeler sunma."
      },
      pricing: {
        title: "Fiyatlandırma Planları",
        basic: "Temel",
        pro: "Profesyonel",
        enterprise: "Kurumsal"
      }
    },
    blog: {
      title: "Son Blog Yazıları",
      read: "Devamını Oku",
      search: "Yazılarda ara...",
      category: "Kategori",
      all: "Tüm Yazılar"
    },
    contact: {
      title: "İletişime Geçin",
      name: "Adınız",
      email: "E-posta Adresiniz",
      subject: "Konu",
      message: "Mesajınız",
      send: "Mesaj Gönder",
      info: "İletişim Bilgileri",
      address: "123 Geliştirici Caddesi, Teknoloji Şehri",
      phone: "+90 (555) 123-4567",
      emailLabel: "iletisim@ornek.com",
      social: "Beni Takip Edin"
    },
    forms: {
      validation: {
        required: "Bu alan zorunludur",
        email: "Lütfen geçerli bir e-posta girin",
        minLength: "Minimum {count} karakter gerekli"
      }
    }
  },
  es: {
    nav: {
      home: "Inicio",
      about: "Acerca de",
      projects: "Proyectos",
      services: "Servicios",
      blog: "Blog",
      contact: "Contacto"
    },
    hero: {
      title: "Bienvenido a Mi Portafolio",
      subtitle: "Creo experiencias digitales increíbles",
      cta: "Ponte en Contacto",
      scroll: "Desplázate para explorar"
    },
    about: {
      title: "Acerca de Mí",
      bio: "Soy un desarrollador de software apasionado con experiencia en la creación de aplicaciones web modernas. Con más de 5 años de experiencia, me especializo en tecnologías Vue.js, React y Node.js.",
      skillsTitle: "Mis Habilidades",
      experienceTitle: "Experiencia",
      educationTitle: "Educación",
      resume: "Descargar Currículum",
      years: "Años de Experiencia",
      projects: "Proyectos Completados",
      clients: "Clientes Satisfechos"
    },
    projects: {
      title: "Mis Proyectos",
      all: "Todos",
      web: "Aplicaciones Web",
      mobile: "Aplicaciones Móviles",
      backend: "Backend",
      search: "Buscar proyectos...",
      view: "Ver Proyecto"
    },
    services: {
      title: "Mis Servicios",
      web: {
        title: "Desarrollo Web",
        description: "Creación de sitios web responsivos y modernos utilizando las últimas tecnologias."
      },
      mobile: {
        title: "Desarrollo Móvil",
        description: "Desarrollo de aplicaciones móviles multiplataforma con interfaces de usuario intuitivas."
      },
      ui: {
        title: "Diseño UI/UX",
        description: "Diseño de interfaces hermosas y fáciles de usar que mejoran la experiencia del usuario."
      },
      consultation: {
        title: "Consultoría Tecnológica",
        description: "Asesoramiento experto en elecciones tecnológicas y estrategias de implementación."
      },
      pricing: {
        title: "Planes de Precios",
        basic: "Básico",
        pro: "Profesional",
        enterprise: "Empresa"
      }
    },
    blog: {
      title: "Últimas Publicaciones del Blog",
      read: "Leer Más",
      search: "Buscar publicaciones...",
      category: "Categoría",
      all: "Todas las Publicaciones"
    },
    contact: {
      title: "Ponte en Contacto",
      name: "Tu Nombre",
      email: "Tu Correo Electrónico",
      subject: "Asunto",
      message: "Tu Mensaje",
      send: "Enviar Mensaje",
      info: "Información de Contacto",
      address: "123 Calle del Desarrollador, Ciudad Tecnológica",
      phone: "+34 (555) 123-4567",
      emailLabel: "contacto@ejemplo.com",
      social: "Sígueme"
    },
    forms: {
      validation: {
        required: "Este campo es obligatorio",
        email: "Por favor, introduce un correo electrónico válido",
        minLength: "Se requieren mínimo {count} caracteres"
      }
    }
  }
}

const i18n = createI18n({
  locale: 'en',
  fallbackLocale: 'en',
  messages: translations
})

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(i18n)

app.mount('#app')