import React from 'react';
import { Link } from 'react-router-dom';
import { Article } from '../types';
import { calculateReadingTime } from '../utils/readingTime';

interface ArticleCardProps {
  article: Article;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
  const readingTime = calculateReadingTime(article.body);

  return (
    <div className="flex space-x-4 border-4 border-yellow-500 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg shadow-md hover:scale-[1.02] transition-transform duration-200 p-2">
      {/* Moldura estilo Habbo */}
      <div className="relative">
        <div className="absolute -top-1 -left-1 w-[calc(100%+8px)] h-[calc(100%+8px)] border-2 border-yellow-700 rounded-sm" />
        <img
          src={article.imageUrl}
          alt={article.title}
          className="w-32 h-24 object-cover border-2 border-yellow-600 rounded-sm relative z-10"
        />
      </div>

      {/* Conteúdo */}
      <div className="flex-1 font-mono">
        <div className="flex items-center space-x-2 text-xs text-gray-700 dark:text-gray-300 mb-1">
          <span className="font-bold text-yellow-700 dark:text-yellow-400 uppercase tracking-wide">
            {article.category}
          </span>
          <span>&bull;</span>
          <span>⏱ {readingTime} min</span>
        </div>

        <Link to={`/article/${article.id}`}>
          <h3 className="text-lg font-extrabold text-gray-900 dark:text-gray-100 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors drop-shadow-[1px_1px_0px_rgba(0,0,0,0.4)]">
            {article.title}
          </h3>
        </Link>

        <p className="text-gray-700 dark:text-gray-400 mt-1 text-sm line-clamp-2">
          {article.summary}
        </p>
      </div>
    </div>
  );
};

export default ArticleCard;
