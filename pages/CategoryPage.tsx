// CategoryPage.tsx
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { articleService } from '../services/articleService';
import { Article } from '../types';
import ArticleCard from '../components/ArticleCard';

const CategoryPage: React.FC = () => {
  const { category } = useParams<{ category: string }>();
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const data = await articleService.getArticles();

        // Converte publishedDate de Timestamp para Date
        const mapped = data.map(a => ({
          ...a,
          publishedDate: 'toDate' in a.publishedDate ? a.publishedDate.toDate() : new Date(a.publishedDate)
        }));

        // Filtra pela categoria e ordena por data decrescente
        const filtered = mapped
          .filter(a => a.category.toLowerCase() === category?.toLowerCase())
          .sort((a, b) => b.publishedDate.getTime() - a.publishedDate.getTime());

        setArticles(filtered);
      } catch (error) {
        console.error("Erro ao buscar artigos:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, [category]);

  if (loading) {
    return <div className="text-center py-10 dark:text-gray-300">Carregando notícias...</div>;
  }

  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-amber-500 mb-6">{category}</h1>
      
      {articles.length === 0 ? (
        <p className="text-gray-600 dark:text-gray-400">Nenhuma notícia encontrada nesta categoria.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map(article => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </main>
  );
};

export default CategoryPage;
