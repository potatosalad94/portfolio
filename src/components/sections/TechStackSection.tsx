import React, { useState } from "react";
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
import { cn } from "../../lib/utils";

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
}

const SkillCard: React.FC<SkillCardProps> = ({ tech }) => {
    const IconComponent = techIcons[tech.icon as keyof typeof techIcons];

    return (
        <div className="group">
            <Card
                variant="outlined"
                className={`
                  h-full transition-shadow
                  hover:shadow-md
                `}
            >
                <div className="p-4 text-center">
                    <div
                        className={`
                          mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-lg
                          bg-primary/10 transition-colors
                          group-hover:bg-primary/20
                        `}
                    >
                        <IconComponent className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="mb-2 font-medium text-foreground">
                        {tech.name}
                    </h3>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                        {tech.description}
                    </p>
                </div>
            </Card>
        </div>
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

    return (
        <section id="tech-stack" className="bg-muted/20 py-20">
            <div
                className={`
                  mx-auto max-w-6xl px-4
                  sm:px-6
                  lg:px-8
                `}
            >
                {/* Section Header */}
                <div className="mb-12 text-center">
                    <h2 className="mb-4 text-3xl font-bold text-foreground">
                        Technologies & Tools
                    </h2>
                    <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                        Modern technologies I use to build performant and
                        scalable applications
                    </p>
                </div>

                {/* Category Filter */}
                <div className="mb-12 flex flex-wrap justify-center gap-3">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={cn(
                                "rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                                selectedCategory === category
                                    ? "bg-primary text-primary-foreground"
                                    : `
                                      border border-border bg-background text-muted-foreground
                                      hover:border-primary/50 hover:text-foreground
                                    `
                            )}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Technologies Grid */}
                <div
                    className={`
                      grid grid-cols-2 gap-4
                      md:grid-cols-3
                      lg:grid-cols-4
                    `}
                >
                    {filteredTechnologies.map((tech) => (
                        <SkillCard key={tech.id} tech={tech} />
                    ))}
                </div>

                {/* Stats */}
                {/* <motion.div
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
                </motion.div> */}
            </div>
        </section>
    );
};

export default TechStackSection;
