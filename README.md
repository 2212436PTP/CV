# Portfolio Website - Node.js & Frontend Developer

A modern, interactive portfolio website showcasing Node.js backend development and frontend skills with 3D animations, dark/light theme switching, and percentage-based skill visualization.

## 🚀 Features

### Frontend
- **Next.js 15** with React 19
- **TypeScript** for type safety
- **Tailwind CSS 4.x** for styling
- **Framer Motion** for animations
- **Dark/Light Theme** switching
- **Responsive Design** (mobile-first)
- **3D Interactive Elements**
- **Smooth Scrolling**
- **Percentage-based Skills Display**

### Backend API
- **Node.js** with Express.js
- **RESTful API** endpoints
- **Rate Limiting** & Security
- **CORS** configuration
- **Error Handling**
- **Input Validation**
- **API Testing** with Jest

## 📊 Skills Showcase

The portfolio includes percentage-based skill visualization:

### Backend & Node.js
- Node.js (88%)
- Express.js (85%)
- API Development (90%)
- MongoDB (80%)
- PostgreSQL (75%)

### Frontend Development
- React/Next.js (95%)
- TypeScript (85%)
- JavaScript ES6+ (98%)
- HTML5/CSS3 (96%)

### Tools & DevOps
- Git/GitHub (95%)
- Docker (75%)
- AWS (70%)
- CI/CD (72%)

## 🛠️ Tech Stack

**Frontend:**
- Next.js 15.2.4
- React 19
- TypeScript 5
- Tailwind CSS 4.x
- Framer Motion
- Radix UI Components
- next-themes (Dark/Light mode)

**Backend API:**
- Node.js
- Express.js
- Helmet (Security)
- CORS
- Express Rate Limit
- Jest & Supertest (Testing)

**Styling & UI:**
- Custom CSS animations
- Neon glow effects
- Glass morphism
- Geometric shadows
- Responsive design

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or pnpm

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd portfolio-website
```

2. **Install dependencies**
```bash
npm install --legacy-peer-deps
```

3. **Start the development server**
```bash
npm run dev
```

4. **Start the Node.js API (optional)**
```bash
cd api
npm install
npm run dev
```

The website will be available at `http://localhost:3000`
The API will be available at `http://localhost:5000`

## 📁 Project Structure

```
portfolio-website/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout with theme provider
│   ├── page.tsx           # Main page component
│   └── globals.css        # Global styles with theme support
├── components/            # React components
│   ├── hero-section.tsx   # Interactive hero with 3D effects
│   ├── about-section.tsx  # About me section
│   ├── skills-section.tsx # Skills with percentage bars
│   ├── projects-section.tsx # Node.js projects showcase
│   ├── navigation.tsx     # Navigation with theme toggle
│   ├── theme-toggle.tsx   # Dark/light mode switcher
│   └── ui/               # Reusable UI components
├── api/                   # Node.js backend API
│   ├── server.js         # Express.js server
│   ├── package.json      # API dependencies
│   └── server.test.js    # API tests
├── public/               # Static assets
└── styles/              # Additional stylesheets
```

## 🎨 Theme System

The portfolio includes a comprehensive dark/light theme system:

- **Theme Toggle**: Animated switch in navigation
- **Persistent Storage**: Theme preference saved locally
- **System Detection**: Respects OS theme preference
- **Smooth Transitions**: Animated theme switching
- **Custom Variables**: CSS variables for consistent theming

## 🔧 API Endpoints

The included Node.js API demonstrates backend skills:

- `GET /api/health` - Server health check
- `GET /api/skills` - Skills data with percentages
- `GET /api/projects` - Portfolio projects
- `POST /api/contact` - Contact form submission

## 📱 Responsive Design

- **Mobile-First**: Optimized for mobile devices
- **Tablet Support**: Responsive layouts for tablets
- **Desktop Enhanced**: Rich interactions on desktop
- **Cross-Browser**: Compatible with modern browsers

## 🎯 Performance Features

- **Code Splitting**: Automatic code splitting with Next.js
- **Image Optimization**: Next.js image optimization
- **Lazy Loading**: Components loaded as needed
- **Bundle Size**: Optimized for production builds

## 📦 Build & Deployment

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm start
```

### Linting
```bash
npm run lint
```

## 🧪 Testing

### Frontend
The project uses Next.js built-in linting and type checking.

### Backend API
```bash
cd api
npm test
```

## 🌟 Key Highlights

1. **Modern Stack**: Latest Next.js 15 and React 19
2. **Node.js Focus**: Showcases backend development skills
3. **Interactive Design**: 3D animations and smooth transitions
4. **Theme System**: Complete dark/light mode implementation
5. **Performance**: Optimized for speed and SEO
6. **Accessibility**: Built with accessibility in mind
7. **Mobile-First**: Responsive across all devices
8. **Professional**: Production-ready code quality

## 📄 License

This project is for portfolio demonstration purposes.

## 📧 Contact

**Phan Thành Phát**  
Node.js & Frontend Developer  
Email: [your-email@example.com]  
Portfolio: [your-portfolio-url]
