# Modular Portfolio Website

A modern, responsive portfolio website built with Vue 3, TypeScript, Tailwind CSS, and Vue I18n for internationalization. This project features 6 pages with full multi-language support (English, Turkish, Spanish).

## Features

- **Vue 3** with Composition API
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Vue Router** for navigation
- **Pinia** for state management
- **Vue I18n** for internationalization (EN/TR/ES)
- **Responsive Design** - Mobile-first approach
- **Dark/Light Theme** toggle
- **6 Pages**:
  - Home Page
  - About Page
  - Projects/Portfolio Page
  - Services Page
  - Blog Page
  - Contact Page

## Project Setup

```bash
# Install dependencies
npm install

# Compile and hot-reload for development
npm run dev

# Compile and minify for production
npm run build

# Run unit tests
npm run test:unit

# Lint and fix files
npm run lint

# Format files
npm run format
```

## Project Structure

```
src/
├── assets/              # Static assets
├── components/          # Vue components
│   ├── common/          # Header, Footer, Layout components
│   ├── ui/              # Button, Card, Modal, Input base components
│   └── sections/        # Hero, About, Projects specific sections
├── views/               # Page components (router views)
├── composables/         # Custom composition functions
├── utils/               # Helper functions and utilities
├── data/                # Mock data and constants
├── locales/             # Translation files
├── stores/              # Pinia stores
├── router/              # Vue Router configuration
├── App.vue              # Root component
└── main.ts              # Entry point
```

## Internationalization

The website supports 3 languages:
- English (EN)
- Turkish (TR)
- Spanish (ES)

Language can be switched using the dropdown in the header. All content is translated, including form validation messages.

## Technologies Used

- Vue 3 + TypeScript
- Vue Router
- Pinia (State Management)
- Vue I18n
- Tailwind CSS
- Vite (Build Tool)
- Vitest (Unit Testing)
- ESLint + Prettier (Code Quality)

## License

This project is open source and available under the MIT License.