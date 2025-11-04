import os
from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import httpx 

app = FastAPI()

FRONTEND_URL = os.environ.get("FRONTEND_URL", "http://localhost:3000")

origins = [
    FRONTEND_URL,
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Claves de Clarifai 
YOUR_CLARIFAI_USER_ID = "20y1bvscng1e" 
YOUR_CLARIFAI_APP_ID = "IA_Deportes" 
YOUR_CLARIFAI_API_KEY = "75f75bc894734c11a0809ff73dba8aea"
MODEL_ID = "general-image-recognition"

class UserLogin(BaseModel):
    username: str
    password: str

class ImagePayload(BaseModel):
    image_base64: str

fake_user_db = {
    "user": { "username": "user", "password": "123", "full_name": "Usuario de Prueba"}
}

@app.get("/")
def read_root():
    return {"Hello": "World"}

@app.get("/test")
def test_route():
    return {"message": "¡Conexión exitosa desde el Backend!"}

@app.post("/login")
def login(user_login: UserLogin):
    user_in_db = fake_user_db.get(user_login.username)

    if not user_in_db or user_in_db["password"] != user_login.password:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Usuario o contraseña incorrectos"
        )

    return {
        "message": "Login exitoso!",
        "token": "token_falso_jwt_12345" 
    }

@app.post("/classify")
async def classify_image(payload: ImagePayload):
    fetch_url = f"https://api.clarifai.com/v2/users/clarifai/apps/main/models/{MODEL_ID}/outputs"

    headers = {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Authorization': 'Key ' + YOUR_CLARIFAI_API_KEY
    }

    raw_body = {
        "inputs": [
            { "data": { "image": { "base64": payload.image_base64 } } }
        ]
    }

    try:
        async with httpx.AsyncClient() as client:
            response = await client.post(fetch_url, json=raw_body, headers=headers, timeout=30.0)

            response.raise_for_status() 

            data = response.json()

            if data["status"]["code"] != 10000:
                raise HTTPException(status_code=500, detail=f"Error de la API de Clarifai: {data['status']['description']}")

            return data

    except httpx.HTTPStatusError as e:
        raise HTTPException(status_code=e.response.status_code, detail=f"Error de Clarifai: {e.response.text}")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error interno del servidor: {str(e)}")