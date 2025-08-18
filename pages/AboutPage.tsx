import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg transition-colors duration-300">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-gray-100 mb-6">
          Sobre o MBL News
        </h1>
        <div className="prose prose-lg max-w-none text-gray-800 dark:text-gray-200 space-y-4">
          <p>
            Bem-vindo ao MBL News, o seu portal de notícias dedicado exclusivamente ao universo do <strong>Movimento Brasil Livre (MBL) do RPG do Habbo Hotel</strong>.
          </p>
          <p className="font-semibold text-amber-700 dark:text-amber-500 border-l-4 border-amber-500 pl-4 bg-amber-50 dark:bg-amber-900/10 py-2">
            É fundamental esclarecer que este site e o partido MBL aqui retratado são parte de um Role-Playing Game (RPG) dentro da comunidade do Habbo Hotel e <strong>não possuem qualquer afiliação, vínculo ou relação com o partido político MBL (Movimento Brasil Livre) da vida real</strong>.
          </p>
          <p>
            Todas as notícias, artigos, eventos e personagens mencionados neste portal são fictícios e se referem a acontecimentos e narrativas que ocorrem dentro do jogo. Nosso objetivo é criar um ambiente imersivo e divertido para os participantes do nosso RPG, documentando a "vida política" do nosso partido virtual.
          </p>
          <p>
            Agradecemos a sua visita e esperamos que você aprecie o conteúdo que criamos para a nossa comunidade de jogadores.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;