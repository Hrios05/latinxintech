# LatinxInTech

React + Vite + Tailwind CSS + Docker starter.

## Quick start

1. Install dependencies:
   - `npm install`
2. Start local dev server:
   - `npm run dev`
3. Open:
   - http://localhost:5173

## Tailwind CSS

Tailwind is configured and ready.

- Main styles: `src/index.css`
- Content scan config: `tailwind.config.js`

## Docker

### Development (hot reload)

```bash
docker compose up --build
```

Open: http://localhost:5173

### Production image

```bash
docker build -t latinxintech:prod .
docker run --rm -p 8080:80 latinxintech:prod
```

Open: http://localhost:8080
