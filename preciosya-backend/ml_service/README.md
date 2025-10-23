ML microservice básico con FastAPI que devuelve predicciones de ejemplo.

Para ejecutar local sin Docker:

```powershell
python -m venv .venv; .\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app:app --reload --port 8000
```

Nota: `prophet` puede requerir dependencias del sistema; usar Docker es recomendado.
