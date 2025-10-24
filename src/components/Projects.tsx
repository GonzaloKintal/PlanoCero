import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import project1 from "../assets/project-1.jpg";
import project2 from "../assets/project-2.jpg";
import project3 from "../assets/project-3.jpg";
import project4 from "../assets/project-4.jpg";

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const projects = [
    {
      image: project1,
      title: "Casa Minimalista",
      description: "Residencia contemporánea con enfoque en espacios abiertos y luz natural",
      category: "Residencial",
      location: "Buenos Aires",
    },
    {
      image: project2,
      title: "Edificio Corporativo",
      description: "Oficinas modernas con fachada de cristal y diseño eficiente",
      category: "Comercial",
      location: "CABA",
    },
    {
      image: project3,
      title: "Remodelación de Interiores",
      description: "Transformación de espacio tradicional a loft moderno",
      category: "Remodelación",
      location: "Palermo",
    },
    {
      image: project4,
      title: "Edificio Sustentable",
      description: "Proyecto eco-friendly con jardines verticales integrados",
      category: "Sustentable",
      location: "Costa Atlántica",
    },
  ];

  return (
    <section id="proyectos" ref={ref} className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-black mb-4">
            Proyectos Destacados
          </h2>
          <div className="w-24 h-1 bg-[#2C3E50] mx-auto mb-8"></div>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Una selección de nuestros trabajos más representativos que reflejan nuestra visión arquitectónica
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="relative group rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all cursor-pointer h-[400px]"
            >
              <div className="absolute inset-0">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300"></div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={hoveredIndex === index ? { opacity: 1, y: 0 } : { opacity: 1, y: 20 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 flex flex-col justify-end p-8 text-white"
              >
                <motion.span
                  initial={{ opacity: 0, x: -20 }}
                  animate={hoveredIndex === index ? { opacity: 1, x: 0 } : { opacity: 0.7, x: 0 }}
                  className="inline-block bg-white text-[#2C3E50] text-sm font-semibold px-4 py-1 rounded-full mb-3 w-fit shadow"
                >
                  {project.category}
                </motion.span>

                <h3 className="text-3xl font-bold mb-2 group-hover:text-[#C0C0C0] transition-colors">
                  {project.title}
                </h3>

                <p className="text-gray-300 mb-2 text-sm">{project.location}</p>

                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={hoveredIndex === index ? { opacity: 1, height: 'auto' } : { opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-gray-200 mb-4 overflow-hidden"
                >
                  {project.description}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={hoveredIndex === index ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  className="flex items-center text-white font-semibold"
                >
                  Ver más <ExternalLink size={20} className="ml-2" />
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
