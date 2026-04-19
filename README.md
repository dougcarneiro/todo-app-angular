# Todo App

Gerenciador de tarefas com autenticação Firebase e backend REST. Permite criar, editar, priorizar e acompanhar tarefas com proteção de rotas por autenticação.

## Stack

- **Angular 19** (NgModule-based)
- **Angular Material** — componentes de UI (tema azure-blue)
- **Tailwind CSS v3** — utilitários de estilo
- **Firebase Auth** (`@angular/fire`) — autenticação de usuários
- **REST API** — backend externo em `http://localhost:8080` (Spring Boot)

## Funcionalidades

- Cadastro e login via Firebase Auth
- CRUD completo de tarefas
- Prioridade por tarefa: `baixa`, `normal`, `media`, `alta`
- Status por tarefa: `pendente`, `feito`
- Exclusão lógica (soft delete com `removido: true`)
- Busca de tarefas
- Sidebar de perfil com contadores de tarefas
- Proteção de rotas com `AuthGuard` / `NoAuthGuard`

## Arquitetura

```text
src/app/
├── auth/          # Login e cadastro
├── tasks/         # Listagem, card, formulário, busca, sidebar de perfil
├── shared/        # Serviços, guards, models, Material module
│   ├── services/
│   │   ├── auth-firebase/   # Implementação Firebase de IAuthService
│   │   └── task/            # HTTP calls para o backend REST
│   └── modules/
│       └── material.module.ts  # Centraliza imports do Angular Material
├── interfaces/    # IAuthService (abstract class para troca de backend)
└── utils/         # Helpers de localStorage
```

**Fluxo de dados:**

1. Firebase Auth autentica o usuário e salva `accessToken` + `userId` no localStorage
2. Guards leem o localStorage para liberar ou bloquear rotas
3. `TaskService` faz chamadas HTTP ao backend REST usando o token

## Pré-requisitos

- Node.js 18+
- Angular CLI 19: `npm install -g @angular/cli`
- Backend REST rodando em `http://localhost:8080`
- Projeto Firebase configurado (ver seção abaixo)

## Configuração do ambiente

Edite `src/environments/environment.development.ts` com as credenciais do seu projeto Firebase e a URL do backend:

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080',
  firebaseConfig: {
    apiKey: '...',
    authDomain: '...',
    storageBucket: '...',
    messagingSenderId: '...',
    appId: '...',
  }
};
```

## Instalação

```bash
npm install
```

## Comandos

```bash
npm start          # Dev server em http://localhost:4200
npm run build      # Build de produção em dist/todo-app/
npm test           # Testes unitários (Karma/Jasmine)
npm run watch      # Build em modo watch
```

Para rodar um único arquivo de teste:

```bash
npx ng test --include='**/task.service.spec.ts'
```
