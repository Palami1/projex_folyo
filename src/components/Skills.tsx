import { motion } from 'framer-motion';

const Skills = () => {
  const electronicsSkills = [
    { name: 'Arduino & ESP32', percentage: 60 },
    { name: 'Raspberry Pi', percentage: 8 },
    { name: 'Sensors & Circuit Design', percentage: 50 },
    { name: 'Hardware Prototyping', percentage: 20 },
  ];

  const webSkills = [
    { name: 'HTML / CSS / Tailwind', percentage: 70 },
    { name: 'React / Next.js (UI)', percentage: 10 },
    { name: 'Firebase Firestore', percentage: 20 },
    { name: 'User-Centric Visual Design', percentage: 60 },
  ];

  const SkillBar = ({ name, percentage }: { name: string, percentage: number }) => (
    <div className="mb-6">
      <div className="flex justify-between mb-2">
        <span className="text-light font-medium">{name}</span>
        <span className="text-primary font-bold">{percentage}%</span>
      </div>
      <div className="w-full bg-card rounded-full h-3 border border-gray-700 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${percentage}%` }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          viewport={{ once: true }}
          className="h-full bg-primary rounded-full relative"
        >
          <div className="absolute inset-0 bg-white/20"></div>
        </motion.div>
      </div>
    </div>
  );

  return (
    <section id="skills" className="w-full py-20 max-w-7xl mx-auto px-6 sm:px-16">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-light font-bold text-4xl mb-4">
          Technical <span className="text-primary">Skills (ທັກສະດ້ານເຕັກນິກ)</span>
        </h2>
        <div className="w-24 h-1 bg-primary mx-auto rounded-full shadow-[0_0_10px_#00ADB5]"></div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-dark/50 p-8 rounded-2xl border border-gray-800 shadow-xl"
        >
          <h3 className="text-primary font-bold text-2xl mb-8 flex flex-col gap-1">
            <span>Electronics & Hardware</span>
            <span className="text-sm font-normal text-gray-400">(ເນັ້ນຄວາມເຂົ້າໃຈພື້ນຖານ ແລະ ການປັບແຕ່ງ UI)</span>
          </h3>
          {electronicsSkills.map(skill => (
            <SkillBar key={skill.name} name={skill.name} percentage={skill.percentage} />
          ))}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-dark/50 p-8 rounded-2xl border border-gray-800 shadow-xl"
        >
          <h3 className="text-primary font-bold text-2xl mb-8 flex items-center gap-2">
            Web & Design / Specialty
          </h3>
          {webSkills.map(skill => (
            <SkillBar key={skill.name} name={skill.name} percentage={skill.percentage} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
