import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import BrandsSection from "@/components/BrandsSection";
import CertificatesSection from "@/components/CertificatesSection";
import ServicesSection from "@/components/ServicesSection";

import ProjectsSection from "@/components/ProjectsSection";
import Footer from "@/components/Footer";

export default function Home() {
    return (
        <main className="overflow-x-hidden">
            <Navbar />
            <HeroSection />
            <BrandsSection />
            <CertificatesSection />
            <ServicesSection />

            <ProjectsSection />
            <Footer />
        </main>
    );
}