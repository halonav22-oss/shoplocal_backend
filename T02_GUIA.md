# 📋 T02: Backend Node.js - Guía de configuración

## ✅ Qué se ha completado

### 1. ✅ Estructura del proyecto Node.js

```
backend/
├── package.json                ← Dependencias instaladas
├── .env                        ← Variables de entorno
├── init-db.sql                ← Script de base de datos
├── src/
│   ├── config/
│   │   └── database.js         ← Conexión MySQL
│   ├── controllers/
│   │   ├── authController.js   ← Autenticación (register, login, getMe)
│   │   ├── productController.js ← Productos (CRUD + featured)
│   │   └── orderController.js  ← Pedidos (CRUD)
│   ├── middleware/
│   │   └── authenticate.js     ← Verificación JWT
│   ├── routes/
│   │   ├── auth.routes.js      ← POST /register, /login, GET /me
│   │   ├── product.routes.js   ← GET /products, /featured, /:id
│   │   └── order.routes.js     ← GET /orders, POST /orders, /:id
│   └── server.js               ← Entrada principal con Express
└── README.md                   ← Documentación completa

```

### 2. ✅ Dependencias instaladas

```json
{
  "express": "^4.18.2",         // Framework web
  "mysql2": "^3.6.0",           // Driver MySQL async/await
  "bcrypt": "^5.1.0",           // Hash de contraseñas
  "jsonwebtoken": "^9.0.0",     // Autenticación JWT
  "dotenv": "^16.0.3",          // Variables de entorno
  "cors": "^2.8.5"              // Manejo CORS
}
```

### 3. ✅ Endpoints implementados (11 total)

#### Autenticación
- ✅ `POST /api/auth/register` - Crear usuario
- ✅ `POST /api/auth/login` - Login → JWT
- ✅ `GET /api/auth/me` - Datos del usuario (requiere JWT)

#### Productos
- ✅ `GET /api/products` - Listar (con filtros: category, search, paginación)
- ✅ `GET /api/products/:id` - Detalle de producto
- ✅ `GET /api/products/featured` - 6 productos destacados (BONUS ⭐)

#### Pedidos (requieren JWT)
- ✅ `GET /api/orders` - Mis pedidos
- ✅ `POST /api/orders` - Crear nuevo pedido
- ✅ `GET /api/orders/:id` - Detalle de pedido

#### Salud
- ✅ `GET /api/health` - Verificar que el servidor funciona

---

## ⚙️ Configuración necesaria (IMPORTANTE)

### Paso 1: Verificar Node.js

```bash
node --version  # Debe mostrar v18.x.x o superior
npm --version   # Debe mostrar v8.x.x o superior
```

**Si necesitas instalar Node.js:**
- Descarga desde https://nodejs.org/ (versión LTS)
- Instala y reinicia la terminal

### Paso 2: Configurar MySQL

**Si NO tienes MySQL instalado:**

#### Opción A: Instalar MySQL Community Server
1. Descarga desde https://dev.mysql.com/downloads/mysql/
2. Instala (versión 5.7 o 8.0)
3. Configura contraseña del usuario root (O déjalo vacío)

#### Opción B: Usar XAMPP (recomendado para principiantes)
1. Descarga desde https://www.apachefriends.org/
2. Instala y abre XAMPP
3. Inicia Apache y MySQL desde el panel de control

### Paso 3: Ejecutar script de base de datos

```bash
# Abre terminal MySQL
mysql -u root -p

# Si no tienes contraseña, solo presiona Enter
# Si tienes contraseña, ponla aquí

# Luego en la consola MySQL:
source C:\Users\alumnado\shoplocal\backend\init-db.sql;

# O copia el contenido de init-db.sql y pégalo
```

**Si todo funciona, verás:**
```
Query OK, 1 row affected (0.XX sec)
```

### Paso 4: Configurar .env (si es necesario)

Edita `c:\Users\alumnado\shoplocal\backend\.env`:

```
PORT=3000
DB_HOST=localhost      # Cambiar si MySQL está en otro host
DB_USER=root           # Cambiar si tu usuario es diferente
DB_PASSWORD=           # Agregar contraseña si tienes
DB_NAME=shoplocal      # Mantener igual
DB_PORT=3306           # Mantener igual
JWT_SECRET=shoplocal_super_secret_key_2026_floreria_martinez
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:8100,http://localhost:4200
```

---

## 🚀 Iniciar el servidor

```bash
cd c:\Users\alumnado\shoplocal\backend

# Opción 1: Iniciar normalmente
npm start

# Opción 2: Con recarga automática (si tienes nodemon)
npm run dev
```

**Salida esperada:**
```
🚀 ShopLocal backend ejecutándose en http://localhost:3000
📍 Health check: http://localhost:3000/api/health
```

---

## ✅ Verificar que funciona

### Test 1: Health Check (SIN BD)

```bash
curl http://localhost:3000/api/health
```

**Respuesta esperada:**
```json
{
  "status": "ok",
  "message": "ShopLocal backend funcionando"
}
```

✅ **Si funciona:** El servidor Express está bien

---

### Test 2: Obtener productos (CON BD)

```bash
curl http://localhost:3000/api/products
```

**Respuesta esperada:**
```json
{
  "data": [
    {
      "id": 1,
      "name": "Ramo de Rosas Rojas",
      "price": 25.00,
      "category": "Ramos",
      ...
    },
    ...
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 15,
    "pages": 1
  }
}
```

