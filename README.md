README
 · MD
Vuetify Project

Projeto de estudo feito com Vue 3 e Vuetify, com foco em gerenciamento de tarefas. Ele reúne menu lateral, navegação entre páginas e um menu de ações com confirmação antes de excluir.

Tecnologias
Vue 3
Vuetify
Vue Router
TypeScript
Vite
Funcionalidades
Menu lateral que abre e fecha pelo botão da barra superior
Navegação entre páginas (Início, Home e About) usando rotas
Menu de ações por item (Copiar, Duplicar, Bloquear, Editar e Excluir)
Janela de confirmação (dialog) ao clicar em "Excluir"
Como rodar o projeto

Você precisa ter o Node.js instalado.

Clone o repositório:
bash
git clone https://github.com/SEU-USUARIO/NOME-DO-REPOSITORIO.git
Entre na pasta do projeto:
bash
cd NOME-DO-REPOSITORIO
Instale as dependências:
bash
npm install
Inicie o projeto:
bash
npm run dev
Abra no navegador: http://localhost:3000
Estrutura de pastas
src/
├── components/   # Componentes reutilizáveis (ListTask, TaskMenu, DeleteTask)
├── pages/        # Páginas do site (index, home, about)
├── plugins/      # Configurações de plugins (Vuetify)
├── router/       # Rotas do projeto
├── stores/       # Estados globais
├── styles/       # Estilos
├── App.vue       # Estrutura principal (menu lateral e barra superior)
└── main.ts       # Ponto de entrada da aplicação
Próximos passos
[ ] Fazer o botão "Excluir" do dialog remover a tarefa de verdade
[ ] Implementar as ações Copiar, Duplicar, Bloquear e Editar
[ ] Conectar a lista de tarefas a dados reais
