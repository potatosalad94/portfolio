export interface PersonalInfo {
    name: string;
    title: string;
    tagline: string;
    bio: string;
    avatar: string;
    email: string;
    phone?: string;
    location: string;
    socialLinks: SocialLink[];
}

export interface SocialLink {
    platform: string;
    url: string;
    icon: string;
}

export interface Technology {
    id: string;
    name: string;
    category: TechCategory;
    // proficiency: number; // 0-100
    icon: string;
    description?: string;
}

export type TechCategory =
    | "Frontend"
    | "Backend"
    | "Tools"
    | "Design"
    | "Database"
    | "Mobile";

export interface Experience {
    id: string;
    company: string;
    position: string;
    duration: {
        start: string;
        end: string | "Present";
    };
    location: string;
    description: string;
    achievements: string[];
    technologies: string[];
    logo?: string;
}

export interface Education {
    id: string;
    institution: string;
    degree: string;
    field?: string;
    duration: {
        start: string;
        end: string;
    };
    location: string;
    description?: string;
    logo?: string;
}

export interface Certificate {
    id: string;
    name: string;
    issuer: string;
    date: string;
    description?: string;
}

export interface Project {
    id: string;
    title: string;
    description: string;
    longDescription?: string;
    thumbnail: string;
    images?: string[];
    technologies: string[];
    features: string[];
    links: {
        demo?: string;
        github?: string;
        website?: string;
    };
    status: "completed" | "in-progress" | "planned";
    featured: boolean;
}

export interface ContactFormData {
    name: string;
    email: string;
    subject: string;
    message: string;
}

export interface NavigationItem {
    id: string;
    label: string;
    href: string;
}

export interface PortfolioData {
    personalInfo: PersonalInfo;
    technologies: Technology[];
    experiences: Experience[];
    education: Education[];
    certificates: Certificate[];
    projects: Project[];
    navigation: NavigationItem[];
}

// Animation variants types
export interface AnimationVariants {
    hidden: any;
    visible: any;
}

// Form validation error type
export interface FormErrors {
    [key: string]: string | undefined;
}
