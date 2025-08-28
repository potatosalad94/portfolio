import type { PortfolioData } from "../types";
import avatarImg from "../../public/remi_achji.jpg";

export const portfolioData: PortfolioData = {
    personalInfo: {
        name: "Rémi Achji",
        title: "Senior Frontend Developer",
        tagline:
            "Curious and passionate about building exceptional user experiences",
        bio: "I am a self-taught tech enthusiast and active marketer with over 5 years in Marketing & Client departments of top multinationals, and 5 years of web development experience. I completed an intensive coding bootcamp in Paris. Today as a frontend developer, I am building UAE-based financial products from scratch, delivering high-quality, bug-free code resulting in positive feedback on my design, flawless user collaboration and developed a scalable architecture for future features.",
        avatar: avatarImg,
        email: "achji.remi@gmail.com",
        phone: "+971 58 509 9698",
        location: "Dubai Marina, Dubai, UAE",
        socialLinks: [
            {
                platform: "GitHub",
                url: "https://github.com/remiachji",
                icon: "FaGithub",
            },
            {
                platform: "LinkedIn",
                url: "https://linkedin.com/in/remi-achji",
                icon: "FaLinkedin",
            },
        ],
    },

    technologies: [
        // Frontend
        {
            id: "react",
            name: "ReactJS",
            category: "Frontend",
            // proficiency: 95,
            icon: "FaReact",
            description:
                "Building interactive UIs with hooks and modern patterns",
        },
        {
            id: "typescript",
            name: "TypeScript",
            category: "Frontend",
            // proficiency: 90,
            icon: "SiTypescript",
            description: "Type-safe JavaScript development",
        },
        {
            id: "nextjs",
            name: "Next.js",
            category: "Frontend",
            // proficiency: 85,
            icon: "SiNextdotjs",
            description: "React framework for production",
        },
        {
            id: "html",
            name: "HTML5",
            category: "Frontend",
            // proficiency: 95,
            icon: "FaHtml5",
            description: "Semantic markup and web standards",
        },
        {
            id: "css",
            name: "CSS/SASS",
            category: "Frontend",
            // proficiency: 90,
            icon: "FaCss3Alt",
            description: "Modern CSS and SASS preprocessing",
        },
        {
            id: "tailwind",
            name: "Tailwind CSS",
            category: "Frontend",
            // proficiency: 88,
            icon: "SiTailwindcss",
            description: "Utility-first CSS framework",
        },
        {
            id: "bootstrap",
            name: "Bootstrap",
            category: "Frontend",
            // proficiency: 85,
            icon: "FaBootstrap",
            description: "Responsive CSS framework",
        },

        // Backend & Languages
        {
            id: "javascript",
            name: "JavaScript",
            category: "Backend",
            // proficiency: 92,
            icon: "FaJs",
            description: "Modern ES6+ JavaScript development",
        },
        {
            id: "redux",
            name: "Redux",
            category: "Backend",
            // proficiency: 85,
            icon: "SiRedux",
            description: "State management for React applications",
        },
        {
            id: "api",
            name: "API Integration",
            category: "Backend",
            // proficiency: 88,
            icon: "FaConnectdevelop",
            description: "RESTful and GraphQL API integration",
        },
        {
            id: "websocket",
            name: "WebSocket",
            category: "Backend",
            // proficiency: 80,
            icon: "FaWifi",
            description: "Real-time communication protocols",
        },

        // Database
        {
            id: "databases",
            name: "Databases",
            category: "Database",
            // proficiency: 80,
            icon: "FaDatabase",
            description: "SQL and NoSQL database management",
        },

        // Tools & Development
        {
            id: "git",
            name: "GitHub",
            category: "Tools",
            // proficiency: 90,
            icon: "FaGithub",
            description: "Version control and collaboration",
        },
        {
            id: "figma",
            name: "Figma",
            category: "Design",
            // proficiency: 85,
            icon: "SiFigma",
            description: "UI/UX design and prototyping",
        },
        {
            id: "jira",
            name: "Jira",
            category: "Tools",
            // proficiency: 80,
            icon: "FaJira",
            description: "Project management and issue tracking",
        },
        {
            id: "adobe",
            name: "Adobe Suite",
            category: "Design",
            // proficiency: 75,
            icon: "SiAdobe",
            description: "Creative design tools",
        },
        {
            id: "office",
            name: "Office Suite",
            category: "Tools",
            // proficiency: 90,
            icon: "FaWindows",
            description: "Productivity and documentation",
        },
    ],

    experiences: [
        {
            id: "senior-frontend-evolution",
            company: "Evolution",
            position: "Senior Frontend Developer",
            duration: {
                start: "2021",
                end: "Present",
            },
            location: "Dubai, UAE",
            description:
                "Collaborate closely with design and back-end teams to implement user-facing features that enhance the platform's functionality and usability.",
            achievements: [
                "Develop responsive and intuitive user interfaces using modern front-end technologies such as HTML5, CSS3, and JavaScript libraries like React",
                "Ensure cross-browser compatibility and optimize application performance for seamless user experiences across various devices and platforms",
                "Translate design mockups and wireframes into pixel-perfect UI components, adhering to design guidelines and maintaining consistency throughout the application for both desktop and mobile browser",
                "High-Quality Code Delivery: Delivered high-quality, bug-free code that passed rigorous testing phases, resulting in a stable and reliable platform at launch",
                "Positive Initial Feedback: Received positive initial feedback from beta testers and early users, indicating a successful user interface and experience design",
                "Strong Team Collaboration: Facilitated seamless integration and functionality of user-facing features",
                "Scalable Architecture: Developed a scalable front-end architecture that allows for easy addition of new features and components post-launch",
            ],
            technologies: [
                "React",
                "TypeScript",
                "HTML5",
                "CSS3",
                "JavaScript",
                "Responsive Design",
            ],
            logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=80&h=80&fit=crop",
        },
        {
            id: "emailing-developer-numberly",
            company: "Numberly",
            position: "Emailing Developer",
            duration: {
                start: "2019",
                end: "2021",
            },
            location: "Dubai, UAE",
            description:
                "Numberly is a marketing technology, helping advertisers build long-lasting relationships with their clients.",
            achievements: [
                "Responsible for coding email campaigns using technologies such as HTML5, CSS3, JavaScript, jQuery, and Microsoft SQL Server",
                "Organize, execute, deliver, and follow-up on email campaigns to ensure client satisfaction and goal achievement",
                "Organize and follow-up on key issues that might impact clients, ensuring timely and effective resolutions",
                "Responsible for training, assisting, and supporting internal teams to better address client needs",
                "High Client Satisfaction: Consistently achieved high client satisfaction scores (95%+) through timely delivery and effective execution of email campaigns",
                "Improved Open Rates: Increased open rates by an average of 20% across campaigns by implementing best practices in email design and coding",
                "Campaign Efficiency: Reduced campaign turnaround time by 30% through the development of reusable email templates and streamlined coding practices",
                "Error Reduction: Decreased email delivery errors by 40% by introducing rigorous testing protocols",
                "Enhanced Team Capability: Successfully trained and mentored a junior developer, improving team efficiency and capability to handle complex client requirements",
            ],
            technologies: [
                "HTML5",
                "CSS3",
                "JavaScript",
                "jQuery",
                "Microsoft SQL Server",
            ],
            logo: "https://images.unsplash.com/photo-1549923746-c502d488b3ea?w=80&h=80&fit=crop",
        },
        {
            id: "customer-service-cartier",
            company: "Cartier",
            position: "Customer Service Coordinator",
            duration: {
                start: "2017",
                end: "2019",
            },
            location: "Dubai, UAE",
            description:
                "Operationally supported the implementation of client service strategy with GCC & India boutiques, Technical support for CRM & Cartier.",
            achievements: [
                "Developed content for marketing team (brand book, emailing campaigns, internal newsletters)",
                "Built monthly reports and ensure follow-up of the main indicators linked to client satisfaction",
                "Participated on transversal projects (CRM, Cartier Annual Seminar)",
                "Enhanced Client Satisfaction: Contributed to a 15% increase in client satisfaction scores by effectively supporting the implementation of client service strategies across GCC & India boutiques",
                "Effective Content Development: Created impactful marketing materials and internal newsletters, increasing collaboration engagement by 20%",
                "Insightful Reporting: Developed comprehensive monthly reports that provided actionable insights, leading to a 20% improvement in response times and service quality",
                "Successful Project Implementation: Played a key role in the successful rollout of a new client policy, which improved client personalized services",
                "Cross-Functional Collaboration: Fostered strong collaboration between boutiques, platform teams, and the call center, streamlining operations and enhancing overall service delivery",
            ],
            technologies: [
                "CRM Systems",
                "Microsoft Office",
                "Marketing Automation",
                "Data Analysis",
            ],
            logo: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=80&h=80&fit=crop",
        },
    ],

    education: [
        {
            id: "coding-bootcamp",
            institution: "Coding bootcamp",
            degree: "Full-Stack Developer",
            duration: {
                start: "2019",
                end: "2019",
            },
            location: "Le Wagon, Paris",
            description: "Batch #220 - Le Wagon, Paris - 2019",
        },
        {
            id: "masters-degree",
            institution: "Master's Degree",
            degree: "International Operational Marketing",
            duration: {
                start: "2012",
                end: "2014",
            },
            location: "Nanterre, Paris 10 University",
            description: "Nanterre, Paris 10 University - 2014",
        },
        {
            id: "bachelors-degree",
            institution: "Bachelor's Degree",
            degree: "Business Administration",
            duration: {
                start: "2010",
                end: "2012",
            },
            location: "IAE Gustave Eiffel, Paris 12 University",
        },
        {
            id: "technical-diploma",
            institution: "Technical diploma",
            degree: "Sales & Marketing Techniques",
            duration: {
                start: "2009",
                end: "2011",
            },
            location: "IUT Créteil-Vitry, Paris 12 University - 2011",
        },
    ],

    certificates: [
        {
            id: "react-typescript",
            name: "React & TypeScript",
            issuer: "Udemy",
            date: "2022",
        },
        {
            id: "nextjs-react",
            name: "Next.js 14 & React",
            issuer: "Udemy",
            date: "2022",
        },
        {
            id: "react-course",
            name: "React",
            issuer: "Udemy",
            date: "2021",
        },
    ],

    projects: [
        {
            id: "financial-platform-evolution",
            title: "UAE Financial Platform",
            description:
                "Frontend development for a comprehensive financial platform serving UAE market",
            longDescription:
                "Led the frontend development of a scalable financial platform from scratch, focusing on user experience and performance. Built with React and TypeScript to ensure type safety and maintainability.",
            thumbnail:
                "https://images.unsplash.com/photo-1559526324-593bc073d938?w=600&h=400&fit=crop",
            technologies: [
                "React",
                "TypeScript",
                "HTML5",
                "CSS3",
                "JavaScript",
                "Responsive Design",
            ],
            features: [
                "Responsive user interface design",
                "Cross-browser compatibility",
                "Pixel-perfect UI implementation",
                "Performance optimization",
                "Scalable architecture",
                "Mobile-first approach",
            ],
            links: {},
            status: "completed",
            featured: true,
        },
        {
            id: "email-campaign-platform",
            title: "Email Campaign Management System",
            description:
                "Email marketing platform with advanced campaign management and analytics",
            longDescription:
                "Developed a comprehensive email campaign management system for Numberly, handling high-volume email campaigns with advanced analytics and client management features.",
            thumbnail:
                "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=600&h=400&fit=crop",
            technologies: [
                "HTML5",
                "CSS3",
                "JavaScript",
                "jQuery",
                "Microsoft SQL Server",
            ],
            features: [
                "Email template development",
                "Campaign automation",
                "Client satisfaction tracking",
                "Performance analytics",
                "Cross-email client compatibility",
                "A/B testing capabilities",
            ],
            links: {},
            status: "completed",
            featured: true,
        },
        {
            id: "crm-enhancement-cartier",
            title: "Cartier CRM Enhancement",
            description:
                "Client service optimization and CRM system improvements for luxury retail",
            longDescription:
                "Contributed to the enhancement of Cartier's client service strategy across GCC & India boutiques, including CRM optimization and client satisfaction improvements.",
            thumbnail:
                "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=400&fit=crop",
            technologies: [
                "CRM Systems",
                "Microsoft Office",
                "Marketing Automation",
                "Data Analysis",
            ],
            features: [
                "Client satisfaction tracking",
                "Marketing campaign development",
                "Cross-regional coordination",
                "Performance reporting",
                "Process optimization",
                "Team collaboration tools",
            ],
            links: {},
            status: "completed",
            featured: false,
        },
        {
            id: "portfolio-website",
            title: "Personal Portfolio Website",
            description:
                "Modern, responsive portfolio website built with React and TypeScript",
            longDescription:
                "A fully responsive portfolio website showcasing my work and skills, built with modern technologies and best practices in frontend development.",
            thumbnail:
                "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop",
            technologies: [
                "React",
                "TypeScript",
                "Tailwind CSS",
                "Framer Motion",
                "React Hook Form",
                "Zod",
            ],
            features: [
                "Responsive design",
                "Smooth animations",
                "Contact form validation",
                "Dark/light mode support",
                "SEO optimization",
                "Performance optimization",
            ],
            links: {
                github: "https://github.com/remiachji/portfolio",
            },
            status: "completed",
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
