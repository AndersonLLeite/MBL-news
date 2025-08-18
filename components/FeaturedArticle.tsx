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
    <div className="border-r border-l border-gray-200 dark:border-gray-700 px-6">
       <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-2">
            <span className="font-semibold text-amber-600 dark:text-amber-500 uppercase">{article.category}</span>
            <span>&bull;</span>
            <span>Leitura de {readingTime} min</span>
        </div>
      <Link to={`/article/${article.id}`}>
        <img src={article.imageUrl} alt={article.title} className="w-full h-auto object-cover rounded-lg mb-4" />
        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100 hover:text-amber-600 dark:hover:text-amber-500 transition-colors leading-tight">
          {article.title}
        </h2>
      </Link>
      <p className="text-gray-700 dark:text-gray-300 mt-2 text-lg">{article.summary}</p>
    </div>
  );
};

export default FeaturedArticle;