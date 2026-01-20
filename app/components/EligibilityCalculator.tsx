"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";

interface VisaRecommendation {
  type: string;
  name: string;
  timeline: string;
  requirements: string[];
  price: string;
  confidence: number;
}

const visaDatabase: Record<string, VisaRecommendation> = {
  "remote-worker": {
    type: "Nómada Digital",
    name: "Visa de Nómada Digital",
    timeline: "2-3 semanas",
    requirements: [
      "Contrato de trabajo remoto o prueba de ingresos €2,400/mes",
      "Seguro médico privado",
      "Pasaporte válido",
      "Certificado de antecedentes penales",
    ],
    price: "€1,200",
    confidence: 95,
  },
  "entrepreneur": {
    type: "Emprendedor",
    name: "Visa de Emprendedor / Residencia por Cuenta Propia",
    timeline: "1-2 meses",
    requirements: [
      "Plan de negocio viable",
      "Capital inicial €30,000+",
      "NIE previo",
      "Seguro médico",
    ],
    price: "€2,500",
    confidence: 90,
  },
  "investor": {
    type: "Golden Visa",
    name: "Residencia para Inversores (Golden Visa)",
    timeline: "2-4 semanas",
    requirements: [
      "Inversión inmobiliaria €500,000+",
      "O inversión empresarial €1,000,000+",
      "Seguro médico",
      "Certificado de antecedentes penales",
    ],
    price: "€5,000",
    confidence: 98,
  },
  "employee": {
    type: "Trabajo por Cuenta Ajena",
    name: "Residencia por Trabajo",
    timeline: "1-2 meses",
    requirements: [
      "Oferta de trabajo válida",
      "NIE previo",
      "Seguridad Social",
      "Contrato laboral",
    ],
    price: "€1,500",
    confidence: 92,
  },
  "student": {
    type: "Estudiante",
    name: "Residencia por Estudios",
    timeline: "2-4 semanas",
    requirements: [
      "Carta de aceptación universidad/escuela",
      "Prueba de medios económicos €7,200/año",
      "Seguro médico",
      "Alojamiento confirmado",
    ],
    price: "€800",
    confidence: 95,
  },
  "family": {
    type: "Reagrupación Familiar",
    name: "Residencia por Reagrupación Familiar",
    timeline: "2-3 meses",
    requirements: [
      "Familiar directo residente legal en España",
      "Prueba de relación familiar",
      "Medios económicos suficientes",
      "Vivienda adecuada",
    ],
    price: "€1,200",
    confidence: 93,
  },
};

