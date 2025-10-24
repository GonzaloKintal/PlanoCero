

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Ruler, HardHat, Home, FileCheck, Layers } from 'lucide-react';

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const services = [
    {
      icon: Ruler,
      title: 'Diseño Arquitectónico',
      description: 'Creación de proyectos arquitectónicos integrales desde el concepto inicial hasta los planos ejecutivos.'
    },
    {
      icon: HardHat,
      title: 'Dirección de Obra',
      description: 'Supervisión profesional y gestión completa de la ejecución del proyecto en sitio.'
    },
    {
      icon: Home,
      title: 'Reformas y Remodelaciones',
      description: 'Transformación de espacios existentes con diseño funcional y estético contemporáneo.'
    },
    {
      icon: FileCheck,
      title: 'Asesoramiento Técnico',
      description: 'Consultoría especializada en todas las etapas del proceso constructivo y normativa aplicable.'
    },
    {
      icon: Layers,
      title: 'Visualización 3D',
      description: 'Renders fotorrealistas y recorridos virtuales para visualizar el proyecto antes de construir.'
    }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 50 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section id="servicios" ref={ref} className="py-16 sm:py-24 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-black mb-4">
            Nuestros Servicios
          </h2>
          <div className="w-24 h-1 bg-[#2C3E50] mx-auto mb-8"></div>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Ofrecemos soluciones integrales de arquitectura adaptadas a las necesidades únicas de cada cliente
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={item}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="relative group"
            >
              <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all h-full border border-gray-100">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#2C3E50] to-[#1a2633] text-white rounded-xl mb-6 shadow-lg"
                >
                  <service.icon size={28} />
                </motion.div>
                <h3 className="text-2xl font-bold text-black mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <motion.a
            href="#contacto"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-black text-white px-10 py-4 rounded-full text-lg font-semibold shadow-xl hover:shadow-2xl hover:bg-[#2C3E50] transition-all"
          >
            Solicitar presupuesto
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;