from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from database import Base, engine, get_db
from sqlalchemy.orm import Session
from pydantic import BaseModel
from hashlib import sha256
from tables import Customer
from router.products import router as products_router
from router.profile import router as profile_router
from router.cart import router as cart_router
from router.auth import router as auth_router
from database_generator import init_db
from fastapi.staticfiles import StaticFiles


# FastAPI app initialisatie
app = FastAPI()

app.mount("/static", StaticFiles(directory="static"), name="static")

# CORS instellingen
origins = [
    "http://localhost:8081",  # React Native Web / Expo
    "http://127.0.0.1:8081",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,  # lijst van toegestane origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def hash_password(password: str):
    return sha256(password.encode("utf-8")).hexdigest()

# Maak alle tabellen aan in de database als ze nog niet bestaan
init_db()

app.include_router(auth_router)
app.include_router(products_router)
app.include_router(profile_router)
app.include_router(cart_router)

if __name__ == "__main__":
    import uvicorn
    # Gebruik de FastAPI applicati (http) met Uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)