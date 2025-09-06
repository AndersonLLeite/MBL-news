import React, { useState, useEffect, useCallback } from 'react';
import { articleService } from '../services/articleService';
import { Article } from '../types';

// Tipagem do form (sem id, publishedDate e views)
type ArticleFormData = Omit<Article, 'id' | 'publishedDate' | 'views'>;

// -------------------- COMPONENTES DE FORM --------------------
const FormInput: React.FC<{ 
  name: string, 
  value: string, 
  placeholder: string, 
  required?: boolean,
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}> = ({name, value, placeholder, required, onChange}) => (
  <input
    name={name}
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    required={required}
    className="w-full p-2 border rounded bg-white dark:bg-gray-700 dark:text-white dark:border-gray-600"
  />
);

const FormTextarea: React.FC<{ 
  name: string, 
  value: string, 
  placeholder: string, 
  rows: number,
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
}> = ({name, value, placeholder, rows, onChange}) => (
  <textarea
    name={name}
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    className="w-full p-2 border rounded bg-white dark:bg-gray-700 dark:text-white dark:border-gray-600"
    rows={rows}
  />
);

// -------------------- ADMIN PAGE --------------------
const AdminPage: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [formData, setFormData] = useState<ArticleFormData>({
    title: '',
    summary: '',
    body: '',
    imageUrl: '',
    author: '',
    category: '',
  });

  const [searchTerm, setSearchTerm] = useState(""); // 🔎 termo de busca

  // Buscar artigos
  const fetchArticles = useCallback(async () => {
    setIsLoading(true);
    const data = await articleService.getArticles();
    setArticles(data);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    fetchArticles();
  }, [fetchArticles]);

  // Alterar campos do formulário
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  // Resetar form
  const resetForm = () => {
    setFormData({ title: '', summary: '', body: '', imageUrl: '', author: '', category: '' });
    setEditingArticle(null);
    setIsFormVisible(false);
  };

  // Editar artigo
  const handleEdit = (article: Article) => {
    setEditingArticle(article);
    setFormData({
      title: article.title,
      summary: article.summary,
      body: article.body,
      imageUrl: article.imageUrl,
      author: article.author,
      category: article.category,
    });
    setIsFormVisible(true);
  };

  // Deletar artigo
  const handleDelete = async (id: string) => {
    if (window.confirm('Tem certeza que deseja apagar este artigo?')) {
      await articleService.deleteArticle(id);
      fetchArticles();
    }
  };
  
  // Criar ou atualizar artigo
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingArticle) {
      await articleService.updateArticle(editingArticle.id, formData);
    } else {
      await articleService.createArticle(formData);
    }
    await fetchArticles();
    resetForm();
  };

  // 🔎 Filtrar artigos
  const filteredArticles = articles.filter(article =>
    article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    article.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
    article.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-8 text-gray-900 dark:text-gray-100">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Painel de Administração</h1>
        <button
          onClick={() => { resetForm(); setIsFormVisible(!isFormVisible); }}
          className="bg-amber-500 text-gray-900 px-4 py-2 rounded-md hover:bg-amber-600 font-semibold"
        >
          {isFormVisible ? 'Cancelar' : 'Novo Artigo'}
        </button>
      </div>

      {/* 🔎 Campo de pesquisa */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Pesquisar por título, autor ou categoria..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-2 border rounded bg-white dark:bg-gray-700 dark:text-white dark:border-gray-600"
        />
      </div>

      {isFormVisible && (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-8">
          <h2 className="text-2xl font-semibold mb-4">{editingArticle ? 'Editar Artigo' : 'Criar Novo Artigo'}</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <FormInput name="title" value={formData.title} placeholder="Título" required onChange={handleInputChange}/>
            <FormInput name="author" value={formData.author} placeholder="Autor" required onChange={handleInputChange}/>
            <FormInput name="category" value={formData.category} placeholder="Categoria" required onChange={handleInputChange}/>
            <FormInput name="imageUrl" value={formData.imageUrl} placeholder="URL da Imagem (https://picsum.photos/...)" onChange={handleInputChange}/>
            <FormTextarea name="summary" value={formData.summary} placeholder="Resumo" rows={3} onChange={handleInputChange}/>
            <FormTextarea name="body" value={formData.body} placeholder="Corpo do artigo" rows={10} onChange={handleInputChange}/>
            <div className="flex justify-end space-x-3">
              <button type="button" onClick={resetForm} className="bg-gray-300 dark:bg-gray-600 dark:text-white px-4 py-2 rounded-md">Cancelar</button>
              <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded-md">{editingArticle ? 'Salvar Alterações' : 'Publicar'}</button>
            </div>
          </form>
        </div>
      )}

      {isLoading ? <p>Carregando artigos...</p> : (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          {filteredArticles.length === 0 ? (
            <p>Nenhum artigo encontrado.</p>
          ) : (
            <ul className="space-y-4">
              {filteredArticles.map(article => (
                <li key={article.id} className="flex justify-between items-center p-3 border dark:border-gray-700 rounded-md">
                  <span>{article.title}</span>
                  <div className="space-x-2">
                    <button onClick={() => handleEdit(article)} className="bg-yellow-500 text-white px-3 py-1 rounded">Editar</button>
                    <button onClick={() => handleDelete(article.id)} className="bg-red-600 text-white px-3 py-1 rounded">Apagar</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminPage;
