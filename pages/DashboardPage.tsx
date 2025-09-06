import React, { useState, useEffect, useCallback } from 'react';
import { articleService } from '../services/articleService';
import { db } from '../firebaseConfig';
import { collection, getDocs } from 'firebase/firestore';
import { Article } from '../types';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from 'recharts';
import { motion } from 'framer-motion';
import { Eye, FileText, MessageSquare } from 'lucide-react';

const DashboardPage: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [commentsCount, setCommentsCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // Buscar artigos e comentários
  const fetchData = useCallback(async () => {
    setIsLoading(true);
    const data = await articleService.getArticles();
    setArticles(data);

    const commentsSnapshot = await getDocs(collection(db, 'comments'));
    setCommentsCount(commentsSnapshot.size);

    setIsLoading(false);
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Estatísticas
  const totalViews = articles.reduce((acc, art) => acc + (art.views || 0), 0);
  const articlesByCategory = Object.values(
    articles.reduce((acc: Record<string, { category: string; count: number }>, art) => {
      if (!acc[art.category]) {
        acc[art.category] = { category: art.category, count: 0 };
      }
      acc[art.category].count++;
      return acc;
    }, {})
  );

  const topArticles = [...articles]
    .sort((a, b) => b.views - a.views)
    .slice(0, 5);

  const COLORS = ['#6366F1', '#22C55E', '#EAB308', '#EF4444', '#06B6D4'];

  return (
    <div className="container mx-auto px-4 py-8 text-gray-900 dark:text-gray-100">
      <h1 className="text-3xl font-extrabold mb-8 text-amber-500">
        📊 Dashboard Analítico
      </h1>

      {isLoading ? (
        <p>Carregando dados...</p>
      ) : (
        <>
          {/* Cards principais */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-indigo-500 to-indigo-700 p-6 rounded-2xl shadow-lg text-white"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-medium">Total de Artigos</h2>
                <FileText size={28} />
              </div>
              <p className="text-4xl font-bold mt-3">{articles.length}</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-green-500 to-green-700 p-6 rounded-2xl shadow-lg text-white"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-medium">Total de Visualizações</h2>
                <Eye size={28} />
              </div>
              <p className="text-4xl font-bold mt-3">{totalViews}</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-amber-500 to-orange-600 p-6 rounded-2xl shadow-lg text-white"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-medium">Total de Comentários</h2>
                <MessageSquare size={28} />
              </div>
              <p className="text-4xl font-bold mt-3">{commentsCount}</p>
            </motion.div>
          </div>

          {/* Gráficos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {/* Artigos por categoria */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
              <h2 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-200">
                Artigos por Categoria
              </h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={articlesByCategory}
                    dataKey="count"
                    nameKey="category"
                    outerRadius={100}
                    label={({ category, percent }) =>
                      `${category} (${(percent * 100).toFixed(0)}%)`
                    }
                  >
                    {articlesByCategory.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Top 5 mais vistos */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
              <h2 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-200">
                Top 5 Artigos mais Vistos
              </h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={topArticles}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="title" hide />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="views" fill="#22C55E" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
              <ul className="mt-4 space-y-2 text-sm">
                {topArticles.map((art) => (
                  <li key={art.id} className="flex justify-between">
                    <span className="font-medium">{art.title}</span>
                    <span className="text-gray-500">{art.views} views</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default DashboardPage;
