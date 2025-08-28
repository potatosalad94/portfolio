import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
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
            className={`
              ${project.featured ? "md:col-span-2" : ""}
            `}
        >
            <Card
                variant="outlined"
                className={`
                  group h-full cursor-pointer overflow-hidden transition-all duration-300
                  hover:shadow-xl hover:shadow-primary/10
                `}
            >
                {/* Project Image */}
                <div className="relative overflow-hidden">
                    <motion.img
                        src={project.thumbnail}
                        alt={project.title}
                        className={`
                          h-48 w-full object-cover transition-transform duration-500
                          group-hover:scale-110
                        `}
                        whileHover={{ scale: 1.05 }}
                    />

                    {/* Status Badge */}
                    <div className="absolute top-4 left-4">
                        <span
                            className={`
                              inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs
                              font-medium
                              ${statusColors[project.status]}
                            `}
                        >
                            <StatusIcon className="h-3 w-3" />
                            {project.status.charAt(0).toUpperCase() +
                                project.status.slice(1).replace("-", " ")}
                        </span>
                    </div>

                    {/* Featured Badge */}
                    {project.featured && (
                        <div className="absolute top-4 right-4">
                            <span
                                className={`
                                  inline-flex items-center gap-1 rounded-full border
                                  border-primary/30 bg-primary/20 px-3 py-1 text-xs font-medium
                                  text-primary
                                `}
                            >
                                <FaStar className="h-3 w-3" />
                                Featured
                            </span>
                        </div>
                    )}

                    {/* Overlay with Links */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: isHovered ? 1 : 0 }}
                        transition={{ duration: 0.3 }}
                        className={`
                          absolute inset-0 flex items-center justify-center gap-4 bg-black/70
                        `}
                    >
                        {project.links.demo && (
                            <Button
                                size="sm"
                                leftIcon={
                                    <FaExternalLinkAlt className="h-4 w-4" />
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
                                leftIcon={<FaGithub className="h-4 w-4" />}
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
                    <div className="mb-3 flex items-start justify-between">
                        <h3
                            className={`
                              text-xl font-bold text-foreground transition-colors duration-300
                              group-hover:text-primary
                            `}
                        >
                            {project.title}
                        </h3>
                    </div>

                    <p className="mb-4 leading-relaxed text-muted-foreground">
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
                                    className={`
                                      rounded-full bg-muted px-3 py-1 text-xs font-medium
                                      text-muted-foreground transition-colors duration-200
                                      hover:bg-primary/10 hover:text-primary
                                    `}
                                >
                                    {tech}
                                </motion.span>
                            ))}
                        </div>
                    </div>

                    {/* Features List */}
                    {project.features && project.features.length > 0 && (
                        <div className="mb-4">
                            <h4 className="mb-2 text-sm font-semibold text-foreground">
                                Key Features:
                            </h4>
                            <ul className="space-y-1">
                                {project.features
                                    .slice(0, 3)
                                    .map((feature, featureIndex) => (
                                        <li
                                            key={featureIndex}
                                            className={`
                                              flex items-center gap-2 text-sm text-muted-foreground
                                            `}
                                        >
                                            <div
                                                className={`
                                                  h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary
                                                `}
                                            />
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
                                    <FaExternalLinkAlt className="h-4 w-4" />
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
                                leftIcon={<FaGithub className="h-4 w-4" />}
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
        <section id="projects" className="bg-muted/30 py-20">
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
                        Featured Projects
                    </h2>
                    <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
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
                    className="mb-12 flex flex-wrap justify-center gap-4"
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
                            <span
                                className={`
                                  ml-2 rounded-full bg-primary/20 px-2 py-0.5 text-xs text-primary
                                `}
                            >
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
                        className={`
                          grid grid-cols-1 gap-8
                          md:grid-cols-2
                          lg:grid-cols-3
                        `}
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
                        className="py-12 text-center"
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
                    className="mt-16 text-center"
                >
                    <p className="mb-6 text-muted-foreground">
                        Interested in working together or want to see more
                        projects?
                    </p>
                    <div
                        className={`
                          flex flex-col justify-center gap-4
                          sm:flex-row
                        `}
                    >
                        <Button size="lg">
                            View All on GitHub
                            <FaGithub className="ml-2 h-5 w-5" />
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
