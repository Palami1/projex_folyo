import { ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-dark py-8 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-16 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-gray-400 text-sm">
          Copyright 2024 All Rights Reserved By <span className="text-primary cursor-pointer hover:underline">John Doe</span>.
        </p>
        
        <button 
          onClick={scrollToTop}
          className="md:absolute right-6 sm:right-16 -top-5 w-10 h-10 bg-primary rounded-md flex items-center justify-center text-dark hover:shadow-[0_0_15px_#00ADB5] transition-all duration-300"
          aria-label="Scroll to top"
        >
          <ArrowUp size={20} />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
