# 📘 React + Vite Boilerplate

A modern React + Vite + TypeScript starter focused on **speed**, **stability**, and **scale**.

## ✨ Features

- ⚡ **Vite + React + TS** with strict settings
- 🧹 **ESLint + Prettier** with Husky + lint-staged pre-commit
- 🧪 **Vitest + React Testing Library** (+ MSW)
- 🎭 **Playwright** e2e (CI-ready)
- 🧭 **React Router** + code-splitting
- 🔁 **TanStack Query** for data fetching & caching
- 🧱 **Zustand** for lightweight state (persist + devtools)
- 🎨 **Tailwind** + dark mode support
- 🔧 **Environment** configuration with Zod validation
- 🐳 **GitHub Actions** CI workflow
- 🔒 **Type-safe** throughout with strict TypeScript

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Start development server
npm run dev
```

Visit [http://localhost:5173](http://localhost:5173)

## 📦 Scripts

### Development

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Code Quality

- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run format` - Format code with Prettier
- `npm run typecheck` - Run TypeScript compiler

### Testing

- `npm run test` - Run unit tests with Vitest
- `npm run test:ui` - Run tests with UI
- `npm run test:coverage` - Run tests with coverage
- `npm run e2e` - Run e2e tests with Playwright
- `npm run e2e:ui` - Run e2e tests with UI

## 📁 Project Structure

```
src/
├── app/              # App shell, routing, providers
│   ├── App.tsx
│   ├── providers.tsx
│   ├── router.tsx
│   └── ErrorBoundary.tsx
├── components/       # Shared UI components
├── features/         # Feature-based modules
├── hooks/           # Custom hooks
├── lib/             # Utilities, API, config
│   ├── api/         # API client & queries
│   ├── config.ts    # Environment config
│   └── store/       # Zustand stores
├── pages/           # Route components
├── styles/          # Global styles
└── test/            # Test utilities
```

## 🔧 Configuration

### Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
# API Configuration
VITE_API_BASE_URL=http://localhost:3000/api

# Application
VITE_APP_NAME=React SaaS Boilerplate

# Feature Flags
VITE_FEATURE_TAILWIND=true
VITE_FEATURE_SHADCN=false
VITE_FEATURE_I18N=false
VITE_FEATURE_OPENAPI=false
```

### Path Aliases

Configured aliases for clean imports:

- `@app/*` → `src/app/*`
- `@components/*` → `src/components/*`
- `@features/*` → `src/features/*`
- `@hooks/*` → `src/hooks/*`
- `@lib/*` → `src/lib/*`
- `@pages/*` → `src/pages/*`
- `@styles/*` → `src/styles/*`
- `@test/*` → `src/test/*`

## 🧪 Testing

### Unit Tests (Vitest + RTL)

- Tests run in `jsdom` environment
- React Testing Library utilities configured
- Coverage reports available

### E2E Tests (Playwright)

- Runs against production build
- Multi-browser testing (Chrome, Firefox, Safari)
- CI-optimized configuration

## 🚀 Deployment

### Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

The `dist/` folder contains the production build ready for deployment.

## 🔄 CI/CD

GitHub Actions workflow includes:

- Install & cache dependencies
- Lint & type checking
- Unit & e2e tests
- Production build
- Artifact upload

## 📋 Development Guidelines

### Code Style

- ESLint + Prettier configured
- Pre-commit hooks enforce formatting
- Conventional commits with commitlint

### State Management

- **Zustand** for client state
- **TanStack Query** for server state
- Feature-based store organization

### Components

- Function components with hooks
- TypeScript interfaces for props
- Lazy loading for route components

## 🤔 Why This Stack?

### Over Create React App

- **Faster**: Vite's dev server and HMR
- **Modern**: ESM, latest tooling
- **Flexible**: Not locked into React Scripts

### Over Next.js

- **Simpler**: SPA focus, no SSR complexity
- **Lighter**: Smaller bundle, fewer dependencies
- **Control**: Full configuration access

## 🆘 Troubleshooting

### Node Version

This project requires Node.js 20.19+ or 22.12+. Check with:

```bash
node --version
```

### Port Conflicts

If port 5173 is busy, Vite will use the next available port.

### Build Issues

Clear cache and reinstall:

```bash
rm -rf node_modules package-lock.json
npm install
```

## 📄 License

MIT

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes (with conventional commits)
4. Push to the branch
5. Open a Pull Request

---

Built with ❤️ using Vite + React + TypeScript
