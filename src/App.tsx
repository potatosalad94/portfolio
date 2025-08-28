import Navigation from "./components/Navigation";
import HeroSection from "./components/sections/HeroSection";
import TechStackSection from "./components/sections/TechStackSection";
import ExperienceSection from "./components/sections/ExperienceSection";
import ProjectsSection from "./components/sections/ProjectsSection";
import ContactSection from "./components/sections/ContactSection";

function App() {
    return (
        <div className="min-h-screen bg-background text-foreground">
            <Navigation />
            <main>
                <HeroSection />
                <TechStackSection />
                <ExperienceSection />
                <ProjectsSection />
                <ContactSection />
            </main>

            {/* Footer */}
            <footer className="border-t border-border bg-muted/30 py-8">
                <div
                    className={`
                      mx-auto max-w-7xl px-4
                      sm:px-6
                      lg:px-8
                    `}
                >
                    <div className="text-center">
                        <p className="text-muted-foreground">
                            © {new Date().getFullYear()} Alex Johnson. Built
                            with React, TypeScript, and Tailwind CSS.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default App;
