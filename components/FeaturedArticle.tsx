import React from 'react';
import { Link } from 'react-router-dom';
import { Article } from '../types';
import { calculateReadingTime } from '../utils/readingTime';

interface FeaturedArticleProps {
  article: Article;
}

const FeaturedArticle: React.FC<FeaturedArticleProps> = ({ article }) => {
  const readingTime = calculateReadingTime(article.body);

  return (
    <div className="bg-yellow-100 dark:bg-yellow-900/30 border-4 border-yellow-500 shadow-[6px_6px_0px_rgba(0,0,0,0.7)] rounded-lg p-6 mb-8">
      {/* Info acima */}
      <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 mb-3">
        <span className="font-bold text-yellow-700 dark:text-yellow-400 uppercase drop-shadow-[1px_1px_0px_rgba(0,0,0,0.7)]">
          {article.category}
        </span>
        <span className="text-yellow-600 dark:text-yellow-400">&bull;</span>
        <span className="text-xs">Leitura de {readingTime} min</span>
      </div>

      {/* Imagem com moldura */}
      <Link to={`/article/${article.id}`} className="block">
        <div className="w-full h-64 border-4 border-yellow-700 rounded-sm overflow-hidden mb-4 shadow-[4px_4px_0px_rgba(0,0,0,0.7)]">
          <img
            src={article.imageUrl}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Título em destaque */}
        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100 drop-shadow-[2px_2px_0px_rgba(0,0,0,0.7)] hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors leading-tight">
          {article.title}
        </h2>
      </Link>

      {/* Resumo */}
      <p className="text-gray-700 dark:text-gray-300 mt-3 text-lg leading-snug">
        {article.summary}
      </p>
    </div>
  );
};

export default FeaturedArticle;
