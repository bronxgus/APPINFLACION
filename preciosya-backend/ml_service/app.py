from fastapi import FastAPI
from pydantic import BaseModel
from datetime import datetime, timedelta
from typing import List, Dict, Any

app = FastAPI(title='ML Service - PreciosYA')


class Prediction(BaseModel):
    fecha: datetime
    precio_predicho: float
    rango_min: float
    rango_max: float


@app.get('/health')
async def health():
    return {'status': 'ok'}


@app.get('/predict/{product_id}')
async def predict(product_id: str):
    """
    Endpoint stub que retorna predicciones de ejemplo para el producto.
    Intenta usar Prophet si está instalado en el entorno; si no, devuelve una serie simulada.

    Nota: instalar `prophet` en Windows puede ser complicado por dependencias C++.
    Recomiendo usar el Dockerfile provisto para ejecutar el servicio.
    """
    # Intentar importar Prophet (opcional)
    use_prophet = False
    try:
        from prophet import Prophet  # type: ignore
        use_prophet = True
    except Exception:
        use_prophet = False

    start = datetime.utcnow()
    predicciones: List[Dict[str, Any]] = []

    if use_prophet:
        # Implementación mínima con Prophet - placeholder (sin datos reales)
        # Aquí normalmente cargarías series desde MongoDB, prepararías df y entrenarías.
        for i in range(7):
            fecha = start + timedelta(days=i+1)
            precio = 9.5 + i * 0.15
            predicciones.append({
                'fecha': fecha.isoformat(),
                'precio_predicho': round(precio, 2),
                'rango_min': round(precio - 0.4, 2),
                'rango_max': round(precio + 0.4, 2)
            })
    else:
        # Serie simulada
        for i in range(7):
            fecha = start + timedelta(days=i+1)
            precio = 10.0 + i * 0.2
            predicciones.append({
                'fecha': fecha.isoformat(),
                'precio_predicho': round(precio, 2),
                'rango_min': round(precio - 0.5, 2),
                'rango_max': round(precio + 0.5, 2)
            })

    return {'product_id': product_id, 'prophet_available': use_prophet, 'predicciones': predicciones}
