
import React from 'react';
import { AppTagline, AppTitle, BrainIcon } from '../constants';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-6 flex items-center space-x-3">
        <BrainIcon className="w-10 h-10 text-emerald-600" />
        <div>
          <h1 className="text-3xl font-bold text-slate-800">{AppTitle}</h1>
          <p className="text-sm text-slate-600">{AppTagline}</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
    