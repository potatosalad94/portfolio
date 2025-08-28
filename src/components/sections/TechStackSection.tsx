import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    FaReact,
    FaNodeJs,
    FaVuejs,
    FaPython,
    FaGitAlt,
    FaDocker,
    FaAws,
} from "react-icons/fa";
import {
    SiTypescript,
    SiNextdotjs,
    SiTailwindcss,
    SiExpress,
    SiGraphql,
    SiPostgresql,
    SiMongodb,
    SiRedis,
    SiFigma,
    SiSketch,
} from "react-icons/si";
import { Card } from "../ui/Card";
import { portfolioData } from "../../data/portfolio-data";
import type { TechCategory, Technology } from "../../types";

const techIcons = {
    FaReact,
    FaNodeJs,
    FaVuejs,
    FaPython,
    FaGitAlt,
    FaDocker,
    FaAws,
    SiTypescript,
    SiNextdotjs,
    SiTailwindcss,
    SiExpress,
    SiGraphql,
    SiPostgresql,
    SiMongodb,
    SiRedis,
    SiFigma,
    SiSketch,
};

interface SkillCardProps {
    tech: Technology;
    index: number;
}

const SkillCard: React.FC<SkillCardProps> = ({ tech, index }) => {
    const IconComponent = techIcons[tech.icon as keyof typeof techIcons];

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: "easeOut",
            }}
        >
            <Card
                variant="outlined"
                className="group cursor-pointer transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
            >
                <div className="flex flex-col items-center p-6">
                    {/* Icon */}
                    <motion.div
                        whileHover={{
                            scale: 1.1,
                            rotate: [0, -10, 10, 0],
                            transition: { duration: 0.5 },
                        }}
                        className="mb-4 p-3 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300"
                    >
                        <IconComponent className="w-8 h-8 text-primary" />
                    </motion.div>

                    {/* Name */}
                    <h3 className="font-semibold text-lg mb-2 text-center group-hover:text-primary transition-colors duration-300">
                        {tech.name}
                    </h3>

                    {/* Description */}
                    {tech.description && (
                        <p className="text-sm text-muted-foreground text-center mb-4 line-clamp-2">
                            {tech.description}
                        </p>
                    )}

                    {/* Proficiency Bar */}
                    <div className="w-full">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-sm font-medium">
                                Proficiency
                            </span>
                            <span className="text-sm font-semibold text-primary">
                                {tech.proficiency}%
                            </span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: `${tech.proficiency}%` }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 1.5,
                                    delay: index * 0.1 + 0.5,
                                    ease: "easeOut",
                                }}
                                className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                            />
                        </div>
                    </div>
                </div>
            </Card>
        </motion.div>
    );
};

const TechStackSection: React.FC = () => {
    const [selectedCategory, setSelectedCategory] = useState<
        TechCategory | "All"
    >("All");
    const technologies = portfolioData.technologies;

    const categories: (TechCategory | "All")[] = [
        "All",
        "Frontend",
        "Backend",
        "Database",
        "Tools",
        "Design",
    ];

    const filteredTechnologies =
        selectedCategory === "All"
            ? technologies
            : technologies.filter((tech) => tech.category === selectedCategory);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const categoryVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5 },
        },
    };

    return (
        <section id="tech-stack" className="py-20 bg-muted/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                        Tech Stack & Skills
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Technologies and tools I use to bring ideas to life
                    </p>
                </motion.div>

                {/* Category Filter */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="flex flex-wrap justify-center gap-4 mb-12"
                >
                    {categories.map((category) => (
                        <motion.button
                            key={category}
                            variants={categoryVariants}
                            onClick={() => setSelectedCategory(category)}
                            className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                                selectedCategory === category
                                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                                    : "bg-background text-foreground hover:bg-primary/10 hover:text-primary border border-border"
                            }`}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            {category}
                        </motion.button>
                    ))}
                </motion.div>

                {/* Technologies Grid */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={selectedCategory}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.5 }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                    >
                        {filteredTechnologies.map((tech, index) => (
                            <SkillCard
                                key={tech.id}
                                tech={tech}
                                index={index}
                            />
                        ))}
                    </motion.div>
                </AnimatePresence>

                {/* Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                    <Card variant="outlined" className="text-center">
                        <div className="p-6">
                            <motion.div
                                initial={{ scale: 0 }}
                                whileInView={{ scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.7 }}
                                className="text-3xl font-bold text-primary mb-2"
                            >
                                {technologies.length}+
                            </motion.div>
                            <p className="text-muted-foreground">
                                Technologies Mastered
                            </p>
                        </div>
                    </Card>

                    <Card variant="outlined" className="text-center">
                        <div className="p-6">
                            <motion.div
                                initial={{ scale: 0 }}
                                whileInView={{ scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.8 }}
                                className="text-3xl font-bold text-primary mb-2"
                            >
                                5+
                            </motion.div>
                            <p className="text-muted-foreground">
                                Years of Experience
                            </p>
                        </div>
                    </Card>

                    <Card variant="outlined" className="text-center">
                        <div className="p-6">
                            <motion.div
                                initial={{ scale: 0 }}
                                whileInView={{ scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.9 }}
                                className="text-3xl font-bold text-primary mb-2"
                            >
                                50+
                            </motion.div>
                            <p className="text-muted-foreground">
                                Projects Completed
                            </p>
                        </div>
                    </Card>
                </motion.div>
            </div>
        </section>
    );
};

export default TechStackSection;
