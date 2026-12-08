# Diario de bugs · plantilla (hasta el apartado 1.6)

1. MongoDB con Docker (solo la primera vez):

       docker run -d --name mongodb -p 127.0.0.1:27017:27017 -v mongo-data:/data/db mongo:8.0

   Después: `docker start mongodb` / `docker stop mongodb`.

2. Crea tu `.env` a partir del ejemplo (no se sube a Git): `cp .env.example .env` (en Windows: `copy .env.example .env`) y cambia `SESSION_SECRET`.
3. `npm install` y `npm run dev`.
4. Comprueba: terminal con «Conectado a MongoDB» y http://localhost:3000 con «¡Bienvenido a tu diario de bugs!».

El resto se construye siguiendo la presentación.
