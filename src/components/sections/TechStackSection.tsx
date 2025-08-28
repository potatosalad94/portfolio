import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
    FaReact,
    FaNodeJs,
    FaVuejs,
    FaPython,
    FaGitAlt,
    FaDocker,
    FaAws,
    FaHtml5,
    FaCss3Alt,
    FaBootstrap,
    FaJs,
    FaConnectdevelop,
    FaWifi,
    FaDatabase,
    FaGithub,
    FaJira,
    FaWindows,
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
    SiRedux,
    SiAdobe,
    // SiMicrosoftoffice,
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
    FaHtml5,
    FaCss3Alt,
    FaBootstrap,
    FaJs,
    FaConnectdevelop,
    FaWifi,
    FaDatabase,
    FaGithub,
    FaJira,
    FaWindows,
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
    SiRedux,
    SiAdobe,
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
                className={`
                  group cursor-pointer transition-all duration-300
                  hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10
                `}
            >
                <div className="flex flex-col items-center p-6">
                    {/* Icon */}
                    <motion.div
                        whileHover={{
                            scale: 1.1,
                            rotate: [0, -10, 10, 0],
                            transition: { duration: 0.5 },
                        }}
                        className={`
                          mb-4 rounded-full bg-primary/10 p-3 transition-colors duration-300
                          group-hover:bg-primary/20
                        `}
                    >
                        <IconComponent className="h-8 w-8 text-primary" />
                    </motion.div>

                    {/* Name */}
                    <h3
                        className={`
                          mb-2 text-center text-lg font-semibold transition-colors duration-300
                          group-hover:text-primary
                        `}
                    >
                        {tech.name}
                    </h3>

                    {/* Description */}
                    {tech.description && (
                        <p className="mb-4 line-clamp-2 text-center text-sm text-muted-foreground">
                            {tech.description}
                        </p>
                    )}

                    {/* Proficiency Bar */}
                    <div className="w-full">
                        <div className="mb-2 flex items-center justify-between">
                            <span className="text-sm font-medium">
                                Proficiency
                            </span>
                            <span className="text-sm font-semibold text-primary">
                                {tech.proficiency}%
                            </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: `${tech.proficiency}%` }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 1.5,
                                    delay: index * 0.1 + 0.5,
                                    ease: "easeOut",
                                }}
                                className={`
                                  h-full rounded-full bg-gradient-to-r from-primary to-secondary
                                `}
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
        <section id="tech-stack" className="bg-muted/30 py-20">
            <div
                className={`
                  mx-auto max-w-7xl px-4
                  sm:px-6
                  lg:px-8
                `}
            >
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 text-center"
                >
                    <h2
                        className={`
                          mb-4 text-3xl font-bold text-foreground
                          md:text-4xl
                        `}
                    >
                        Tech Stack & Skills
                    </h2>
                    <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                        Technologies and tools I use to bring ideas to life
                    </p>
                </motion.div>

                {/* Category Filter */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="mb-12 flex flex-wrap justify-center gap-4"
                >
                    {categories.map((category) => (
                        <motion.button
                            key={category}
                            variants={categoryVariants}
                            onClick={() => setSelectedCategory(category)}
                            className={`
                              rounded-full px-6 py-3 font-medium transition-all duration-300
                              ${
                                  selectedCategory === category
                                      ? `
                                        bg-primary text-primary-foreground shadow-lg
                                        shadow-primary/25
                                      `
                                      : `
                                        border border-border bg-background text-foreground
                                        hover:bg-primary/10 hover:text-primary
                                      `
                              }
                            `}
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
                        className={`
                          grid grid-cols-1 gap-6
                          md:grid-cols-2
                          lg:grid-cols-3
                          xl:grid-cols-4
                        `}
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
                    className={`
                      mt-16 grid grid-cols-1 gap-8
                      md:grid-cols-3
                    `}
                >
                    <Card variant="outlined" className="text-center">
                        <div className="p-6">
                            <motion.div
                                initial={{ scale: 0 }}
                                whileInView={{ scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.7 }}
                                className="mb-2 text-3xl font-bold text-primary"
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
                                className="mb-2 text-3xl font-bold text-primary"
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
                                className="mb-2 text-3xl font-bold text-primary"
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
