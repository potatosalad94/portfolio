import React from "react";
import { portfolioData } from "../../data/portfolio-data";

const MinimalProjectsSection: React.FC = () => {
    const projects = portfolioData.projects;

    return (
        <section id="projects" className="section-spacing bg-gray-50">
            <div className="container-minimal">
                {/* Section Title */}
                <div className="text-center mb-16">
                    <h2 className="text-section-title text-black mb-4">
                        SELECTED PROJECTS
                    </h2>
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <div key={project.id} className="group">
                            {/* Project Number */}
                            <div className="text-sm font-mono text-gray-500 mb-2">
                                _{String(index + 1).padStart(2, "0")}.
                            </div>

                            {/* Project Image */}
                            <div className="aspect-[4/3] bg-gray-200 mb-4 overflow-hidden">
                                {project.thumbnail ? (
                                    <img
                                        src={project.thumbnail}
                                        alt={project.title}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                                        Project Image
                                    </div>
                                )}
                            </div>

                            {/* Project Info */}
                            <div>
                                <h3 className="text-lg font-semibold text-black mb-2">
                                    {project.title}
                                </h3>

                                {/* Technologies */}
                                <div className="flex flex-wrap gap-2 text-sm text-gray-600">
                                    {project.technologies
                                        .slice(0, 3)
                                        .map((tech, techIndex) => (
                                            <span key={techIndex}>
                                                {tech}
                                                {techIndex <
                                                Math.min(
                                                    project.technologies.length,
                                                    3
                                                ) -
                                                    1
                                                    ? ""
                                                    : ""}
                                            </span>
                                        ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default MinimalProjectsSection;
