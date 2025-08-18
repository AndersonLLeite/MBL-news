import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage: React.FC = () => {
  return (
    <div className="text-center py-20">
      <h1 className="text-6xl font-bold text-gray-800 dark:text-gray-200">404</h1>
      <p className="text-xl text-gray-600 dark:text-gray-400 mt-4">Página não encontrada</p>
      <Link to="/" className="mt-8 inline-block bg-amber-500 text-gray-900 px-6 py-3 rounded-md hover:bg-amber-600 font-semibold">
        Voltar para a Home
      </Link>
    </div>
  );
};

export default NotFoundPage;