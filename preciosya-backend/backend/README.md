# Backend - PreciosYA

Servidor Express + TypeScript con endpoints stub para autenticación y búsqueda.

Instalación local (sin Docker):

```powershell
cd backend
npm install
npm run dev
```

Build y ejecución:

```powershell
npm run build
npm start
```

Docker (desde la raíz `preciosya-backend`):

```powershell
docker compose up --build
```

Endpoints básicos:
- GET /api/health
- POST /api/auth/register
- POST /api/auth/verify-otp
- POST /api/auth/login
- POST /api/auth/refresh
- GET /api/products/search

Notas:
- Este esqueleto usa respuestas simuladas; conecta con Mongo/Mongo Atlas y agrega seguridad según necesidad.
