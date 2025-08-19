import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { articleService } from '../services/articleService';
import { commentService } from '../services/commentService';
import { Article, Comment } from '../types';
import NotFoundPage from './NotFoundPage';
import { calculateReadingTime } from '../utils/readingTime';
import { useAuth } from '../hooks/useAuth';

const ArticlePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { currentUser } = useAuth();

  const [article, setArticle] = useState<Article | null | undefined>(undefined);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newCommentAuthor, setNewCommentAuthor] = useState('');
  const [newCommentContent, setNewCommentContent] = useState('');

  const fetchArticleAndComments = useCallback(async () => {
    if (id) {
      const articleData = await articleService.getArticleById(id);
      setArticle(articleData);
      if (articleData) {
        const commentsData = await commentService.getCommentsForArticle(id);
        setComments(commentsData);
      }
    }
  }, [id]);

  useEffect(() => {
    fetchArticleAndComments();
  }, [fetchArticleAndComments]);

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !newCommentAuthor.trim() || !newCommentContent.trim()) return;

    await commentService.addComment({
      articleId: id,
      author: newCommentAuthor,
      content: newCommentContent,
    });

    setNewCommentAuthor('');
    setNewCommentContent('');
    fetchArticleAndComments();
  };

  if (article === undefined) return <div className="text-center py-10 dark:text-gray-300">Carregando...</div>;
  if (!article) return <NotFoundPage />;

  const readingTime = calculateReadingTime(article.body);
  const formattedDate = article.publishedDate.toDate().toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const shareUrl = window.location.href;
  const shareText = encodeURIComponent(`Confira esta notícia: ${article.title}`);

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-lg shadow-lg transition-colors duration-300">
        <Link to="/" className="text-amber-600 dark:text-amber-500 hover:underline mb-6 block">&larr; Voltar para a Home</Link>

        <div className="mb-4">
          <span className="font-semibold text-amber-600 dark:text-amber-500 uppercase text-sm">{article.category}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-gray-100 mb-4 leading-tight">{article.title}</h1>
        <div className="flex flex-wrap items-center text-gray-500 dark:text-gray-400 text-sm mb-6">
          <span>Por <strong>{article.author}</strong></span>
          <span className="mx-2">&bull;</span>
          <span>{formattedDate}</span>
          <span className="mx-2">&bull;</span>
          <span>Leitura de {readingTime} min</span>
        </div>

        <img src={article.imageUrl} alt={article.title} className="w-full h-auto object-cover rounded-lg mb-8" />
        <div className="prose prose-lg max-w-none text-gray-800 dark:text-gray-200" style={{ whiteSpace: 'pre-wrap' }}>
          {article.body}
        </div>

        {/* Compartilhar */}
        <div className="mt-10 pt-6 border-t border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Compartilhe esta notícia:</h3>
          <div className="flex space-x-3">
            <a href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`} target="_blank" rel="noopener noreferrer" className="bg-blue-800 text-white px-4 py-2 rounded-md hover:bg-blue-900 transition-colors">Facebook</a>
            <a href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareText}`} target="_blank" rel="noopener noreferrer" className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors">Twitter</a>
            <a href={`https://api.whatsapp.com/send?text=${shareText}%20${shareUrl}`} target="_blank" rel="noopener noreferrer" className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition-colors">WhatsApp</a>
          </div>
        </div>

        {/* Comentários */}
        <div className="mt-10 pt-6 border-t border-gray-200 dark:border-gray-700">
          <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">Comentários ({comments.length})</h3>

          {/* Formulário */}
          <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg mb-6">
            <form onSubmit={handleCommentSubmit} className="space-y-4">
              <input type="text" value={newCommentAuthor} onChange={e => setNewCommentAuthor(e.target.value)} placeholder="Seu nome" required className="w-full p-2 border rounded bg-white dark:bg-gray-600 dark:text-white dark:border-gray-500"/>
              <textarea value={newCommentContent} onChange={e => setNewCommentContent(e.target.value)} placeholder="Escreva seu comentário..." required rows={4} className="w-full p-2 border rounded bg-white dark:bg-gray-600 dark:text-white dark:border-gray-500"/>
              <button type="submit" className="bg-amber-500 text-gray-900 px-4 py-2 rounded-md hover:bg-amber-600 font-semibold">Publicar Comentário</button>
            </form>
          </div>

          {/* Lista de Comentários */}
          <div className="space-y-4">
            {comments.map(comment => (
              <div key={comment.id} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <p className="font-semibold text-gray-800 dark:text-gray-200">{comment.author}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">{comment.timestamp.toDate().toLocaleString('pt-BR')}</p>
                <p className="text-gray-700 dark:text-gray-300">{comment.content}</p>

                {/* Botão de apagar visível apenas para admins */}
                {currentUser?.isAdmin && (
                  <button
                    onClick={async () => {
                      const ok = await commentService.deleteComment(comment.id);
                      if (ok) setComments(comments.filter(c => c.id !== comment.id));
                    }}
                    className="text-red-600 dark:text-red-400 hover:underline text-sm mt-2"
                  >
                    Apagar
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticlePage;
