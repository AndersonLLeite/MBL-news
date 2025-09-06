// HomePage.tsx
import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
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
        const mapped = data.map(a => ({
          ...a,
          publishedDate: 'toDate' in a.publishedDate ? a.publishedDate.toDate() : new Date(a.publishedDate)
        }));
        setArticles(mapped);
      } catch (error) {
        console.error("Failed to fetch articles:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchArticles();
  }, []);

  const categories = useMemo(() => ['Todos', ...new Set(articles.map(a => a.category))], [articles]);

  const filteredArticles = articles
    .filter(article => {
      const matchesSearch = !searchQuery || 
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.body.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory = categoryQuery === 'Todos' || article.category === categoryQuery;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => b.publishedDate.getTime() - a.publishedDate.getTime());

  const handleCategoryChange = (category: string) => {
    setSearchParams(params => {
      params.set('category', category);
      return params;
    });
  };

  if (loading) return <div className="text-center py-10 dark:text-gray-300">Carregando notícias...</div>;

  const featuredArticle = filteredArticles[0];
  const otherArticles = filteredArticles.slice(1, 4);

  const futebolArticles = articles
    .filter(a => a.category.toLowerCase() === 'futeblokeio')
    .sort((a, b) => b.publishedDate.getTime() - a.publishedDate.getTime())
    .slice(0, 3);

  const politicaArticles = articles
    .filter(a => a.category.toLowerCase() === 'política')
    .sort((a, b) => b.publishedDate.getTime() - a.publishedDate.getTime())
    .slice(0, 3);

  const policiaArticles = articles
    .filter(a => a.category.toLowerCase() === 'polícia')
    .sort((a, b) => b.publishedDate.getTime() - a.publishedDate.getTime())
    .slice(0, 3);

  return (
    <main className="container mx-auto px-4 py-8">
      {/* Filtros com estilo Habbo */}
      <div className="mb-10 bg-yellow-100 dark:bg-yellow-900/20 border-4 border-yellow-500 rounded-lg shadow-lg p-4">
        <div className="flex flex-wrap gap-3 justify-center">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-5 py-2 font-mono font-bold border-2 border-yellow-700 rounded-md shadow-md transform transition-all ${
                categoryQuery === cat
                  ? 'bg-yellow-500 text-gray-900 shadow-inner scale-[1.05]'
                  : 'bg-gray-200 dark:bg-gray-700 dark:text-gray-200 hover:bg-yellow-300 dark:hover:bg-yellow-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Conteúdo principal */}
      {filteredArticles.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-4 order-2 lg:order-1 space-y-6">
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
        <div className="text-center py-10">
          <h2 className="text-2xl font-semibold dark:text-white">Nenhum resultado encontrado</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Tente ajustar sua busca ou filtros.</p>
        </div>
      )}

      {/* Seções com título estilo Habbo */}
      {futebolArticles.length > 0 && (
        <section className="mt-12">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-extrabold text-yellow-600 drop-shadow-[2px_2px_0px_rgba(0,0,0,0.5)]">
              ⚽ Futeblokeio
            </h2>
            <Link to={`/category/Futeblokeio`} className="text-yellow-600 font-mono font-semibold hover:underline">
              Ver todas
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {futebolArticles.map(article => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </section>
      )}

      {politicaArticles.length > 0 && (
        <section className="mt-12">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-extrabold text-yellow-600 drop-shadow-[2px_2px_0px_rgba(0,0,0,0.5)]">
              🏛 Política
            </h2>
            <Link to={`/category/Política`} className="text-yellow-600 font-mono font-semibold hover:underline">
              Ver todas
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {politicaArticles.map(article => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </section>
      )}

      {policiaArticles.length > 0 && (
        <section className="mt-12">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-extrabold text-yellow-600 drop-shadow-[2px_2px_0px_rgba(0,0,0,0.5)]">
              👮 Polícia
            </h2>
            <Link to={`/category/Polícia`} className="text-yellow-600 font-mono font-semibold hover:underline">
              Ver todas
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {policiaArticles.map(article => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
};

export default HomePage;
