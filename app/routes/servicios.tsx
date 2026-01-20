import type { Route } from "./+types/servicios";
import Navigation from "../components/Navigation";
import StickyStackingCards from "../components/StickyStackingCards";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import { useEffect } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Servicios — Legalizate Abogados | NIE, Residencia, Nacionalidad" },
    { name: "description", content: "Servicios legales de extranjería en Barcelona. NIE/TIE €800, Residencia €1,200, Nacionalidad €2,000. Proceso ultrarrápido en 14 días." },
    { name: "keywords", content: "nie barcelona, tie españa, residencia españa, nacionalidad española, tramites extranjeria barcelona, abogado extranjeria" },
  ];
}

export default function Servicios() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="bg-white">
      <Navigation />
      
      {/* Services Section */}
      <StickyStackingCards />
      
      <Footer />
    </main>
  );
}
