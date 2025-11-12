
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center py-8 sm:py-12 bg-white border-b border-slate-200/80">
      <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
        ColdMail AI
      </h1>
      <p className="mt-3 text-lg text-slate-500">
        Instantly Generate Professional Cold Emails for Free.
      </p>
    </header>
  );
};
