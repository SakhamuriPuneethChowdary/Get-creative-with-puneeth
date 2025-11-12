
import React from 'react';

const SparkleIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M9 4.5a.75.75 0 01.721.544l.813 2.846a3.75 3.75 0 002.863 2.863l2.846.813a.75.75 0 010 1.442l-2.846.813a3.75 3.75 0 00-2.863 2.863l-.813 2.846a.75.75 0 01-1.442 0l-.813-2.846a3.75 3.75 0 00-2.863-2.863l-2.846-.813a.75.75 0 010-1.442l2.846-.813A3.75 3.75 0 007.466 7.89l.813-2.846A.75.75 0 019 4.5zM18 1.5a.75.75 0 01.728.568l.258 1.036a.75.75 0 00.568.568l1.036.258a.75.75 0 010 1.456l-1.036.258a.75.75 0 00-.568.568l-.258 1.036a.75.75 0 01-1.456 0l-.258-1.036a.75.75 0 00-.568-.568l-1.036-.258a.75.75 0 010-1.456l1.036-.258a.75.75 0 00.568-.568l.258-1.036A.75.75 0 0118 1.5zM16.5 15a.75.75 0 01.712.513l.394 1.183a.75.75 0 00.513.513l1.183.394a.75.75 0 010 1.424l-1.183.394a.75.75 0 00-.513.513l-.394 1.183a.75.75 0 01-1.424 0l-.394-1.183a.75.75 0 00-.513-.513l-1.183-.394a.75.75 0 010-1.424l1.183-.394a.75.75 0 00.513-.513l.394-1.183a.75.75 0 01.712-.513z" clipRule="evenodd" />
    </svg>
);


export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <div className="flex items-center justify-center gap-3">
        <SparkleIcon className="w-8 h-8 text-brand-secondary" />
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-300 to-blue-500">
          Creative Content Studio
        </h1>
      </div>
      <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">
        Your AI partner for crafting compelling stories, song lyrics, and scripts in multiple languages.
      </p>
    </header>
  );
};
