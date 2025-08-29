import React from "react";
import MinimalNavigation from "./components/MinimalNavigation";
import MinimalHeroSection from "./components/sections/MinimalHeroSection";
import MinimalTechStackSection from "./components/sections/MinimalTechStackSection";
import MinimalExperienceSection from "./components/sections/MinimalExperienceSection";
import MinimalProjectsSection from "./components/sections/MinimalProjectsSection";
import MinimalContactSection from "./components/sections/MinimalContactSection";

// Import the minimal styles
import "./minimal-styles.css";

function MinimalApp() {
    return (
        <div className="min-h-screen bg-white text-black">
            <MinimalNavigation />
            <main>
                <div id="hero">
                    <MinimalHeroSection />
                </div>
                <div id="tech-stack">
                    <MinimalTechStackSection />
                </div>
                <div id="experience">
                    <MinimalExperienceSection />
                </div>
                <div id="projects">
                    <MinimalProjectsSection />
                </div>
                <div id="contact">
                    <MinimalContactSection />
                </div>
            </main>
        </div>
    );
}

export default MinimalApp;
