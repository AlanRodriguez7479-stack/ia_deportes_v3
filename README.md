# Proyecto de Clasificación de Deportes 

Este es un proyecto web full-stack que permite a los usuarios iniciar sesión y usar un clasificador de IA para identificar el contenido de imágenes.

**La aplicación está desplegada y puedes verla en vivo aquí:**

➡️ **Enlace en vivo** 'https://proyecto-ia-deportes-frontend.onrender.com' Y 'https://ia-deportes-v3.onrender.com'

**Importante ‼‼‼:**

1.- Ambas deben iniciarse al mismo tiempo. 

2.- El usuario y la contraseña son:
-Usuario: user
-Contraseña: 123

---

## Stack Tecnológico

* **Frontend:** React.js
* **Backend:** FastAPI (Python)
* **IA:** API de Clarifai ('general-image-recognition')
* **Despliegue:** Render 
---

### Introducción y Objetivos

El objetivo de este proyecto es construir y desplegar una aplicación web completa que cumpla con los requisitos de un stack moderno, incluyendo un frontend, un backend y la integración de un servicio de inteligencia artificial.

El sistema debe ser capaz de:
* Autenticar usuarios de forma segura.
* Proteger rutas para que solo usuarios logueados puedan acceder.
* Proveer una herramienta de IA (Clasificador de Imágenes) funcional.
* Estar desplegada en la nube y accesible públicamente.

---

### Descripción de Componentes

Este proyecto utiliza un stack desacoplado (monorepo) con la siguiente arquitectura:

**Front-end (React)**
* **Descripción:** Es la interfaz de usuario (UI) construida en **React**. Controla el acceso mediante un sistema de **inicio de sesión** (`/login`) que protege la página principal.
* **Componentes Clave:**
    * **`AuthContext.js`:** Maneja el estado global del login (token) y usa `localStorage` para la persistencia.
    * **`Login.js`:** Envía las credenciales al backend usando `axios`.
    * **`AiClassifier.js`:** (Ruta protegida) Permite al usuario subir una imagen, la envía a nuestro backend (FastAPI) y muestra los resultados.
    * **Estilos:** Se utiliza **Pico.css** para un diseño limpio y moderno sin librerías pesadas.

**Back-end (FastAPI)**
* **Descripción:** Es el servidor construido en **FastAPI (Python)** que actúa como intermediario seguro y maneja la lógica de negocio.
* **Endpoints Clave:**
    * `POST /login`: Valida al usuario contra una base de datos "dummy" y devuelve un token (simulado).
    * `POST /classify`: Recibe la imagen (en base64) desde React, **oculta la API Key de Clarifai**, llama a la IA de forma segura (servidor a servidor, evitando CORS) y reenvía los resultados al frontend.
* **Seguridad:** Utiliza **CORS** para aceptar peticiones *solo* desde el dominio del frontend desplegado.

**Inteligencia Artificial (Clarifai)**
* **Descripción:** Se utiliza el modelo público `general-image-recognition` de **Clarifai**.
* **Integración:** En lugar de llamar a la IA desde el frontend, la llamada se origina de forma segura desde nuestro backend (FastAPI). Esto permite una integración robusta y escalable.

---

### Conclusiones

Se logró desplegar exitosamente una aplicación full-stack funcional. La decisión de mover la lógica de la IA al backend (en lugar del frontend) fue crucial para resolver problemas de seguridad (CORS y exposición de claves API), resultando en una arquitectura más profesional y segura.

---

## Guía de Despliegue en Render

Este proyecto es un *monorepo* (contiene el frontend y el backend en el mismo repositorio). Para desplegarlo, necesitas crear **dos servicios** en Render.

### Prerrequisitos

1.  Una cuenta de [GitHub](https://github.com/) con este repositorio.
2.  Una cuenta de [Render](https://render.com/) conectada a tu GitHub.
3.  Una cuenta de [Clarifai](https://clarifai.com/) (para obtener tu `USER_ID`, `APP_ID`, y `API_KEY`).

### Paso 1: Desplegar el Backend (FastAPI)

1.  En el dashboard de Render, haz clic en **"New +" > "Web Service"**.
2.  Conecta tu repositorio de GitHub.
3.  Usa las siguientes configuraciones:
    * **Name:** `proyecto-backend` (o el nombre que prefieras).
    * **Root Directory:** `backend`
    * **Runtime:** `Python 3`
    * **Build Command:** `pip install -r requirements.txt`
    * **Start Command:** `gunicorn -w 4 -k uvicorn.workers.UvicornWorker main:app`
    * **Plan:** `Free`
4.  Haz clic en **"Create Web Service"**.
5.  Espera a que termine el despliegue. Una vez "Live", **copia la URL** (ej. `https://proyecto-backend.onrender.com`).

### Paso 2: Desplegar el Frontend (React)

1.  Vuelve al dashboard de Render. Haz clic en **"New +" > "Static Site"**.
2.  Conecta el mismo repositorio de GitHub.
3.  Usa las siguientes configuraciones:
    * **Name:** `proyecto-frontend` (o el nombre que prefieras).
    * **Root Directory:** `frontend`
    * **Build Command:** `npm install && npm run build`
    * **Publish Directory:** `build`
    * **Plan:** `Free`
4.  **Antes de crear**, haz clic en **"Advanced"** (Avanzado).
5.  Añade la siguiente Variable de Entorno:
    * **Key:** `REACT_APP_BACKEND_URL`
    * **Value:** `[PEGA LA URL DE TU BACKEND DEL PASO 1 AQUÍ]`
6.  Haz clic en **"Create Static Site"**.
7.  Espera a que termine el despliegue. Una vez "Live", **copia la URL** (ej. `https://proyecto-frontend.onrender.com`).

### Paso 3: Configurar CORS 

1.  Regresa al servicio `proyecto-backend` en Render.
2.  Ve a la pestaña **"Environment"** (Entorno).
3.  Añade la siguiente Variable de Entorno para permitir que tu frontend hable con tu backend:
    * **Key:** `FRONTEND_URL`
    * **Value:** `[PEGA LA URL DE TU FRONTEND DEL PASO 2 AQUÍ]`
4.  Guarda los cambios. El backend se reiniciará automáticamente.

¡Tu aplicación ya está configurada y en línea!

### Capturas de pantalla de la aplicación

<img width="1920" height="902" alt="image" src="https://github.com/user-attachments/assets/e3e7c325-dd70-4fb8-aa08-a1238eeffddb" />

<img width="1920" height="900" alt="image" src="https://github.com/user-attachments/assets/8e00bc1d-9159-4a50-94b1-a022e96894f8" />

<img width="1916" height="892" alt="image" src="https://github.com/user-attachments/assets/870e6b00-e642-48ed-9848-7aa8753a9bf9" />

<img width="1920" height="770" alt="image" src="https://github.com/user-attachments/assets/99b3953e-6b55-4918-a8fe-5f2f7421b054" />

<img width="1918" height="876" alt="image" src="https://github.com/user-attachments/assets/47b2de56-bea6-4751-bbfd-7f70a188b12a" />

<img width="1920" height="905" alt="image" src="https://github.com/user-attachments/assets/c54fc407-db97-45c2-83cd-f521a865bb33" />

<img width="1920" height="822" alt="image" src="https://github.com/user-attachments/assets/9f4529af-4311-40c0-b118-5cdfbd01524e" />


