import React from 'react';
import { Link } from 'react-router-dom';
import { Article } from '../types';

interface SidebarProps {
  articles: Article[];
}

const Sidebar: React.FC<SidebarProps> = ({ articles }) => {
    const mostRead = [...articles].sort((a,b) => b.views - a.views).slice(0, 5);

  return (
    <aside>
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm transition-colors duration-300">
        <h3 className="text-xl font-bold text-amber-500 border-b-2 border-amber-500 pb-2 mb-4">Mais Lidas</h3>
        <ul className="space-y-3">
          {mostRead.map((article, index) => (
            <li key={article.id} className="flex items-start space-x-3">
              <span className="text-2xl font-bold text-amber-500">{index + 1}</span>
              <div>
                <Link to={`/article/${article.id}`} className="text-gray-800 dark:text-gray-200 font-semibold hover:text-amber-600 dark:hover:text-amber-500 transition-colors">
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