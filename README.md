# ShopLocal Backend

Backend Node.js + Express + MySQL para ShopLocal.

## Desarrollo local

```bash
npm install
npm start
```

Servidor local:

```text
http://localhost:3000/api/health
```

## Variables de entorno

Crea un archivo `.env` en local o variables en Railway:

```env
PORT=3000
DB_HOST=127.0.0.1
DB_USER=root
DB_PASSWORD=root
DB_NAME=shoplocal
DB_PORT=3306
JWT_SECRET=shoplocal_super_secret_key_2026
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:4200,http://localhost:8100
```

## Base de datos

Ejecuta `init-db.sql` en MySQL. El script crea tablas, categorias, productos de ejemplo y usuarios base.

```bash
mysql -u root -p < init-db.sql
```

## Endpoints principales

- `GET /api/health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/products`
- `GET /api/products/featured`
- `GET /api/products/:id`
- `GET /api/orders`
- `POST /api/orders`
- `GET /api/admin/products`
- `POST /api/admin/products`
- `PATCH /api/admin/products/:id`
- `GET /api/admin/orders`
- `GET /api/admin/dashboard`

## Deploy en Railway

1. Sube este backend a un repositorio publico de GitHub.
2. En Railway crea un proyecto con `Deploy from GitHub repo`.
3. Selecciona el repositorio del backend.
4. En el mismo proyecto, crea una base de datos MySQL.
5. Copia las credenciales de MySQL de Railway y configura:

```env
PORT=3000
DB_HOST=...
DB_USER=...
DB_PASSWORD=...
DB_NAME=...
DB_PORT=3306
JWT_SECRET=shoplocal_super_secret_key_2026
JWT_EXPIRE=7d
CORS_ORIGIN=https://shoplocal.netlify.app,http://localhost:4200
```

6. Ejecuta `init-db.sql` en la base de datos de Railway.
7. Comprueba:

```text
https://TU-BACKEND-RAILWAY.up.railway.app/api/health
```

## Usuario demo

Para la presentacion crea:

```text
demo@shoplocal.com / Demo123!
```

Haz al menos 2 pedidos con ese usuario para que el historial tenga datos.
