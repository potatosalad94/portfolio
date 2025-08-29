import React, { useState } from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import { portfolioData } from "../../data/portfolio-data";
import type { Project } from "../../types";

interface ProjectCardProps {
    project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
    return (
        <div className="group">
            <Card
                variant="outlined"
                className="h-full overflow-hidden hover:shadow-lg transition-all duration-200"
            >
                {/* Project Image */}
                <div className="relative overflow-hidden">
                    <img
                        src={project.thumbnail}
                        alt={project.title}
                        className="h-48 w-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                </div>

                {/* Project Content */}
                <div className="p-6">
                    <div className="mb-3">
                        <h3 className="text-xl font-semibold text-foreground mb-2">
                            {project.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                            {project.description}
                        </p>
                    </div>

                    {/* Technologies */}
                    <div className="mb-4">
                        <div className="flex flex-wrap gap-2">
                            {project.technologies.slice(0, 5).map((tech) => (
                                <span
                                    key={tech}
                                    className="px-2 py-1 text-xs font-medium bg-muted text-muted-foreground rounded-md"
                                >
                                    {tech}
                                </span>
                            ))}
                            {project.technologies.length > 5 && (
                                <span className="px-2 py-1 text-xs font-medium bg-muted text-muted-foreground rounded-md">
                                    +{project.technologies.length - 5} more
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Action Links */}
                    <div className="flex gap-3 pt-2">
                        {project.links.demo && (
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() =>
                                    window.open(project.links.demo, "_blank")
                                }
                                className="flex-1"
                            >
                                <FaExternalLinkAlt className="h-3 w-3 mr-2" />
                                Demo
                            </Button>
                        )}
                        {project.links.github && (
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() =>
                                    window.open(project.links.github, "_blank")
                                }
                                className="flex-1"
                            >
                                <FaGithub className="h-3 w-3 mr-2" />
                                Code
                            </Button>
                        )}
                    </div>
                </div>
            </Card>
        </div>
    );
};

const ProjectsSection: React.FC = () => {
    const projects = portfolioData.projects;

    return (
        <section id="projects" className="bg-muted/20 py-20">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="mb-12 text-center">
                    <h2 className="mb-4 text-3xl font-bold text-foreground">
                        Selected Work
                    </h2>
                    <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                        Projects showcasing modern development practices and
                        technical expertise
                    </p>
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProjectsSection;