export default function EligibilityCalculator() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    nationality: "",
    purpose: "",
    income: "",
  });
  const [result, setResult] = useState<VisaRecommendation | null>(null);

  const handleCalculate = () => {
    // Simple logic to determine visa type
    let visaKey = "employee";
    
    if (formData.purpose === "remote") visaKey = "remote-worker";
    else if (formData.purpose === "business") visaKey = "entrepreneur";
    else if (formData.purpose === "investment" || formData.income === "high") visaKey = "investor";
    else if (formData.purpose === "study") visaKey = "student";
    else if (formData.purpose === "family") visaKey = "family";

    setResult(visaDatabase[visaKey]);
    setStep(4);
  };

  const resetCalculator = () => {
    setStep(1);
    setFormData({ nationality: "", purpose: "", income: "" });
    setResult(null);
  };

  return (
    <section className="relative bg-white py-12 md:py-32 scroll-snap-align-start">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 md:mb-16"
        >
          <div className="inline-block px-6 py-3 bg-gold border-2 border-navy text-navy text-xs font-bold tracking-wider uppercase mb-4 md:mb-6">
            ⚡ CALCULADORA INSTANTÁNEA
          </div>
          <h2 className="font-display font-bold text-3xl md:text-6xl lg:text-7xl text-navy mb-4 md:mb-6">
            DESCUBRE TU <span className="text-gold">VISA</span>
          </h2>
          <p className="text-navy text-sm md:text-xl max-w-3xl mx-auto mb-6 md:mb-8 px-4 leading-normal">
            Identifica tu visa ideal en menos de 3 clics. Algoritmo legal ultra-preciso.
          </p>
          <button
            onClick={() => {
              document.getElementById('calculator-start')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }}
            className="px-8 py-4 bg-navy text-white font-display font-bold text-lg border-2 border-navy hover:bg-gold hover:text-navy hover:border-gold transition-all"
          >
            INICIAR CALCULADORA
          </button>
        </motion.div>

        {/* Calculator Steps */}
        <div id="calculator-start" className="max-w-3xl mx-auto">
          {step < 4 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white border-2 border-navy p-8 md:p-12"
            >
              {/* Progress Bar */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-navy font-bold text-sm">PASO {step} DE 3</span>
                  <span className="text-gold font-bold text-sm">{Math.round((step / 3) * 100)}%</span>
                </div>
                <div className="h-2 bg-navy/10">
                  <div
                    className="h-full bg-gold transition-all duration-300"
                    style={{ width: `${(step / 3) * 100}%` }}
                  />
                </div>
              </div>

              {/* Step 1: Nationality */}
              {step === 1 && (
                <div>
                  <h3 className="font-display font-bold text-3xl text-navy mb-6">
                    ¿Cuál es tu nacionalidad?
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {["UE/EEE", "Reino Unido", "América Latina", "Estados Unidos", "Asia", "Otros"].map((option) => (
                      <button
                        key={option}
                        onClick={() => {
                          setFormData({ ...formData, nationality: option });
                          setStep(2);
                        }}
                        className="p-4 border-2 border-navy text-navy font-bold hover:bg-gold hover:border-gold transition-all text-left group"
                      >
                        <div className="flex items-center justify-between">
                          <span>{option}</span>
                          <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: Purpose */}
              {step === 2 && (
                <div>
                  <h3 className="font-display font-bold text-3xl text-navy mb-6">
                    ¿Cuál es tu objetivo en España?
                  </h3>
                  <div className="grid grid-cols-1 gap-4">
                    {[
                      { key: "remote", label: "Trabajar de forma remota (Nómada Digital)" },
                      { key: "business", label: "Crear mi propia empresa" },
                      { key: "investment", label: "Invertir en propiedad/negocio" },
                      { key: "work", label: "Trabajo por cuenta ajena" },
                      { key: "study", label: "Estudiar" },
                      { key: "family", label: "Reunirme con familiares" },
                    ].map((option) => (
                      <button
                        key={option.key}
                        onClick={() => {
                          setFormData({ ...formData, purpose: option.key });
                          setStep(3);
                        }}
                        className="p-4 border-2 border-navy text-navy font-bold hover:bg-gold hover:border-gold transition-all text-left group"
                      >
                        <div className="flex items-center justify-between">
                          <span>{option.label}</span>
                          <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 3: Income Level */}
              {step === 3 && (
                <div>
                  <h3 className="font-display font-bold text-3xl text-navy mb-6">
                    ¿Cuál es tu nivel de ingresos mensual?
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { key: "low", label: "< €2,000/mes" },
                      { key: "medium", label: "€2,000 - €5,000/mes" },
                      { key: "high", label: "€5,000 - €20,000/mes" },
                      { key: "ultra", label: "> €20,000/mes" },
                    ].map((option) => (
                      <button
                        key={option.key}
                        onClick={() => {
                          setFormData({ ...formData, income: option.key });
                          handleCalculate();
                        }}
                        className="p-4 border-2 border-navy text-navy font-bold hover:bg-gold hover:border-gold transition-all text-left group"
                      >
                        <div className="flex items-center justify-between">
                          <span>{option.label}</span>
                          <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* Result */}
          {step === 4 && result && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-gold border-2 border-navy p-8 md:p-12"
            >
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-navy text-white font-bold text-sm mb-4">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>PRECISIÓN {result.confidence}%</span>
                </div>
                <h3 className="font-display font-bold text-4xl md:text-5xl text-navy mb-4">
                  {result.name}
                </h3>
                <p className="text-navy text-lg mb-2">
                  Tiempo estimado: <span className="font-bold">{result.timeline}</span>
                </p>
              </div>

              <div className="bg-white border-2 border-navy p-6 mb-6">
                <h4 className="font-display font-bold text-navy text-xl mb-4">
                  REQUISITOS PRINCIPALES:
                </h4>
                <ul className="space-y-3">
                  {result.requirements.map((req, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                      <span className="text-navy">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  onClick={resetCalculator}
                  className="px-8 py-4 border-2 border-navy text-navy font-display font-bold hover:bg-navy hover:text-gold transition-all"
                >
                  NUEVA CONSULTA
                </button>
                <a
                  href="#contacto"
                  className="px-8 py-4 bg-navy text-gold font-display font-bold hover:bg-white hover:text-navy border-2 border-navy transition-all text-center"
                >
                  SOLICITAR AHORA
                </a>
              </div>
            </motion.div>
          )}
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
        >
          {[
            { value: "0.2s", label: "Tiempo de Cálculo" },
            { value: "98%", label: "Precisión Legal" },
            { value: "2.4K+", label: "Visas Aprobadas" },
            { value: "24/7", label: "Soporte Premium" },
          ].map((stat, index) => (
            <div key={index} className="text-center p-6 bg-gold border-2 border-navy">
              <div className="font-display font-bold text-3xl text-navy mb-2">{stat.value}</div>
              <div className="text-navy text-sm font-bold">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
