# solid-boilerplate

[![CI](https://github.com/alexferl/solid-boilerplate/actions/workflows/ci.yml/badge.svg)](https://github.com/alexferl/solid-boilerplate/actions/workflows/ci.yml)
[![Coverage Status](https://coveralls.io/repos/github/alexferl/solid-boilerplate/badge.svg?branch=master)](https://coveralls.io/github/alexferl/solid-boilerplate?branch=master)

`solid-boilerplate` is a lightweight and modern starter template designed to help developers quickly build web applications using [Solid](https://solidjs.com/) and [Vite](https://vite.dev/). This boilerplate provides an optimized development environment with fast builds, hot module replacement, and production-ready configurations.

## Features
- Solid 2: A performant and reactive JavaScript library for building user interfaces.
- Solid Router 2: Type-inferred, config-driven routing with typed paths.
- TypeScript: End-to-end type safety with `tsc --noEmit` in the build and CI.
- Vite: A blazing-fast build tool for modern web projects.
- Development Server: Instant feedback with hot module replacement during development.
- Production Build: Optimized builds ready for deployment.
- Linting: Integrated code quality checks using [Biome](https://biomejs.dev/).
- Test coverage uploaded to [Coveralls](https://coveralls.io).

## Requirements
- Node.js 26+
- npm 11+

## Getting Started

### Development
- `npm run dev` - Starts a dev server at http://localhost:5173/
- `npm run build` - Type-checks, then builds for production, emitting to `dist/`. Pre-renders all found routes in app to static HTML
- `npm run typecheck` - Runs `tsc --noEmit` to check types
- `npm run preview` - Starts a server at http://localhost:4173/ to test production build locally

### Testing
- `npm test` - Runs unit tests using Vitest
- `npm run test:ui` - Runs tests with Vitest's interactive UI
- `npm run coverage` - Runs tests and generates a code coverage report
- `npm run coverage:ui` - Runs tests with coverage and opens the HTML report in your browser

### Code Quality
- `npm run lint` - Runs Biome to check code style and lint rules
- `npm run lint:fix` - Runs Biome and applies safe fixes

## Deployment

### Docker

This boilerplate includes a production-ready Docker setup using Caddy as the web server.

**Build the Docker image:**
```bash
docker build -t solid-app .
```

**Run the container:**
```bash
docker run -p 80:80 -p 443:443 solid-app
```

The application will be available at http://localhost

### Caddy Configuration

The included Caddy configuration (`etc/caddy/Caddyfile`) provides:

- **SPA Support**: Automatic routing to `index.html` for client-side routing
- **Security Headers**: Comprehensive security headers including CSP, COOP, COEP, and more
- **Gzip/Zstd Compression**: Efficient content encoding for faster loads
- **Health Check**: `/healthz` endpoint for monitoring
- **Caching**: Immutable asset caching for JavaScript files

### Production Features

- Multi-stage Docker build for optimized image size
- Non-root user for enhanced security
- Static file serving with proper MIME types
- Production-ready security configuration

## License

[MIT](LICENSE)
