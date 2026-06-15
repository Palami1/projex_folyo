import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';

const Portfolio = () => {
  const projects = [
    {
      title: 'Smart Soil Monitoring (NPK Meter)',
      description: 'Developed to help local farmers precisely measure NPK levels in soil to optimize fertilizer use and increase crop yield. Integrates hardware sensors with a real-time web dashboard.',
      tech: ['Raspberry Pi', 'Python', 'React', 'Tailwind', 'NPK Sensor'],
      image: 'https://images.unsplash.com/photo-1592982537447-6f81e64d509d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      github: '#',
      live: '#'
    },
    {
      title: 'E-Commerce Dashboard',
      description: 'A comprehensive admin dashboard for managing products, orders, and customer data with real-time analytics.',
      tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Firebase'],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      github: '#',
      live: '#'
    },
    {
      title: 'Weather App IoT Station',
      description: 'Personal weather station logging temperature, humidity, and atmospheric pressure to a cloud database.',
      tech: ['Arduino', 'C++', 'Node.js', 'MongoDB', 'React'],
      image: 'https://images.unsplash.com/photo-1561553873-e8491a564fd0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      github: '#',
      live: '#'
    },
    {
      title: 'Portfolio Website Template',
      description: 'A customizable developer portfolio template with dark mode, animations, and simple JSON configuration.',
      tech: ['React', 'Framer Motion', 'Vite'],
      image: 'https://images.unsplash.com/photo-1545665216-33a2fe4c9c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      github: '#',
      live: '#'
    },
    {
      title: 'Smart Home Lighting System',
      description: 'Web application to control home lighting remotely using custom ESP8266 microcontrollers and MQTT protocol.',
      tech: ['React', 'MQTT', 'ESP8266', 'WebSockets'],
      image: 'https://images.unsplash.com/photo-1558002038-1055907df827?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      github: '#',
      live: '#'
    },
    {
      title: 'Task Management App',
      description: 'A drag-and-drop Kanban board application for personal productivity with local storage persistence.',
      tech: ['React', 'Tailwind CSS', 'Zustand'],
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      github: '#',
      live: '#'
    }
  ];

  return (
    <section id="portfolio" className="w-full py-24 sm:py-32 max-w-7xl mx-auto px-6 sm:px-16">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-light font-bold text-4xl mb-4">
          My <span className="text-primary">Portfolio</span>
        </h2>
        <div className="w-24 h-1 bg-primary mx-auto rounded-full shadow-[0_0_10px_#00ADB5]"></div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl overflow-hidden group border border-gray-800 hover:border-primary/50 transition-colors shadow-lg"
          >
            <div className="relative h-48 overflow-hidden">
              <div className="absolute inset-0 bg-primary/20 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            
            <div className="p-6">
              <h3 className="text-xl font-bold text-light mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
              <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((t, i) => (
                  <span key={i} className="text-xs font-semibold bg-dark text-primary px-2 py-1 rounded">
                    {t}
                  </span>
                ))}
              </div>
              
              <div className="flex gap-4 border-t border-gray-700 pt-4">
                <a href={project.github} className="flex items-center gap-2 text-sm text-light hover:text-primary transition-colors font-medium">
                  <Github size={16} /> Code
                </a>
                <a href={project.live} className="flex items-center gap-2 text-sm text-light hover:text-primary transition-colors font-medium">
                  <ExternalLink size={16} /> Live Demo
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
