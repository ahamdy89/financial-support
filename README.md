# Support Portal - Financial Assistance Application

## 🎯 Project Overview

Support Portal is a modern, accessible web application designed for managing financial assistance requests. Built with cutting-edge technologies and following best practices for user experience, accessibility, and maintainability.

### 🌟 Key Features

- **Multi-step Financial Form**: Intuitive 3-step application process with validation
- **AI-Powered Writing Assistant**: OpenAI GPT-3.5-turbo integration for content suggestions
- **Responsive Design**: Mobile-first approach with burger menu navigation
- **Internationalization**: Full Arabic and English language support
- **Accessibility Compliant**: WCAG guidelines with ARIA roles and keyboard navigation
- **Modern Architecture**: Component-based structure with TypeScript safety

---

## 🛠 Technology Stack

### Frontend
- **React 19** - Modern UI library with hooks
- **TypeScript** - Type safety and better developer experience
- **Vite** - Lightning-fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Ant Design** - Professional UI component library
- **React Router** - Client-side routing

### Backend & Services
- **OpenAI API** - GPT-3.5-turbo for AI text generation
- **Axios** - HTTP client for API requests
- **JSON Server** - Mock API for development

### Development Tools
- **ESLint** - Code linting and quality
- **Prettier** - Code formatting
- **Docker** - Containerization support

---

## 📁 Project Structure

```
support-portal/
├── app/
│   ├── components/              # Reusable UI components
│   │   ├── BurgerMenu.tsx      # Mobile navigation menu
│   │   ├── SuccessCard.tsx     # Application success display
│   │   └── TextSuggestionModal.tsx # AI writing assistant modal
│   ├── i18n/                   # Internationalization
│   │   ├── ar.ts              # Arabic translations
│   │   ├── en.ts              # English translations
│   │   └── index.tsx          # i18n configuration
│   ├── pages/                  # Page components
│   │   ├── financial-form/    # Multi-step form
│   │   │   ├── index.tsx     # Main form container
│   │   │   ├── step1.tsx     # Personal information
│   │   │   ├── step2.tsx     # Financial information
│   │   │   └── step3.tsx     # Detailed responses with AI
│   │   └── home/              # Landing page
│   │       ├── index.tsx      # Home page component
│   │       └── index.module.css # Home page styles
│   ├── routes/                 # Route definitions
│   │   ├── financial-form.tsx # Form route
│   │   └── home.tsx           # Home route
│   ├── services/               # API and utility services
│   │   ├── http.ts            # HTTP client configuration
│   │   ├── openai.ts          # OpenAI API integration
│   │   └── submissions.ts     # Form submission handling
│   ├── app.css                # Global styles
│   ├── root.module.css        # Root component styles
│   ├── root.tsx               # App root with header/footer
│   └── routes.ts              # Main routing configuration
├── mock/                      # Mock API data
│   └── db.json               # JSON server database
├── public/                    # Static assets
│   ├── images/               # Application images
│   └── favicon.ico           # Site favicon
├── build/                     # Production build output
├── Dockerfile                 # Docker configuration
├── package.json              # Dependencies and scripts
├── tsconfig.json             # TypeScript configuration
├── vite.config.ts            # Vite build configuration
└── README.md                 # Project documentation
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- OpenAI API key (for AI features)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd support-portal
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   VITE_OPENAI_API_KEY=your_openai_api_key_here
   VITE_API_BASE_URL=http://localhost:4000
   ```

4. **Start Development Server**
   ```bash
   npm start
   ```
   This command runs both the React development server and JSON server concurrently.
   - React app: `http://localhost:5173`
   - JSON server: `http://localhost:4000`

5. **Alternative: Start Services Separately**
   ```bash
   # Start React dev server only
   npm run dev
   
   # Start JSON server only (in another terminal)
   npm run mock
   ```

### Production Build
```bash
npm run build
```

---

## 🎨 Features Deep Dive

### 1. Multi-Step Form Process
- **Step 1**: Personal information (name, ID, contact details, location)
- **Step 2**: Financial information (income, employment, dependents)
- **Step 3**: Detailed responses with AI assistance

### 2. AI Writing Assistant
- Context-aware text suggestions using OpenAI GPT-3.5-turbo
- Modal interface for reviewing and editing suggestions
- Field-specific prompts for better relevance
- Error handling and loading states

### 3. Responsive Navigation
- Desktop: Traditional header navigation
- Mobile: Burger menu with slide-out panel
- Full-screen mobile menu with language selection
- Keyboard navigation support (Escape key to close)

### 4. Internationalization
- Arabic and English language support
- RTL (Right-to-Left) layout for Arabic
- Dynamic language switching
- Localized form validation messages

### 5. Accessibility Features
- ARIA roles and labels throughout the application
- Keyboard navigation support
- Screen reader friendly
- Focus management for modals and menus
- Semantic HTML structure

---

## 🔧 Configuration

### Environment Variables
- `VITE_OPENAI_API_KEY`: Required for AI text generation features
- `VITE_API_BASE_URL`: API endpoint (defaults to localhost:4000)

### OpenAI Setup
1. Get API key from [OpenAI Platform](https://platform.openai.com/api-keys)
2. Add to `.env` file
3. AI features will be automatically enabled

---

## 📱 Mobile Experience

The application is fully responsive with a mobile-first approach:

- **Burger Menu**: Clean mobile navigation with full-screen overlay
- **Touch-Friendly**: Large tap targets and intuitive gestures
- **Performance**: Optimized for mobile devices
- **Accessibility**: Mobile screen reader support

---


## Code Quality
- TypeScript for type safety
- ESLint for code linting
- Prettier for consistent formatting
- Component-based architecture for testability

---
