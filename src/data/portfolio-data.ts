import type { PortfolioData } from "../types";

export const portfolioData: PortfolioData = {
    personalInfo: {
        name: "Alex Johnson",
        title: "Senior Full-Stack Developer",
        tagline: "Building digital experiences that matter",
        bio: "Passionate full-stack developer with 5+ years of experience creating scalable web applications. I specialize in React, TypeScript, and Node.js, with a keen eye for user experience and performance optimization.",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
        email: "alex.johnson@example.com",
        phone: "+1 (555) 123-4567",
        location: "San Francisco, CA",
        socialLinks: [
            {
                platform: "GitHub",
                url: "https://github.com/alexjohnson",
                icon: "FaGithub",
            },
            {
                platform: "LinkedIn",
                url: "https://linkedin.com/in/alexjohnson",
                icon: "FaLinkedin",
            },
            {
                platform: "Twitter",
                url: "https://twitter.com/alexjohnson",
                icon: "FaTwitter",
            },
            {
                platform: "Dribbble",
                url: "https://dribbble.com/alexjohnson",
                icon: "FaDribbble",
            },
        ],
    },

    technologies: [
        // Frontend
        {
            id: "react",
            name: "React",
            category: "Frontend",
            proficiency: 95,
            icon: "FaReact",
            description:
                "Building interactive UIs with hooks and modern patterns",
        },
        {
            id: "typescript",
            name: "TypeScript",
            category: "Frontend",
            proficiency: 90,
            icon: "SiTypescript",
            description: "Type-safe JavaScript development",
        },
        {
            id: "nextjs",
            name: "Next.js",
            category: "Frontend",
            proficiency: 88,
            icon: "SiNextdotjs",
            description: "Full-stack React framework",
        },
        {
            id: "tailwind",
            name: "Tailwind CSS",
            category: "Frontend",
            proficiency: 92,
            icon: "SiTailwindcss",
            description: "Utility-first CSS framework",
        },
        {
            id: "vue",
            name: "Vue.js",
            category: "Frontend",
            proficiency: 75,
            icon: "FaVuejs",
            description: "Progressive JavaScript framework",
        },

        // Backend
        {
            id: "nodejs",
            name: "Node.js",
            category: "Backend",
            proficiency: 85,
            icon: "FaNodeJs",
            description: "Server-side JavaScript runtime",
        },
        {
            id: "express",
            name: "Express.js",
            category: "Backend",
            proficiency: 88,
            icon: "SiExpress",
            description: "Web application framework for Node.js",
        },
        {
            id: "graphql",
            name: "GraphQL",
            category: "Backend",
            proficiency: 80,
            icon: "SiGraphql",
            description: "Query language for APIs",
        },
        {
            id: "python",
            name: "Python",
            category: "Backend",
            proficiency: 82,
            icon: "FaPython",
            description: "Versatile programming language",
        },

        // Database
        {
            id: "postgresql",
            name: "PostgreSQL",
            category: "Database",
            proficiency: 85,
            icon: "SiPostgresql",
            description: "Advanced open source database",
        },
        {
            id: "mongodb",
            name: "MongoDB",
            category: "Database",
            proficiency: 78,
            icon: "SiMongodb",
            description: "NoSQL document database",
        },
        {
            id: "redis",
            name: "Redis",
            category: "Database",
            proficiency: 70,
            icon: "SiRedis",
            description: "In-memory data structure store",
        },

        // Tools
        {
            id: "git",
            name: "Git",
            category: "Tools",
            proficiency: 90,
            icon: "FaGitAlt",
            description: "Version control system",
        },
        {
            id: "docker",
            name: "Docker",
            category: "Tools",
            proficiency: 80,
            icon: "FaDocker",
            description: "Containerization platform",
        },
        {
            id: "aws",
            name: "AWS",
            category: "Tools",
            proficiency: 75,
            icon: "FaAws",
            description: "Cloud computing services",
        },

        // Design
        {
            id: "figma",
            name: "Figma",
            category: "Design",
            proficiency: 85,
            icon: "SiFigma",
            description: "Collaborative design tool",
        },
        {
            id: "sketch",
            name: "Sketch",
            category: "Design",
            proficiency: 70,
            icon: "SiSketch",
            description: "Digital design toolkit",
        },
    ],

    experiences: [
        {
            id: "senior-dev-techcorp",
            company: "TechCorp Solutions",
            position: "Senior Full-Stack Developer",
            duration: {
                start: "Jan 2022",
                end: "Present",
            },
            location: "San Francisco, CA",
            description:
                "Leading development of enterprise-level web applications serving 100K+ users.",
            achievements: [
                "Architected and built a microservices-based e-commerce platform that increased conversion rates by 35%",
                "Led a team of 5 developers in migrating legacy PHP application to modern React/Node.js stack",
                "Implemented automated testing and CI/CD pipelines, reducing deployment time by 60%",
                "Optimized database queries and application performance, achieving 40% faster load times",
            ],
            technologies: [
                "React",
                "TypeScript",
                "Node.js",
                "PostgreSQL",
                "AWS",
                "Docker",
            ],
            logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=80&h=80&fit=crop",
        },
        {
            id: "fullstack-dev-startup",
            company: "InnovateLabs",
            position: "Full-Stack Developer",
            duration: {
                start: "Mar 2020",
                end: "Dec 2021",
            },
            location: "Remote",
            description:
                "Built and maintained multiple client projects from concept to deployment.",
            achievements: [
                "Developed 8+ client websites and web applications using modern frameworks",
                "Created reusable component library that reduced development time by 50%",
                "Implemented real-time features using WebSocket technology",
                "Collaborated with design team to ensure pixel-perfect implementations",
            ],
            technologies: [
                "React",
                "Vue.js",
                "Express.js",
                "MongoDB",
                "GraphQL",
            ],
            logo: "https://images.unsplash.com/photo-1549923746-c502d488b3ea?w=80&h=80&fit=crop",
        },
        {
            id: "junior-dev-agency",
            company: "Digital Creative Agency",
            position: "Junior Frontend Developer",
            duration: {
                start: "Jun 2019",
                end: "Feb 2020",
            },
            location: "New York, NY",
            description:
                "Focused on frontend development and responsive web design.",
            achievements: [
                "Built responsive websites for 20+ clients across various industries",
                "Improved website performance scores by implementing modern optimization techniques",
                "Collaborated with designers to create interactive user interfaces",
                "Maintained and updated existing client websites",
            ],
            technologies: ["HTML", "CSS", "JavaScript", "React", "Sass"],
            logo: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=80&h=80&fit=crop",
        },
    ],

    projects: [
        {
            id: "ecommerce-platform",
            title: "E-Commerce Platform",
            description:
                "A full-stack e-commerce solution with modern UI and robust backend",
            longDescription:
                "Built a comprehensive e-commerce platform featuring user authentication, product catalog, shopping cart, payment integration, and admin dashboard. The platform handles thousands of products and processes hundreds of orders daily.",
            thumbnail:
                "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
            images: [
                "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop",
                "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop",
            ],
            technologies: [
                "React",
                "TypeScript",
                "Node.js",
                "PostgreSQL",
                "Stripe",
                "AWS",
            ],
            features: [
                "User authentication and authorization",
                "Product catalog with search and filtering",
                "Shopping cart and checkout process",
                "Payment integration with Stripe",
                "Admin dashboard for inventory management",
                "Order tracking and management",
            ],
            links: {
                demo: "https://ecommerce-demo.example.com",
                github: "https://github.com/alexjohnson/ecommerce-platform",
                website: "https://ecommerce.example.com",
            },
            status: "completed",
            featured: true,
        },
        {
            id: "task-management-app",
            title: "Task Management App",
            description:
                "Collaborative task management application with real-time updates",
            longDescription:
                "A productivity app that allows teams to create, assign, and track tasks in real-time. Features include drag-and-drop kanban boards, time tracking, file attachments, and team collaboration tools.",
            thumbnail:
                "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop",
            technologies: [
                "React",
                "Node.js",
                "Socket.io",
                "MongoDB",
                "Express.js",
            ],
            features: [
                "Real-time collaboration",
                "Drag-and-drop kanban boards",
                "Time tracking",
                "File attachments",
                "Team management",
                "Progress analytics",
            ],
            links: {
                demo: "https://taskapp-demo.example.com",
                github: "https://github.com/alexjohnson/task-management",
            },
            status: "completed",
            featured: true,
        },
        {
            id: "weather-dashboard",
            title: "Weather Dashboard",
            description:
                "Beautiful weather application with location-based forecasts",
            longDescription:
                "A responsive weather dashboard that provides current conditions and 7-day forecasts for any location. Features interactive maps, weather alerts, and personalized recommendations.",
            thumbnail:
                "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=600&h=400&fit=crop",
            technologies: [
                "React",
                "TypeScript",
                "Weather API",
                "Chart.js",
                "Geolocation",
            ],
            features: [
                "Current weather conditions",
                "7-day forecast",
                "Interactive weather maps",
                "Location-based search",
                "Weather alerts",
                "Historical data charts",
            ],
            links: {
                demo: "https://weather-dashboard.example.com",
                github: "https://github.com/alexjohnson/weather-dashboard",
            },
            status: "completed",
            featured: false,
        },
        {
            id: "blog-platform",
            title: "Blog Platform",
            description:
                "Modern blogging platform with markdown support and SEO optimization",
            longDescription:
                "A content management system for bloggers featuring markdown editing, SEO optimization, comment system, and social sharing. Built with performance and user experience in mind.",
            thumbnail:
                "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=600&h=400&fit=crop",
            technologies: [
                "Next.js",
                "TypeScript",
                "Prisma",
                "PostgreSQL",
                "Tailwind CSS",
            ],
            features: [
                "Markdown editor",
                "SEO optimization",
                "Comment system",
                "Social sharing",
                "Tag management",
                "Analytics dashboard",
            ],
            links: {
                demo: "https://blog-platform.example.com",
                github: "https://github.com/alexjohnson/blog-platform",
            },
            status: "in-progress",
            featured: true,
        },
    ],

    navigation: [
        { id: "hero", label: "Home", href: "#hero" },
        { id: "tech-stack", label: "Skills", href: "#tech-stack" },
        { id: "experience", label: "Experience", href: "#experience" },
        { id: "projects", label: "Projects", href: "#projects" },
        { id: "contact", label: "Contact", href: "#contact" },
    ],
};
