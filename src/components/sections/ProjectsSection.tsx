import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    FaGithub,
    FaExternalLinkAlt,
    FaEye,
    FaStar,
    FaClock,
    FaCheck,
} from "react-icons/fa";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import { portfolioData } from "../../data/portfolio-data";
import type { Project } from "../../types";

interface ProjectCardProps {
    project: Project;
    index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
    const [isHovered, setIsHovered] = useState(false);

    const statusColors = {
        completed: "bg-green-500/20 text-green-600 border-green-500/30",
        "in-progress": "bg-yellow-500/20 text-yellow-600 border-yellow-500/30",
        planned: "bg-blue-500/20 text-blue-600 border-blue-500/30",
    };

    const statusIcons = {
        completed: FaCheck,
        "in-progress": FaClock,
        planned: FaEye,
    };

    const StatusIcon = statusIcons[project.status];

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
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            className={`${project.featured ? "md:col-span-2" : ""}`}
        >
            <Card
                variant="outlined"
                className="overflow-hidden group cursor-pointer transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 h-full"
            >
                {/* Project Image */}
                <div className="relative overflow-hidden">
                    <motion.img
                        src={project.thumbnail}
                        alt={project.title}
                        className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                        whileHover={{ scale: 1.05 }}
                    />

                    {/* Status Badge */}
                    <div className="absolute top-4 left-4">
                        <span
                            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium border ${
                                statusColors[project.status]
                            }`}
                        >
                            <StatusIcon className="w-3 h-3" />
                            {project.status.charAt(0).toUpperCase() +
                                project.status.slice(1).replace("-", " ")}
                        </span>
                    </div>

                    {/* Featured Badge */}
                    {project.featured && (
                        <div className="absolute top-4 right-4">
                            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-primary/20 text-primary border border-primary/30">
                                <FaStar className="w-3 h-3" />
                                Featured
                            </span>
                        </div>
                    )}

                    {/* Overlay with Links */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: isHovered ? 1 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0 bg-black/70 flex items-center justify-center gap-4"
                    >
                        {project.links.demo && (
                            <Button
                                size="sm"
                                leftIcon={
                                    <FaExternalLinkAlt className="w-4 h-4" />
                                }
                                onClick={() =>
                                    window.open(project.links.demo, "_blank")
                                }
                            >
                                Demo
                            </Button>
                        )}
                        {project.links.github && (
                            <Button
                                variant="outline"
                                size="sm"
                                leftIcon={<FaGithub className="w-4 h-4" />}
                                onClick={() =>
                                    window.open(project.links.github, "_blank")
                                }
                            >
                                Code
                            </Button>
                        )}
                    </motion.div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                    <div className="flex justify-between items-start mb-3">
                        <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                            {project.title}
                        </h3>
                    </div>

                    <p className="text-muted-foreground mb-4 leading-relaxed">
                        {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="mb-4">
                        <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech, techIndex) => (
                                <motion.span
                                    key={techIndex}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: 0.3,
                                        delay:
                                            index * 0.1 +
                                            techIndex * 0.05 +
                                            0.5,
                                    }}
                                    className="px-3 py-1 bg-muted text-muted-foreground text-xs font-medium rounded-full hover:bg-primary/10 hover:text-primary transition-colors duration-200"
                                >
                                    {tech}
                                </motion.span>
                            ))}
                        </div>
                    </div>

                    {/* Features List */}
                    {project.features && project.features.length > 0 && (
                        <div className="mb-4">
                            <h4 className="text-sm font-semibold text-foreground mb-2">
                                Key Features:
                            </h4>
                            <ul className="space-y-1">
                                {project.features
                                    .slice(0, 3)
                                    .map((feature, featureIndex) => (
                                        <li
                                            key={featureIndex}
                                            className="text-sm text-muted-foreground flex items-center gap-2"
                                        >
                                            <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                                            {feature}
                                        </li>
                                    ))}
                                {project.features.length > 3 && (
                                    <li className="text-sm text-muted-foreground">
                                        +{project.features.length - 3} more
                                        features
                                    </li>
                                )}
                            </ul>
                        </div>
                    )}

                    {/* Action Links */}
                    <div className="flex gap-3">
                        {project.links.demo && (
                            <Button
                                variant="ghost"
                                size="sm"
                                leftIcon={
                                    <FaExternalLinkAlt className="w-4 h-4" />
                                }
                                onClick={() =>
                                    window.open(project.links.demo, "_blank")
                                }
                                className="flex-1"
                            >
                                Live Demo
                            </Button>
                        )}
                        {project.links.github && (
                            <Button
                                variant="ghost"
                                size="sm"
                                leftIcon={<FaGithub className="w-4 h-4" />}
                                onClick={() =>
                                    window.open(project.links.github, "_blank")
                                }
                                className="flex-1"
                            >
                                Source Code
                            </Button>
                        )}
                    </div>
                </div>
            </Card>
        </motion.div>
    );
};

const ProjectsSection: React.FC = () => {
    const [filter, setFilter] = useState<
        "all" | "featured" | "completed" | "in-progress"
    >("all");
    const projects = portfolioData.projects;

    const filteredProjects = projects.filter((project) => {
        switch (filter) {
            case "featured":
                return project.featured;
            case "completed":
                return project.status === "completed";
            case "in-progress":
                return project.status === "in-progress";
            default:
                return true;
        }
    });

    const filters = [
        { key: "all", label: "All Projects", count: projects.length },
        {
            key: "featured",
            label: "Featured",
            count: projects.filter((p) => p.featured).length,
        },
        {
            key: "completed",
            label: "Completed",
            count: projects.filter((p) => p.status === "completed").length,
        },
        {
            key: "in-progress",
            label: "In Progress",
            count: projects.filter((p) => p.status === "in-progress").length,
        },
    ];

    return (
        <section id="projects" className="py-20 bg-muted/30">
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
                        Featured Projects
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        A showcase of my best work, demonstrating various skills
                        and technologies
                    </p>
                </motion.div>

                {/* Filter Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="flex flex-wrap justify-center gap-4 mb-12"
                >
                    {filters.map((filterOption) => (
                        <Button
                            key={filterOption.key}
                            variant={
                                filter === filterOption.key
                                    ? "default"
                                    : "outline"
                            }
                            onClick={() => setFilter(filterOption.key as any)}
                            className="min-w-0"
                        >
                            {filterOption.label}
                            <span className="ml-2 px-2 py-0.5 bg-primary/20 text-primary text-xs rounded-full">
                                {filterOption.count}
                            </span>
                        </Button>
                    ))}
                </motion.div>

                {/* Projects Grid */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={filter}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.5 }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        {filteredProjects.map((project, index) => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                index={index}
                            />
                        ))}
                    </motion.div>
                </AnimatePresence>

                {/* No Projects Message */}
                {filteredProjects.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-12"
                    >
                        <p className="text-muted-foreground">
                            No projects found for the selected filter.
                        </p>
                    </motion.div>
                )}

                {/* Call to Action */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="text-center mt-16"
                >
                    <p className="text-muted-foreground mb-6">
                        Interested in working together or want to see more
                        projects?
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button size="lg">
                            View All on GitHub
                            <FaGithub className="ml-2 w-5 h-5" />
                        </Button>
                        <Button variant="outline" size="lg">
                            Get In Touch
                        </Button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ProjectsSection;
