import { motion } from 'framer-motion';
import { Download, ExternalLink, Github, Linkedin, Mail, Facebook } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import profileImg from './houd_me.jpeg';

const Hero = () => {
  return (
    <SectionWrapper id="home" className="flex flex-col-reverse md:flex-row items-center justify-between min-h-[90vh] pt-24 pb-12 gap-10">
      <div className="flex-1 flex flex-col justify-center items-start">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-light font-bold text-4xl sm:text-5xl lg:text-7xl leading-tight mb-4">
            Hi, I'm <span className="text-gradient">Fino </span>
          </h2>

          <h3 className="text-xl sm:text-2xl lg:text-3xl text-gray-300 font-bold mb-6 flex flex-wrap gap-x-2">
            <span className="text-primary">Electronics Engineering Student </span>
            <span className="text-gray-500">|</span>
            <span>IoT & Web Enthusiast</span>
          </h3>

          <p className="text-gray-400 text-lg max-w-xl mb-8 leading-relaxed">
            ຂ້ອຍແມ່ນຜູ້ທີ່ມັກໃນເຕັກໂນໂລຊີ ແລະ ມັກໃນການພັດທະນາ Web Application ແລະ ເຄື່ອງມື IoT ໃໝ່ໆເພື່ອຊ່ວຍໃຫ້ຊີວິດງ່າຍຂຶ້ນ
          </p>

          <div className="flex gap-4 mb-10">
            {[
              { icon: Linkedin, href: "#", name: "LinkedIn" },
              { icon: Github, href: "#", name: "GitHub" },
              { icon: Mail, href: "#", name: "Email" },
              { icon: Facebook, href: "#", name: "Facebook" }
            ].map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.5 + (index * 0.1) }}
                className="w-12 h-12 rounded-xl border border-primary/30 text-primary flex items-center justify-center hover:bg-primary hover:text-dark hover:shadow-[0_0_15px_#00ADB5] transition-all duration-300 group"
              >
                <social.icon size={24} className="group-hover:scale-110 transition-transform" />
              </motion.a>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-primary text-dark font-bold rounded-xl hover:shadow-[0_0_20px_#00ADB5] transition-all duration-300 flex items-center gap-2"
            >
              Download CV <Download size={20} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-transparent border-2 border-primary text-primary font-bold rounded-xl hover:bg-primary/10 hover:shadow-[0_0_20px_rgba(0,173,181,0.2)] transition-all duration-300 flex items-center gap-2"
            >
              Portfolio <ExternalLink size={20} />
            </motion.button>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.8, type: "spring" }}
        className="flex-1 flex justify-center items-center relative"
      >
        <div className="relative w-[300px] h-[300px] sm:w-[450px] sm:h-[450px]">
          {/* Decorative elements */}
          <div className="absolute -inset-4 bg-primary/10 rounded-full blur-3xl -z-10 animate-pulse"></div>

          <div className="w-full h-full hexagon-glow">
            <img
              src={profileImg}
              alt="Fino - Profile"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Accent border for hexagon */}
          <div className="absolute inset-0 pointer-events-none hexagon-outline opacity-50"></div>
        </div>
      </motion.div>
    </SectionWrapper>
  );
};

export default Hero;
