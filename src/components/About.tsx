import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, Briefcase, Calendar, Award, Wrench, Sparkles } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import profileImg from './houd_me1.jpeg';

const About = () => {
  // ເພີ່ມ Tab 'skills' ເຂົ້າໄປເພື່ອໃຫ້ໃສ່ຂໍ້ມູນ Technical Skills ໄດ້ຄົບ
  const [activeTab, setActiveTab] = useState('education');

  const tabContents = {
    // 1. Education: ຂໍ້ມູນການສຶກສາປີສຸດທ້າຍ
    // 1. Education: ລວມປະຫວັດການຮຽນ ແລະ ໃບປະກາດຝຶກອົບຮົມ (ຂໍ້ມູນຕາມໃບຢັ້ງຢືນແທ້)
education: [
  {
    title: "ນັກສຶກສາວິສະວະກຳເອເລັກໂຕຣນິກ (ປີສຸດທ້າຍ)",
    institution: "ມະຫາວິທະຍາໄລແຫ່ງຊາດລາວ",
    duration: "2023 - 2026",
    description: "ເນັ້ນການຮຽນຮູ້ດ້ານ Hardware ຮ່ວມກັບການປັບໃຊ້ Software ເພື່ອແກ້ໄຂບັນຫາຕົວຈິງ (Electronics Engineering)."
  },
  {
    title: "Digital Software Training: Data Science & AI",
    institution: "K-LAB Vientiane (National University of Laos)",
    duration: "10 - 21 ພະຈິກ 2025",
    description: "ສຳເລັດການຝຶກອົບຮົມແບບເຂັ້ມຂຸ້ນ 10 ມື້ (40 ຊົ່ວໂມງເຕັມ) ໃນຫົວຂໍ້ Data Science & AI ໂດຍການຮ່ວມມືກັບ NIPA (South Korea)."
  },
  {
    title: "Digital Making: Physical Computing & 3D Modeling",
    institution: "K-LAB Vientiane (National University of Laos)",
    duration: "14 - 24 ກໍລະກົດ 2025",
    description: "ຜ່ານການຝຶກອົບຮົມ 8 ມື້ (32 ຊົ່ວໂມງ) ໃນດ້ານ Safety Training, 3D Modeling, CNC ແລະ ການຂຽນໂປຣແກຣມຄວບຄຸມ Hardware."
  },
  {
    title: "Web Development & JavaScript Foundations",
    institution: "BornToDev Academy (Open Access)",
    duration: "ອອກໃຫ້ເມື່ອ 23 ທັນວາ 2025",
    description: "ສຳເລັດຫຼັກສູດ Introduction to JavaScript ແລະ Fundamental Web Dev (HTML5 & CSS3) ພ້ອມຜ່ານການທົດສອບວັດລະດັບຄວາມຮູ້ (Passing Grade)."
  },
  {
    title: "UX Design Decode",
    institution: "BornToDev Academy (Open Access)",
    duration: "ອອກໃຫ້ເມື່ອ 13 ທັນວາ 2025",
    description: "ສຶກສາຫຼັກການອອກແບບ User Experience (UX) ເພື່ອພັດທະນາ Product ໃຫ້ຕອບໂຈດຜູ້ໃຊ້ງານ (Certificate ID: ljNwUOirfUwQ)."
  },
  {
    title: "Workshop: ການພັດທະນາໂຄງຮ່າງນະວັດຕະກຳ (Arduino)",
    institution: "ຄະນະວິສະວະກຳສາດ, ມຊ",
    duration: "23, 24, 30 ພະຈິກ 2024",
    description: "ເຂົ້າຮ່ວມການຝຶກອົບຮົມພາກປະຕິບັດ ການຂຽນໂປຣແກຣມ Arduino ເພື່ອສ້າງໂຄງຮ່າງນະວັດຕະກຳ (ເລກທີ: 119/ພຍກ)."
  }
],

    // 2. Experience: ຂໍ້ມູນຝຶກງານ LTC ແລະ ໂປຣເຈັກ IoT
    experience: [
      {
        title: "Internship at Lao Telecommunication (LTC)",
        institution: "ລາວ ໂທລະຄົມ",
        duration: "2026",
        description: "ກຳລັງຈະສຳເລັດການຝຶກງານທີ່ ລາວ ໂທລະຄົມ. ໄດ້ຮຽນຮູ້ລະບົບການເຮັດວຽກຂອງອົງກອນຂະໜາດໃຫຍ່ ແລະ ຝຶກຝົນທັກສະການພັດທະນາລະບົບໃຫ້ມີຄວາມເປັນມືອາຊີບ."
      },
      {
        title: "Smart Soil Monitoring System",
        institution: "Featured IoT Project (ໂປຣເຈັກ)",
        duration: "2024",
        description: "ພັດທະນາລະບົບຕິດຕາມຄຸນນະພາບດິນ (NPK) ໂດຍໃຊ້ Raspberry Pi ເປັນຕົວຈັດການຂໍ້ມູນ ແລະ ສະແດງຜົນ (Monitoring)."
      }
    ],

    // 3. Technical Skills: ຍັດຂໍ້ມູນ Electronics, Web ແລະ Specialty ລົງນີ້
    skills: [
      {
        title: "Electronics & Hardware",
        institution: "Arduino, ESP32, Raspberry Pi",
        duration: "Core Skill",
        description: "ພັດທະນາໂຄງຮ່າງລະບົບ, ເຊື່ອມຕໍ່ ແລະ ອ່ານຄ່າຈາກ Sensors ເພື່ອສະແດງຜົນຂໍ້ມູນ."
      },
      {
        title: "Web & Design",
        institution: "HTML, CSS, Tailwind, Next.js",
        duration: "Frontend",
        description: "ມີພື້ນຖານ HTML/CSS ທີ່ແໜ້ນ. ເຂົ້າໃຈໂຄງສ້າງ React/Next.js ແລະ ປັບແຕ່ງ UI ໃຫ້ສວຍງາມຮ່ວມກັບ Firebase."
      },
      {
        title: "Specialty & AI",
        institution: "Lao PDF Automation",
        duration: "Specialist",
        description: "ສ້າງເອກະສານ PDF ພາສາລາວ (pdf-lib) ແລະ ໃຊ້ AI ຊ່ວຍໃນການແກ້ໄຂ Logic ຍາກໆໃຫ້ເຮັດວຽກໄດ້ໄວ."
      }
    ]
  };

  return (
    <SectionWrapper id="about" className="flex flex-col md:flex-row items-start justify-between gap-12 lg:gap-20">
      {/* Left Column: Portrait - Sticky on Desktop */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="md:sticky md:top-24 w-full md:w-[40%] max-w-sm lg:max-w-md mx-auto md:mx-0"
      >
        <div className="relative group">
          <div className="absolute -inset-2 bg-gradient-to-r from-primary to-cyan-400 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border-2 border-primary/20 shadow-2xl">
            <img 
              src={profileImg} 
              alt="Professional Portrait" 
              className="w-full h-full object-cover transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent opacity-60"></div>
          </div>
          
          <div className="absolute -bottom-6 -right-6 bg-card border border-primary/30 p-5 rounded-xl shadow-xl hidden lg:block">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Award size={24} />
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-widest font-bold mb-0.5">Status</p>
                <p className="text-base font-black text-light leading-tight">Final Year Student</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Right Column: Content */}
      <div className="flex-1 w-full md:pt-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-10 text-center md:text-left">
            <h2 className="text-light font-bold text-4xl mb-6">
              About <span className="text-primary">Me</span>
            </h2>
            
            <p className="text-gray-300 text-lg leading-relaxed max-w-2xl">
              ຂ້ອຍມັກທ້າທາຍຕົນເອງດ້ວຍການເອົາ **Hardware** ກັບ **Software** ມາເຮັດວຽກຮ່ວມກັນ. ໂປຣເຈັກລ່າສຸດທີ່ຂ້ອຍພູມໃຈແມ່ນ **Digital Form Platform** ທີ່ປ່ຽນວຽກເອກະສານເຈ້ຍໃຫ້ເປັນລະບົບ Online 100%. ຈຸດທີ່ຂ້ອຍເນັ້ນແມ່ນການເຮັດ **Automation PDF** ໃຫ້ຮອງຮັບພາສາລາວ ແລະ ອອກແບບໃຫ້ກົງຕາມ Format ມາດຕະຖານ.
            </p>
          </div>

          {/* Tabs Navigation */}
          <div className="flex flex-wrap gap-2 p-1 bg-dark-lighter/50 backdrop-blur-sm rounded-xl mb-12 border border-gray-800/50 w-fit mx-auto md:mx-0">
            <button 
              onClick={() => setActiveTab('education')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-bold transition-all duration-300 ${activeTab === 'education' ? 'bg-primary text-dark shadow-[0_0_15px_rgba(0,173,181,0.3)]' : 'text-gray-400 hover:text-light'}`}
            >
              <GraduationCap size={18} /> Education
            </button>
            <button 
              onClick={() => setActiveTab('experience')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-bold transition-all duration-300 ${activeTab === 'experience' ? 'bg-primary text-dark shadow-[0_0_15px_rgba(0,173,181,0.3)]' : 'text-gray-400 hover:text-light'}`}
            >
              <Briefcase size={18} /> Experience
            </button>
            <button 
              onClick={() => setActiveTab('skills')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-bold transition-all duration-300 ${activeTab === 'skills' ? 'bg-primary text-dark shadow-[0_0_15px_rgba(0,173,181,0.3)]' : 'text-gray-400 hover:text-light'}`}
            >
              <Wrench size={18} /> Skills
            </button>
          </div>

          {/* Tab Content */}
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="grid gap-8"
              >
                {tabContents[activeTab as keyof typeof tabContents].map((item, index) => (
                  <div key={index} className="group relative pl-10">
                    {/* Progress Indicator Line */}
                    <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/40 to-transparent group-hover:from-primary transition-colors duration-500"></div>
                    
                    {/* Dot */}
                    <div className="absolute left-[-5px] top-1.5 w-3 h-3 rounded-full bg-dark border-2 border-primary shadow-[0_0_10px_rgba(0,173,181,0.5)] group-hover:scale-125 transition-transform duration-300"></div>
                    
                    <div className="bg-card/30 p-6 rounded-2xl border border-gray-800/30 group-hover:border-primary/20 group-hover:bg-primary/[0.02] transition-all duration-300">
                      <h4 className="text-light font-bold text-xl mb-2 group-hover:text-primary transition-colors">{item.title}</h4>
                      
                      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-primary/80 mb-4 font-semibold uppercase tracking-wider">
                        <span className="flex items-center gap-2 bg-primary/5 px-2.5 py-1 rounded-md">
                          <Calendar size={14} /> {item.duration}
                        </span>
                        <span className="flex items-center gap-2 text-gray-400 normal-case tracking-normal">
                          <Sparkles size={14} className="text-primary" /> {item.institution}
                        </span>
                      </div>
                      
                      <p className="text-gray-400 leading-relaxed text-base">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};

export default About;