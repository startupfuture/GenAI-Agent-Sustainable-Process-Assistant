
import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-slate-800 text-slate-300 py-6 mt-12">
      <div className="container mx-auto px-4 text-center">
        <p>&copy; {currentYear} Sustainable Process Assistant. All rights reserved.</p>
        <p className="text-xs mt-1">Powered by Rolando Llamas</p>
      </div>
    </footer>
  );
};

export default Footer;
    
