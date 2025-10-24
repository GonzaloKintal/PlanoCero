
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FileText, PenTool, Building2, CheckCircle2 } from 'lucide-react';

const CaseStudy = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const steps = [
    {
      icon: FileText,
      title: 'Brief & Análisis',
      description: 'Reunión inicial para entender necesidades, objetivos y visión del cliente. Análisis del sitio y contexto.',
      number: '01'
    },
    {
      icon: PenTool,
      title: 'Diseño Conceptual',
      description: 'Desarrollo de propuestas conceptuales, bocetos iniciales y exploración de alternativas creativas.',
      number: '02'
    },
    {
      icon: Building2,
      title: 'Desarrollo del Proyecto',
      description: 'Elaboración de planos ejecutivos, especificaciones técnicas y documentación completa para construcción.',
      number: '03'
    },
    {
      icon: CheckCircle2,
      title: 'Ejecución & Entrega',
      description: 'Dirección de obra, supervisión de calidad y acompañamiento hasta la entrega final del proyecto.',
      number: '04'
    }
  ];

  return (
    <section id="casos" ref={ref} className="py-16 sm:py-24 bg-gradient-to-br from-gray-50 via-white to-gray-50 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#2C3E50_1px,transparent_1px),linear-gradient(to_bottom,#2C3E50_1px,transparent_1px)] bg-[size:100px_100px]"></div>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-black mb-3">
            Nuestro Proceso
          </h2>
          <div className="w-20 h-1 bg-[#2C3E50] mx-auto mb-4"></div>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Un enfoque metodológico que garantiza resultados excepcionales en cada etapa del proyecto
          </p>
        </motion.div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-[#2C3E50] transform -translate-y-1/2"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-3">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                <motion.div
                  whileHover={{ y: -5, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  className="relative bg-white rounded-xl p-5 shadow-md hover:shadow-lg transition-all h-full border border-gray-100"
                >
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="relative w-10 h-10 bg-gradient-to-br from-[#2C3E50] to-[#1a2633] rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-xs">{step.number}</span>
                    </div>
                  </div>

                  <div className="mt-6 text-center">
                    <motion.div
                      whileHover={{ scale: 1.05, rotate: [0, -3, 3, -3, 0] }}
                      transition={{ duration: 0.4 }}
                      className="inline-flex items-center justify-center w-16 h-16 bg-gray-50 rounded-lg mb-4"
                    >
                      <step.icon size={28} className="text-[#2C3E50]" />
                    </motion.div>

                    <h3 className="text-lg font-bold text-black mb-3">
                      {step.title}
                    </h3>

                    <p className="text-gray-600 leading-relaxed text-sm">
                      {step.description}
                    </p>
                  </div>

                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2C3E50] to-[#1a2633] rounded-b-xl"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.2 }}
                  />
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 bg-gradient-to-br from-[#2C3E50] to-[#1a2633] rounded-2xl p-8 text-center text-white shadow-xl"
        >
          <h3 className="text-2xl font-bold mb-3">
            ¿Listo para comenzar tu proyecto?
          </h3>
          <p className="text-lg text-gray-300 mb-6 max-w-xl mx-auto">
            Cada proyecto es único y merece un enfoque personalizado. Conversemos sobre tu visión.
          </p>
          <motion.a
            href="#contacto"
            whileHover={{ scale: 1.03, backgroundColor: 'white', color: '#2C3E50' }}
            whileTap={{ scale: 0.97 }}
            className="inline-block bg-white text-[#2C3E50] px-8 py-3 rounded-full text-base font-semibold shadow-lg transition-all"
          >
            Iniciar consulta
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default CaseStudy;