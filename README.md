# Modern Portfolio Website

A stunning, responsive portfolio website built with React, TypeScript, Tailwind CSS, and Framer Motion. Features smooth animations, modern UI components, and a professional design that showcases your skills and projects beautifully.

## ✨ Features

-   **Modern Design**: Clean, professional layout with smooth animations
-   **Fully Responsive**: Mobile-first design that looks great on all devices
-   **Interactive Animations**: Powered by Framer Motion for engaging user experience
-   **Form Validation**: Contact form with Zod validation and React Hook Form
-   **Smooth Scrolling**: Navigation with smooth scroll to sections
-   **Dark/Light Mode**: Support for both color schemes
-   **TypeScript**: Full type safety throughout the codebase
-   **Performance Optimized**: Fast loading with optimized images and code splitting

## 🚀 Quick Start

1. **Clone the repository**

    ```bash
    git clone <your-repo-url>
    cd portfolio
    ```

2. **Install dependencies**

    ```bash
    pnpm install
    ```

3. **Start the development server**

    ```bash
    pnpm dev
    ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to see your portfolio

## 🛠️ Tech Stack

-   **Frontend**: React 18, TypeScript
-   **Styling**: Tailwind CSS, Class Variance Authority
-   **Animations**: Framer Motion
-   **Forms**: React Hook Form, Zod validation
-   **Icons**: React Icons
-   **Build Tool**: Vite
-   **Development**: ESLint, TypeScript ESLint

## 📁 Project Structure

```
src/
├── components/
│   ├── sections/
│   │   ├── HeroSection.tsx          # Landing hero section
│   │   ├── TechStackSection.tsx     # Skills and technologies
│   │   ├── ExperienceSection.tsx    # Work experience timeline
│   │   ├── ProjectsSection.tsx      # Project showcase
│   │   └── ContactSection.tsx       # Contact form
│   ├── ui/
│   │   ├── Button.tsx               # Reusable button component
│   │   ├── Card.tsx                 # Card component variants
│   │   └── FormField.tsx            # Form input component
│   └── Navigation.tsx               # Navigation with smooth scroll
├── lib/
│   ├── utils.ts                     # Utility functions
│   ├── validations.ts               # Zod validation schemas
│   └── hooks.ts                     # Custom React hooks
├── types/
│   └── index.ts                     # TypeScript type definitions
├── data/
│   └── portfolio-data.ts            # Portfolio content data
└── App.tsx                          # Main app component
```

## 🎨 Customization

### 1. Update Personal Information

Edit `src/data/portfolio-data.ts` to customize:

-   Personal info (name, title, bio, contact details)
-   Social media links
-   Skills and technologies
-   Work experience
-   Projects and achievements

### 2. Modify Styling

The project uses Tailwind CSS with custom CSS variables defined in `src/index.css`:

-   Colors: Update the CSS custom properties for colors
-   Typography: Modify font families and sizes
-   Spacing: Adjust padding and margins using Tailwind classes

### 3. Add New Sections

1. Create a new component in `src/components/sections/`
2. Import and add it to `App.tsx`
3. Update the navigation data in `portfolio-data.ts`

### 4. Customize Animations

Framer Motion animations can be customized in each component:

-   Update `variants` objects for different animation types
-   Modify `transition` properties for timing
-   Add new animation triggers with `whileInView`, `whileHover`, etc.

## 📱 Responsive Design

The portfolio is built with a mobile-first approach:

-   **Mobile**: 320px and up
-   **Tablet**: 768px and up
-   **Desktop**: 1024px and up
-   **Large Desktop**: 1280px and up

## 🎯 Key Components

### Hero Section

-   Animated avatar with floating effect
-   Gradient text for name
-   Call-to-action buttons
-   Social media links
-   Scroll indicator

### Tech Stack Section

-   Filterable technology cards
-   Animated progress bars
-   Hover effects
-   Category organization

### Experience Section

-   Timeline layout
-   Company logos and details
-   Achievement lists
-   Technology tags

### Projects Section

-   Grid layout with featured projects
-   Filter by status/category
-   Hover animations
-   Live demo and GitHub links

### Contact Section

-   Form validation with Zod
-   Animated form fields
-   Success/error states
-   Contact information display

## 🚀 Deployment

### Build for Production

```bash
pnpm build
```

### Preview Production Build

```bash
pnpm preview
```

### Deploy to Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with automatic builds

### Deploy to Netlify

1. Build the project: `pnpm build`
2. Upload the `dist` folder to Netlify
3. Configure redirects for SPA routing

## 🔧 Development Commands

-   `pnpm dev` - Start development server
-   `pnpm build` - Build for production
-   `pnpm preview` - Preview production build
-   `pnpm lint` - Run ESLint

## 🎨 Design Features

-   **Gradient Backgrounds**: Subtle animated gradients
-   **Glassmorphism**: Modern glass-like card effects
-   **Micro-interactions**: Hover and click animations
-   **Smooth Transitions**: Consistent animation timing
-   **Visual Hierarchy**: Clear typography and spacing
-   **Color Harmony**: Professional color palette

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

If you have any questions or need help customizing the portfolio, feel free to:

-   Open an issue on GitHub
-   Contact me through the portfolio contact form
-   Connect with me on social media

---

Built with ❤️ using React, TypeScript, and Tailwind CSS