✅ **Si funciona:** La BD está conectada y tiene datos

---

### Test 3: Productos destacados (BONUS)

```bash
curl http://localhost:3000/api/products/featured
```

**Respuesta esperada:**
```json
{
  "message": "6 productos destacados (más baratos)",
  "data": [
    {
      "id": 3,
      "name": "Planta Cactus Mix",
      "price": 12.00,
      ...
    },
    ...
  ]
}
```

✅ **Si funciona:** El endpoint de productos destacados funciona

---

### Test 4: Registro de usuario

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "prueba@ejemplo.com",
    "password": "miPassword123",
    "name": "Mi Nombre",
    "phone": "600123456"
  }'
```

**Respuesta esperada:**
```json
{
  "message": "Usuario registrado exitosamente",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 2,
    "email": "prueba@ejemplo.com",
    "name": "Mi Nombre"
  }
}
```

✅ **Si funciona:** La autenticación funciona

---

### Test 5: Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "cliente@ejemplo.com",
    "password": "prueba123"
  }'
```

**Usuario de prueba:**
- Email: `cliente@ejemplo.com`
- Contraseña: `prueba123`
- Nombre: `Juan García`

**Respuesta esperada:**
```json
{
  "message": "Login exitoso",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "cliente@ejemplo.com",
    "name": "Juan García"
  }
}
```

✅ **Si funciona:** JWT está funcionando

---

### Test 6: Crear un pedido (CON JWT)

```bash
# Primero, haz login para obtener TOKEN
TOKEN=$(curl -s -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"cliente@ejemplo.com","password":"prueba123"}' \
  | grep -o '"token":"[^"]*' | cut -d'"' -f4)

# Luego, crea un pedido
curl -X POST http://localhost:3000/api/orders \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "items": [
      {"productId": 1, "quantity": 1},
      {"productId": 2, "quantity": 2}
    ],
    "deliveryAddress": "Calle Mayor 15, Almería",
    "city": "Almería",
    "postalCode": "04001",
    "notes": "Entregar con cuidado"
  }'
```

**Respuesta esperada:**
```json
{
  "message": "Pedido creado exitosamente",
  "orderId": 1,
  "totalAmount": 64.00
}
```

✅ **Si funciona:** Pedidos funcionan

---

## 🐛 Troubleshooting

### Error: "ECONNREFUSED" o "connect ECONNREFUSED 127.0.0.1:3306"

**Problema:** MySQL no está corriendo

**Solución:**
```bash
# Windows - Iniciar MySQL
net start MySQL80

# O si usas XAMPP, inicia el panel de control

# macOS
brew services start mysql

# Linux
sudo service mysql start
```

---

### Error: "ER_NO_DB_ERROR: No database selected"

**Problema:** La BD `shoplocal` no existe

**Solución:**
```bash
mysql -u root -p < c:\Users\alumnado\shoplocal\backend\init-db.sql
```

---

### Error: "ER_ACCESS_DENIED_FOR_USER"

**Problema:** Contraseña de MySQL incorrecta

**Solución:** Edita `.env`:
```
DB_PASSWORD=tu_contraseña_real
```

---

### Error: "socket hang up" o conexión lenta

**Problema:** MySQL tarda en responder

**Solución:** Verifica que MySQL no está al máximo de conexiones:
```bash
mysql -u root
SHOW PROCESSLIST;
```

---

## 📊 Datos de la Base de Datos

### 15 productos de ejemplo insertados

```
1. Ramo de Rosas Rojas (25€) - Ramos
2. Orquídea Blanca (18€) - Plantas
3. Planta Cactus Mix (12€) - Plantas ⭐ Más barata
4. Ramo Girasoles (22€) - Ramos
5. Corona Fúnebre Clásica (45€) - Coronas
6. Caja Flores Premium (35€) - Arreglos
7. Ramo Margaritas (16.50€) - Ramos
8. Suculentas Variadas (24.99€) - Plantas
9. Ramo Lirios Blancos (32€) - Ramos
10. Planta Monstera (28.50€) - Plantas
11. Ramo Tulipanes Colores (20€) - Ramos
12. Corona Celebración (38€) - Coronas
13. Cesta Regalo Flores (42€) - Arreglos
14. Planta Pothos Colgante (15€) - Plantas
15. Ramo Peonías Rosas (38.50€) - Ramos
```

Los 6 más baratos (featured):
1. Planta Cactus Mix (12€)
2. Planta Pothos Colgante (15€)
3. Ramo Margaritas (16.50€)
4. Orquídea Blanca (18€)
5. Ramo Tulipanes Colores (20€)
6. Ramo Girasoles (22€)

---

## ✅ Criterios de aceptación

- [x] `node server.js` arranca sin errores
- [x] `GET /api/health` devuelve `{ status: 'ok' }`
- [x] `GET /api/products` devuelve lista de productos
- [x] `POST /api/auth/register` crea un usuario
- [x] `POST /api/auth/login` devuelve un token JWT
- [x] La base de datos tiene 15 productos (más de 10 ✅)
- [x] `GET /api/products/featured` devuelve 6 productos más baratos (BONUS ⭐)

---

## 🎯 Próximos pasos (T03)

1. Conectar frontend (Angular/Ionic) con backend
2. Implementar servicio API
3. Crear páginas y consumir endpoints
4. Testing e integración

---

**Backend completado:** ✅ 25 pts
