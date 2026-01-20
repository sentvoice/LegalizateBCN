import type { Route } from "./+types/home";
import Navigation from "../components/Navigation";
import VelocityHero from "../components/VelocityHero";
import EligibilityCalculator from "../components/EligibilityCalculator";
import SpeedComparison from "../components/SpeedComparison";
import TeamSection from "../components/TeamSection";
import ComparisonTool from "../components/ComparisonTool";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Legalizate Abogados — Visas y Residencia en España | Ultra-Premium" },
    { name: "description", content: "Despacho ultra-premium de extranjería en Barcelona. Calculadora de visas instantánea. Golden Visa, Nómada Digital, NIE. Arquitectura legal de alta velocidad." },
    { name: "keywords", content: "visa españa, golden visa, nomada digital, nie barcelona, abogado extranjeria barcelona, residencia españa, legalizate, calculadora visa" },
  ];
}

// Loader para precargar datos de servicios legales
export async function loader() {
  const services = {
    visas: [
      { id: "nomada-digital", name: "Nómada Digital", timeline: "2-3 semanas", price: "€1,200" },
      { id: "golden-visa", name: "Golden Visa", timeline: "2-4 semanas", price: "€5,000" },
      { id: "trabajo", name: "Residencia por Trabajo", timeline: "1-2 meses", price: "€1,500" },
      { id: "estudiante", name: "Visa de Estudiante", timeline: "2-4 semanas", price: "€800" },
      { id: "emprendedor", name: "Emprendedor", timeline: "1-2 meses", price: "€2,500" },
    ],
    stats: {
      casosResueltos: 2400,
      tasaExito: 98,
      tiempoPromedio: "14 días",
      atencion: "24/7",
    },
  };

  return { services, timestamp: Date.now() };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  return (
    <main className="bg-white">
      <Navigation />
      <VelocityHero />
      <EligibilityCalculator />
      <SpeedComparison />
      <TeamSection />
      <ComparisonTool />
      <ContactSection />
      <Footer />
    </main>
  );
}

