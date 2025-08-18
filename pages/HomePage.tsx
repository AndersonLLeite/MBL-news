import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { articleService } from '../services/articleService';
import { Article } from '../types';
import FeaturedArticle from '../components/FeaturedArticle';
import ArticleCard from '../components/ArticleCard';
import Sidebar from '../components/Sidebar';

const HomePage: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get('q') || '';
  const categoryQuery = searchParams.get('category') || 'Todos';

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const data = await articleService.getArticles();
        setArticles(data);
      } catch (error) {
        console.error("Failed to fetch articles:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchArticles();
  }, []);

  const categories = useMemo(() => ['Todos', ...new Set(articles.map(a => a.category))], [articles]);

  const filteredArticles = articles.filter(article => {
    const matchesSearch = () => {
      if (!searchQuery) return true;
      const lowerCaseQuery = searchQuery.toLowerCase();
      return (
        article.title.toLowerCase().includes(lowerCaseQuery) ||
        article.summary.toLowerCase().includes(lowerCaseQuery) ||
        article.body.toLowerCase().includes(lowerCaseQuery)
      );
    }
    const matchesCategory = () => {
        if (categoryQuery === 'Todos') return true;
        return article.category === categoryQuery;
    }
    return matchesSearch() && matchesCategory();
  });

  const handleCategoryChange = (category: string) => {
    setSearchParams(params => {
        params.set('category', category);
        return params;
    });
  };

  if (loading) {
    return <div className="text-center py-10 dark:text-gray-300">Carregando notícias...</div>;
  }
  
  const featuredArticle = filteredArticles[0];
  const otherArticles = filteredArticles.slice(1);

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <div className="flex flex-wrap gap-2 justify-center">
            {categories.map(cat => (
                <button 
                    key={cat}
                    onClick={() => handleCategoryChange(cat)}
                    className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors ${categoryQuery === cat ? 'bg-amber-500 text-gray-900' : 'bg-gray-200 dark:bg-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600'}`}
                >
                    {cat}
                </button>
            ))}
        </div>
      </div>

      {filteredArticles.length > 0 ? (
         <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column */}
            <div className="lg:col-span-4 order-2 lg:order-1">
            {otherArticles.map(article => (
                <ArticleCard key={article.id} article={article} />
            ))}
            </div>
            
            {/* Center Column */}
            <div className="lg:col-span-5 order-1 lg:order-2">
                {featuredArticle && <FeaturedArticle article={featuredArticle} />}
            </div>

            {/* Right Column */}
            <div className="lg:col-span-3 order-3 lg:order-3">
            <Sidebar articles={articles} />
            </div>
        </div>
      ) : (
        <div className="text-center py-10 container mx-auto px-4">
            <h2 className="text-2xl font-semibold dark:text-white">Nenhum resultado encontrado</h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2">Tente ajustar sua busca ou filtros.</p>
        </div>
      )}
    </main>
  );
};

export default HomePage;