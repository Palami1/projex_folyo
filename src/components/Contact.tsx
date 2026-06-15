import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';
import { useState, useRef } from 'react'; // ເພີ່ມ useRef ເຂົ້າມາ
import emailjs from '@emailjs/browser'; // Import emailjs
import SectionWrapper from './SectionWrapper';

const Contact = () => {
  const formRef = useRef<HTMLFormElement>(null); // ສ້າງ Ref ສຳລັບຜູກກັບ Form

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // --- ສ່ວນ Logic ການສົ່ງ Email ແທ້ ---
    emailjs.sendForm(
      'service_wmih1qb',   // Service ID
      'template_95ikq5w',  // Template ID
      formRef.current!,    // ອ້າງອີງຫາ Form ຜ່ານ Ref
      '8vHSfNWKF6G9E5Fyy'  // Public Key ຂອງເຈົ້າ
    )
    .then((result) => {
        console.log(result.text);
        alert("Message sent successfully! ຂອບໃຈທີ່ຕິດຕໍ່ມາເດີ້.");
        // ລ້າງຂໍ້ມູນໃນຟອມຫຼັງສົ່ງສຳເລັດ
        setFormData({ name: '', email: '', message: '' });
    }, (error) => {
        console.log(error.text);
        alert("Failed to send message: " + error.text);
    })
    .finally(() => {
        setIsSubmitting(false);
    });
  };

  return (
    <SectionWrapper id="contact" className="w-full">
      <div className="text-center mb-16">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-light font-bold text-4xl mb-4"
        >
          Get In <span className="text-primary">Touch</span>
        </motion.h2>
        <div className="w-24 h-1 bg-primary mx-auto rounded-full shadow-[0_0_10px_#00ADB5]"></div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto">
        {/* Contact Info Sidebar (ຄືເກົ່າບໍ່ປ່ຽນ UI) */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex-1 space-y-8"
        >
          <div>
            <h3 className="text-light font-bold text-2xl mb-6 flex items-center gap-3">
              <MessageSquare className="text-primary" /> 
              Let's Talk
            </h3>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              ຂ້ອຍເປີດຮັບທຸກໂອກາດໃນການຮ່ວມງານ ແລະ ໂປຣເຈັກໃໝ່ໆ. ສາມາດຕິດຕໍ່ຫາຂ້ອຍໄດ້ໂດຍກົງຜ່ານຊ່ອງທາງລຸ່ມນີ້:
            </p>
          </div>

          <div className="space-y-6">
            <div className="group flex items-center gap-6 p-4 rounded-2xl bg-card/30 border border-gray-800 hover:border-primary/30 transition-all duration-300">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-dark transition-all duration-300">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-1">Phone</p>
                <p className="text-light font-bold text-lg">+856 20 58 78 77 88</p>
              </div>
            </div>
            
            <div className="group flex items-center gap-6 p-4 rounded-2xl bg-card/30 border border-gray-800 hover:border-primary/30 transition-all duration-300">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-dark transition-all duration-300">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-1">Email</p>
                <p className="text-light font-bold text-lg">palamiphomaly@gmail.com</p>
              </div>
            </div>
            
            <div className="group flex items-center gap-6 p-4 rounded-2xl bg-card/30 border border-gray-800 hover:border-primary/30 transition-all duration-300">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-dark transition-all duration-300">
                <MapPin size={24} />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-1">Location</p>
                <p className="text-light font-bold text-lg">Vientiane, Laos</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact Form (ປ່ຽນແຕ່ Logic ການສົ່ງ) */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex-[1.5] bg-card/50 backdrop-blur-sm p-8 sm:p-10 rounded-3xl border border-gray-800 shadow-2xl"
        >
          {/* ໃສ່ ref={formRef} ເພື່ອໃຫ້ emailjs ດຶງຂໍ້ມູນໄປໄດ້ */}
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-400 ml-1">Your Name</label>
                <input 
                  type="text" 
                  name="name" 
                  placeholder="John Doe" 
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-dark/50 border border-gray-700 rounded-xl px-5 py-4 text-light focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-400 ml-1">Email Address</label>
                <input 
                  type="email" 
                  name="email" 
                  placeholder="john@example.com" 
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-dark/50 border border-gray-700 rounded-xl px-5 py-4 text-light focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300"
                  required
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-400 ml-1">Message</label>
              <textarea 
                name="message" 
                placeholder="Write your message here..." 
                value={formData.message}
                onChange={handleChange}
                rows={5}
                className="w-full bg-dark/50 border border-gray-700 rounded-xl px-5 py-4 text-light focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300 resize-none"
                required
              ></textarea>
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full sm:w-fit px-10 py-4 bg-primary text-dark font-bold rounded-xl hover:shadow-[0_0_20px_#00ADB5] hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-70 disabled:hover:scale-100"
            >
              {isSubmitting ? "Sending..." : "Send Message"} 
              <Send size={20} />
            </button>
          </form>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};

export default Contact;