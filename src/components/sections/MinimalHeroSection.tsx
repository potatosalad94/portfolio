import React from "react";
import { portfolioData } from "../../data/portfolio-data";

const MinimalHeroSection: React.FC = () => {
    const { personalInfo } = portfolioData;

    return (
        <section className="min-h-screen flex items-center justify-center bg-white">
            <div className="container-minimal text-center">
                {/* Minimal badge/title */}
                <div className="mb-8">
                    <span className="inline-block px-4 py-2 border border-black text-sm font-medium tracking-wide uppercase">
                        Frontend Developer
                    </span>
                </div>

                {/* Main hero text */}
                <div className="mb-12">
                    <h1 className="text-hero text-black mb-6">
                        FRONTEND
                        <br />
                        DEVELOPER
                    </h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                        Hi! I'm {personalInfo.name.split(" ")[0]}. A creative
                        Frontend Developer with 3+ years of experience in
                        building high-performance, scalable, and responsive web
                        solutions.
                    </p>
                </div>

                {/* CTA Button */}
                <div className="mb-16">
                    <button className="btn-minimal">Hire Me</button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
                    <div className="text-center">
                        <div className="text-2xl font-bold text-black mb-1">
                            3+
                        </div>
                        <p className="text-sm text-gray-600">
                            Years of Experience
                        </p>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-black mb-1">
                            7+
                        </div>
                        <p className="text-sm text-gray-600">
                            Completed Projects
                        </p>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-black mb-1">
                            10K+
                        </div>
                        <p className="text-sm text-gray-600">Hours Worked</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MinimalHeroSection;
