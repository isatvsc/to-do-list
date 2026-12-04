# Vuetify Project

Projeto de estudo desenvolvido com **Vue 3** e **Vuetify**, com foco na criação de uma interface para gerenciamento de tarefas.

O projeto reúne navegação entre páginas, menu lateral, menus de ações por tarefa e janelas de confirmação.

## Tecnologias utilizadas

- Vue 3
- Vuetify
- Vue Router
- TypeScript
- Vite

## Funcionalidades

- [x] Menu lateral que abre e fecha pelo botão da barra superior.
- [x] Navegação entre páginas (Início, Home e About) utilizando rotas.
- [x] Menu de ações por tarefa:
  - Editar
  - Excluir
- [x] Janela de confirmação (_Dialog_) ao selecionar a opção "Excluir".
- [x] Remoção de tarefas após confirmação.
- [x] Implementação das ações Copiar, Duplicar, Bloquear e Editar.
- [x] Integração da lista de tarefas com dados reais.

## Como executar o projeto

### Pré-requisitos

É necessário ter o [Node.js](https://nodejs.org/) instalado.

### Instalação

**1. Clone o repositório:**

```bash
git clone https://github.com/SEU-USUARIO/NOME-DO-REPOSITORIO.git
```

**2. Acesse a pasta do projeto:**

```bash
cd NOME-DO-REPOSITORIO
```

**3. Instale as dependências:**

```bash
npm install
```

**4. Inicie o servidor de desenvolvimento:**

```bash
npm run dev
```

**5. Acesse o endereço indicado pelo Vite no terminal.**

Normalmente: `http://localhost:3000`

## Estrutura de pastas

```text
src/
├── components/
│   ├── AboutCard.vue
│   ├── Alert.vue
│   ├── DeleteTask.vue
│   ├── EditTask.vue
│   ├── InicialScreen.vue
│   ├── ListTask.vue
│   └── TaskMenu.vue
├── pages/
│   ├── index.vue
│   ├── home.vue
│   └── about.vue
├── plugins/
├── router/
├── stores/
├── styles/
├── App.vue
└── main.ts
```

---

**Projeto desenvolvido para fins de estudo e prática com Vue 3 e Vuetify.**
