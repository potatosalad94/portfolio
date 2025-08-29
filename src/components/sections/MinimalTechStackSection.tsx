import React from "react";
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
} from "react-icons/si";
import { portfolioData } from "../../data/portfolio-data";
import type { TechCategory } from "../../types";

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

const MinimalTechStackSection: React.FC = () => {
    const technologies = portfolioData.technologies;

    // Group technologies by category
    const techByCategory = technologies.reduce((acc, tech) => {
        if (!acc[tech.category]) {
            acc[tech.category] = [];
        }
        acc[tech.category].push(tech);
        return acc;
    }, {} as Record<TechCategory, typeof technologies>);

    const categoryLabels: Record<TechCategory, string> = {
        Frontend: "frontend",
        Backend: "backend",
        Database: "database",
        Tools: "tools",
        Design: "design",
    };

    return (
        <section id="tech-stack" className="section-spacing bg-white">
            <div className="container-minimal">
                {/* Section Title */}
                <div className="text-center mb-16">
                    <h2 className="text-section-title text-black mb-4">
                        My Stack
                    </h2>
                </div>

                {/* Tech Categories */}
                <div className="space-y-12">
                    {Object.entries(techByCategory).map(([category, techs]) => (
                        <div key={category}>
                            <h3 className="text-lg font-semibold text-black mb-6 lowercase">
                                {categoryLabels[category as TechCategory]}
                            </h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
                                {techs.map((tech) => {
                                    const IconComponent =
                                        techIcons[
                                            tech.icon as keyof typeof techIcons
                                        ];

                                    return (
                                        <div
                                            key={tech.id}
                                            className="text-center group"
                                        >
                                            <div className="w-16 h-16 mx-auto mb-3 border border-gray-200 flex items-center justify-center hover:border-gray-400 transition-colors">
                                                {IconComponent ? (
                                                    <IconComponent className="w-8 h-8 text-gray-700" />
                                                ) : (
                                                    <span className="text-lg font-mono text-gray-700">
                                                        {tech.name
                                                            .slice(0, 2)
                                                            .toUpperCase()}
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-sm font-medium text-black">
                                                {tech.name}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default MinimalTechStackSection;
