import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 dark:bg-gray-900 text-white mt-12 transition-colors duration-300">
      <div className="container mx-auto px-4 py-6 text-center">
        <p className="dark:text-gray-300">&copy; {new Date().getFullYear()} Portal de noticias CN. Todos os direitos reservados.</p>
        <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">Um projeto de notícias para um Habbo mais informado.</p>
      </div>
    </footer>
  );
};

export default Footer;