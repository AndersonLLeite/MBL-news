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
    <div className="flex space-x-4 border-b border-gray-200 dark:border-gray-700 py-4">
      <img src={article.imageUrl} alt={article.title} className="w-32 h-24 object-cover rounded" />
      <div className="flex-1">
        <div className="flex items-center space-x-2 text-xs text-gray-500 dark:text-gray-400 mb-1">
            <span className="font-semibold text-amber-600 dark:text-amber-500 uppercase">{article.category}</span>
            <span>&bull;</span>
            <span>Leitura de {readingTime} min</span>
        </div>
        <Link to={`/article/${article.id}`}>
          <h3 className="text-lg font-bold text-gray-800 dark:text-gray-200 hover:text-amber-600 dark:hover:text-amber-500 transition-colors">{article.title}</h3>
        </Link>
        <p className="text-gray-600 dark:text-gray-400 mt-1 text-sm">{article.summary}</p>
      </div>
    </div>
  );
};

export default ArticleCard;