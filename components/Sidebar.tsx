import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Article } from '../types';

interface SidebarProps {
  articles: Article[];
}

interface PlayerAvatar {
  name: string;
  figureString: string;
  avatarUrl: string;
  error?: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ articles }) => {
  const mostRead = [...articles].sort((a, b) => b.views - a.views).slice(0, 5);
  const playerNames = ['@ANDERSON@', 'GaloDeBrigA.,'];

  const [players, setPlayers] = useState<PlayerAvatar[]>([]);

  useEffect(() => {
    async function fetchAvatars() {
      const results: PlayerAvatar[] = await Promise.all(
        playerNames.map(async (name) => {
          try {
            const resp = await fetch(
              `https://www.habbo.com.br/api/public/users?name=${encodeURIComponent(name)}`
            );
            if (!resp.ok) throw new Error('Usuário não encontrado');
            const data = await resp.json();
            const figure = data.figureString || data.figure; // ajuste conforme a resposta real
            const avatarUrl = `https://www.habbo.com/habbo-imaging/avatarimage?figure=${encodeURIComponent(
              figure
            )}&action=std&direction=2&head_direction=3&size=l`;
            return { name, figureString: figure, avatarUrl };
          } catch {
            return { name, figureString: '', avatarUrl: '', error: true };
          }
        })
      );
      setPlayers(results);
    }

    fetchAvatars();
  }, []);

  return (
    <aside>
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm transition-colors duration-300">
        <h3 className="text-xl font-bold text-amber-500 border-b-2 border-amber-500 pb-2 mb-4">
          Mais Lidas
        </h3>
        <ul className="space-y-3">
          {mostRead.map((article, index) => (
            <li key={article.id} className="flex items-start space-x-3">
              <span className="text-2xl font-bold text-amber-500">{index + 1}</span>
              <div>
                <Link
                  to={`/article/${article.id}`}
                  className="text-gray-800 dark:text-gray-200 font-semibold hover:text-amber-600 dark:hover:text-amber-500 transition-colors"
                >
                  {article.title}
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Nova seção: Jogadores */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm mt-6 transition-colors duration-300">
        <h3 className="text-xl font-bold text-amber-500 border-b-2 border-amber-500 pb-2 mb-4">
          Presidentes do partido
        </h3>
        <div className="flex flex-col space-y-4">
          {players.map((player) => (
            <div key={player.name} className="flex items-center space-x-3">
              {player.error ? (
                <div className="w-16 h-16 bg-gray-200 dark:bg-gray-600 rounded-md flex items-center justify-center">
                  <span className="text-xs text-red-500">Erro</span>
                </div>
              ) : (
                <img
                  src={player.avatarUrl}
                  alt={player.name}
                  className="w-16 h-16 object-contain rounded-md"
                />
              )}
              <span className="text-gray-800 dark:text-gray-200 font-semibold">
                {player.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
