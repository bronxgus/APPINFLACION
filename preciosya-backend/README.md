# PreciosYA Bolivia - Monorepo inicial

Este repositorio contiene esqueleto para:
- Backend: Node.js + Express + TypeScript
- ML service: Python + FastAPI
- Android: carpeta con README y snippets

Carpetas:
- backend/
- ml_service/
- android_skeleton/

Instrucciones rápidas (con Docker):

1. Instalar Docker y Docker Compose.
2. Desde la raíz `preciosya-backend` ejecutar:

```powershell
docker compose up --build
```

Servicios por defecto:
- backend: http://localhost:3000
- ml_service: http://localhost:8000

Manual (sin Docker): ver carpetas `backend/` y `ml_service/`.
