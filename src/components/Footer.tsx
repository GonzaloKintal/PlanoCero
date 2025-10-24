import { motion } from 'framer-motion';
import { Instagram, Linkedin, Facebook } from 'lucide-react';
import novaraLogo from "../assets/logo-novara.svg";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Facebook, href: '#', label: 'Facebook' }
  ];

  const footerLinks = {
    Servicios: [
      'Diseño Arquitectónico',
      'Dirección de Obra',
      'Reformas',
      'Asesoramiento',
      'Visualización 3D'
    ],
    Empresa: [
      'Sobre Nosotros',
      'Proyectos',
      'Contacto'
    ]
  };

  return (
    <footer className="bg-black text-white pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          <div className="lg:col-span-2">
            <motion.a
              href="#inicio"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 150, damping: 12 }}
              className="flex items-center gap-2 cursor-pointer select-none text-3xl font-semibold mb-4"
            >
              <div className="w-3 h-3 rounded-sm bg-gradient-to-br from-[#C0C0C0] to-[#FFFFFF]" />
              <span
                className="tracking-tight"
                style={{ letterSpacing: "-0.02em", color: "#FFFFFF" }}
              >
                Plano
                <span style={{ color: "#C0C0C0", fontWeight: 500 }}>Cero</span>
              </span>
            </motion.a>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Estudio de arquitectura contemporánea especializado en diseño innovador,
              funcional y sostenible. Creamos espacios que transforman la vida de las personas.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#2C3E50] transition-colors"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3 flex justify-start lg:justify-end gap-12">
            <div className="flex gap-12 flex-col sm:flex-row">
              {Object.entries(footerLinks).map(([title, links]) => (
                <div key={title}>
                  <h4 className="text-lg font-bold mb-4">{title}</h4>
                  <ul className="space-y-2">
                    {links.map((link) => {
                      // Definimos los destinos según el texto del link
                      let href = "#";
                      if (title === "Servicios") href = "#servicios";
                      else if (link === "Sobre Nosotros") href = "#sobre-nosotros";
                      else if (link === "Proyectos") href = "#proyectos";
                      else if (link === "Contacto") href = "#contacto";

                      return (
                        <li key={link}>
                          <motion.a
                            href={href}
                            whileHover={{ x: 5 }}
                            className="text-gray-400 hover:text-white transition-colors inline-block"
                          >
                            {link}
                          </motion.a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>

          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © {currentYear} PlanoCero. Todos los derechos reservados.
            </p>
            
            {/* Sección "Hecho por Novara Soft" */}
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <span>Desarrollado por</span>
              <motion.a 
                href="https://novarasoft.com/"
                target='_blank'
                className="flex items-center gap-2 font-bold text-white hover:text-gray-300 transition-colors"
                whileHover={{ scale: 1.05 }}
              >
                {/* Aquí reemplaza con tu logo de Novara Soft en blanco */}
                <img src={novaraLogo} alt="Novara Soft Logo" className="h-5 w-auto" />
                <span>Novara Soft</span>
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
