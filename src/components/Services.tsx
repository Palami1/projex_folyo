import { motion } from 'framer-motion';
import { Globe, Code2, CircuitBoard } from 'lucide-react';

const Services = () => {
  const servicesData = [
    {
      title: 'Web Design (ອອກແບບເວັບໄຊ)',
      icon: <Globe size={40} className="text-primary" />,
      description: 'ເນັ້ນການອອກແບບ UI ທີ່ທັນສະໄໝ ແລະ ຮອງຮັບທຸກອຸປະກອນ (Responsive Design). ສ້າງປະສົບການການໃຊ້ງານທີ່ດີໃຫ້ກັບຜູ້ໃຊ້.'
    },
    {
      title: 'Web Development (ພັດທະນາເວັບໄຊ)',
      icon: <Code2 size={40} className="text-primary" />,
      description: 'ຊ່ຽວຊານການໃຊ້ React ແລະ Next.js ໃນການສ້າງ Web Application ທີ່ວ່ອງໄວ ແລະ ມີປະສິດທິພາບສູງ.'
    },
    {
      title: 'IoT Solutions (ລະບົບ IoT)',
      icon: <CircuitBoard size={40} className="text-primary" />,
      description: 'ການເຊື່ອມຕໍ່ Hardware (Arduino/Raspberry Pi) ເຂົ້າກັບ Web Dashboard ເພື່ອຕິດຕາມ ແລະ ຄວບຄຸມອຸປະກອນຜ່ານທາງໄກ.'
    }
  ];

  return (
    <section id="services" className="w-full py-20 max-w-7xl mx-auto px-6 sm:px-16">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-light font-bold text-4xl mb-4">
          My <span className="text-primary">Services (ການບໍລິການຂອງຂ້ອຍ)</span>
        </h2>
        <div className="w-24 h-1 bg-primary mx-auto rounded-full shadow-[0_0_10px_#00ADB5]"></div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {servicesData.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="bg-card p-8 rounded-2xl flex flex-col items-center text-center group hover:-translate-y-4 hover:shadow-[0_0_30px_rgba(0,173,181,0.3)] transition-all duration-300 border border-transparent hover:border-primary/50"
          >
            <div className="w-20 h-20 rounded-full bg-dark flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
              {service.icon}
            </div>
            <h3 className="text-light font-bold text-2xl mb-4">{service.title}</h3>
            <p className="text-gray-400 mb-8 leading-relaxed">
              {service.description}
            </p>
            <button className="px-6 py-2 border-2 border-primary text-primary rounded-full font-semibold hover:bg-primary hover:text-dark transition-colors duration-300 shadow-[0_0_10px_rgba(0,173,181,0.2)] mt-auto">
              Hire Me
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Services;
