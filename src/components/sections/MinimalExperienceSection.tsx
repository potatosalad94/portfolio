import React from "react";
import { portfolioData } from "../../data/portfolio-data";

const MinimalExperienceSection: React.FC = () => {
    const experiences = portfolioData.experiences;

    return (
        <section id="experience" className="section-spacing bg-white">
            <div className="container-minimal">
                {/* Section Title */}
                <div className="mb-16">
                    <h2 className="text-section-title text-black">
                        My Experience
                    </h2>
                </div>

                {/* Experience List */}
                <div className="space-y-12">
                    {experiences.map((experience) => (
                        <div
                            key={experience.id}
                            className="border-b border-gray-200 pb-12 last:border-b-0"
                        >
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                {/* Company & Role */}
                                <div className="md:col-span-2">
                                    <div className="mb-4">
                                        <h3 className="text-xl font-semibold text-black mb-1">
                                            {experience.position}
                                        </h3>
                                        <p className="text-lg text-black font-medium">
                                            {experience.company}
                                        </p>
                                    </div>

                                    <p className="text-gray-600 leading-relaxed mb-6">
                                        {experience.description}
                                    </p>

                                    {/* Key achievements */}
                                    {experience.achievements.length > 0 && (
                                        <ul className="space-y-2 text-sm text-gray-600">
                                            {experience.achievements
                                                .slice(0, 3)
                                                .map((achievement, index) => (
                                                    <li
                                                        key={index}
                                                        className="flex items-start"
                                                    >
                                                        <span className="mr-2">
                                                            •
                                                        </span>
                                                        <span>
                                                            {achievement}
                                                        </span>
                                                    </li>
                                                ))}
                                        </ul>
                                    )}
                                </div>

                                {/* Duration & Technologies */}
                                <div>
                                    <div className="mb-6">
                                        <p className="text-sm font-medium text-black mb-1">
                                            {experience.duration.start} -{" "}
                                            {experience.duration.end}
                                        </p>
                                        <p className="text-sm text-gray-600">
                                            {experience.location}
                                        </p>
                                    </div>

                                    {/* Technologies */}
                                    <div>
                                        <p className="text-sm font-medium text-black mb-3">
                                            Technologies
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {experience.technologies.map(
                                                (tech) => (
                                                    <span
                                                        key={tech}
                                                        className="px-2 py-1 text-xs border border-gray-300 text-gray-700"
                                                    >
                                                        {tech}
                                                    </span>
                                                )
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default MinimalExperienceSection;
