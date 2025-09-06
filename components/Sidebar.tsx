import React from 'react';
import { Link } from 'react-router-dom';
import { Article } from '../types';

interface SidebarProps {
  articles: Article[];
}

const Sidebar: React.FC<SidebarProps> = ({ articles }) => {
  const mostRead = [...articles].sort((a, b) => b.views - a.views).slice(0, 4);
  const latest = [...articles].slice(-3).reverse();
  const categories = ["Futeblokeio", "Política", "Polícia"];

  const randomArticle = articles[Math.floor(Math.random() * articles.length)];

  return (
    <aside className="space-y-8">
      {/* Mais Lidas */}
      <div className="bg-yellow-100 dark:bg-yellow-900/30 border-4 border-yellow-500 rounded-lg shadow-[4px_4px_0px_rgba(0,0,0,0.6)] p-4">
        <h3 className="text-xl font-extrabold text-yellow-700 dark:text-yellow-400 drop-shadow-[2px_2px_0px_rgba(0,0,0,0.7)] mb-4">
          🔥 Mais Lidas
        </h3>
        <ul className="space-y-4">
          {mostRead.map((article, index) => (
            <li
              key={article.id}
              className="flex items-center space-x-3 bg-white dark:bg-gray-800 border-2 border-yellow-600 rounded-md p-2 hover:scale-[1.02] hover:shadow-lg transition-transform"
            >
              {article.imageUrl && (
                <div className="w-14 h-14 border-2 border-yellow-700 rounded-sm overflow-hidden">
                  <img
                    src={article.imageUrl}
                    alt={article.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="flex-1">
                <span className="text-xs text-gray-500 dark:text-gray-400 block mb-1">#{index + 1}</span>
                <Link
                  to={`/article/${article.id}`}
                  className="block font-bold text-gray-800 dark:text-gray-200 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors leading-snug"
                >
                  {article.title}
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
