
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Target, Lightbulb, Leaf, Award } from 'lucide-react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const values = [
    { icon: Lightbulb, title: 'Innovación', desc: 'Soluciones creativas y vanguardistas' },
    { icon: Target, title: 'Precisión', desc: 'Atención meticulosa a cada detalle' },
    { icon: Leaf, title: 'Sustentabilidad', desc: 'Compromiso con el medio ambiente' },
    { icon: Award, title: 'Estética', desc: 'Diseño que trasciende tendencias' }
  ];

  return (
    <section id="sobre-nosotros" ref={ref} className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-black mb-4">
            Sobre Nosotros
          </h2>
          <div className="w-20 h-1 bg-[#2C3E50] mx-auto mb-4"></div>
          <p className="text-base sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Somos un estudio de arquitectura dedicado a transformar visiones en realidades construidas.
            Nuestra filosofía se basa en la creencia de que cada proyecto es una oportunidad única para
            crear espacios que mejoren la vida de las personas y respeten el entorno.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="text-center p-6 rounded-xl bg-gray-50 hover:bg-gray-100 transition-all shadow-sm hover:shadow-lg"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center justify-center w-14 h-14 bg-[#2C3E50] text-white rounded-full mb-4"
              >
                <value.icon size={24} />
              </motion.div>
              <h3 className="text-xl font-bold text-black mb-2">{value.title}</h3>
              <p className="text-sm text-gray-600">{value.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="bg-gradient-to-br from-[#2C3E50] to-[#1a2633] text-white rounded-2xl p-8 shadow-xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
              <motion.h4
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="text-4xl font-bold mb-2"
              >
                15+
              </motion.h4>
              <p className="text-gray-300 text-sm">Años de experiencia</p>
            </div>
            <div>
              <motion.h4
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="text-4xl font-bold mb-2"
              >
                200+
              </motion.h4>
              <p className="text-gray-300 text-sm">Proyectos completados</p>
            </div>
            <div>
              <motion.h4
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.7 }}
                className="text-4xl font-bold mb-2"
              >
                50+
              </motion.h4>
              <p className="text-gray-300 text-sm">Clientes satisfechos</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;