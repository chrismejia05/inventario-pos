# Sistema de Inventario y Punto de Venta (POS) — API REST

API RESTful desarrollada con **Node.js**, **Express**, **Prisma ORM** y **Microsoft SQL Server** para la gestión de usuarios, control de acceso por roles, administración de categorías, catálogo de productos con código de barras y operaciones de punto de venta.

El proyecto sigue una **arquitectura en capas** (*Rutas → Middlewares → Controladores → Servicios → Base de Datos*), priorizando integridad financiera en base de datos, validación estricta de contratos de entrada y manejo centralizado de errores.

---

## Características Técnicas Destacadas

* **Autenticación JWT con Revocación en Servidor:** Tokens firmados con `HS256` y expiración de 8 horas, respaldados por una lista negra en SQL Server (`TokenRevocado`) que invalida sesiones activas al hacer logout y purga automáticamente tokens expirados.
* **Control de Acceso Basado en Roles (RBAC):** Middlewares reutilizables (`verificarToken` y `verificarRol`) que separan operaciones administrativas (`ADMIN`) de consultas operativas (`CAJERO`).
* **Validación de Contratos con Zod:** Esquemas declarativos por entidad (`usuarios`, `categorias`, `productos`) aplicados mediante el middleware genérico `validateSchema` antes de alcanzar los controladores.
* **Modelado Financiero y Relacional en SQL Server:** Uso de tipos `DECIMAL(10,2)` para precios de compra, precios de venta y subtotales; índices únicos en `email` y `codigoBarras`; y modelo relacional preparado para facturación (`Venta` y `DetalleVenta`).
* **Seguridad de Credenciales y Errores Estandarizados:** Encriptación con **bcrypt** (12 rondas de salt), proyección explícita de campos públicos (`select`) y clase `AppError` conectada a un manejador global de errores.

---

## Stack Tecnológico

| Categoría | Tecnología |
| :--- | :--- |
| **Runtime y Framework** | Node.js (ES Modules), Express.js |
| **Base de Datos y ORM** | Microsoft SQL Server, Prisma ORM |
| **Autenticación y Seguridad** | JSON Web Tokens (`jsonwebtoken`), `bcrypt` |
| **Validación de Esquemas** | Zod |
| **Pruebas de API** | Thunder Client |
| **Control de Versiones** | Git & GitHub (flujo por ramas `feat/*`) |

---

## Arquitectura del Proyecto

```text
inventario-pos/
├── prisma/
│   ├── migrations/                  # Historial de migraciones en SQL Server
│   └── schema.prisma                # Modelos: Usuario, TokenRevocado, Categoria, Producto, Venta, DetalleVenta
├── src/
│   ├── config/
│   │   └── db.js                    # Instancia de Prisma Client
│   ├── controllers/
│   │   ├── categoria.controller.js  # Controladores HTTP de categorías
│   │   ├── producto.controller.js   # Controladores HTTP de productos
│   │   └── usuario.controller.js    # Controladores HTTP de usuarios, login y logout
│   ├── middlewares/
│   │   ├── auth.js                  # Verificación de JWT, blacklist y roles (RBAC)
│   │   ├── errorHandler.js          # Manejador global de errores y rutas 404
│   │   └── validateSchema.js        # Middleware genérico de validación con Zod
│   ├── routes/
│   │   ├── categoria.route.js       # Endpoints de /api/categorias
│   │   ├── producto.route.js        # Endpoints de /api/productos
│   │   └── usuario.route.js         # Endpoints de /api/usuarios
│   ├── services/
│   │   ├── categoria.service.js     # Lógica de negocio de categorías
│   │   ├── producto.service.js      # Validación de categoría, SKU único y CRUD de productos
│   │   └── usuario.service.js       # Lógica de negocio, hashing y revocación de tokens
│   ├── utils/
│   │   └── appError.js              # Clase personalizada para errores operacionales HTTP
│   ├── validators/
│   │   ├── categoria.validator.js   # Esquemas Zod para categorías
│   │   ├── producto.validator.js    # Esquemas Zod para productos
│   │   └── usuario.validator.js     # Esquemas Zod para usuarios
│   └── index.js                     # Configuración principal de Express
├── .env.example                     # Plantilla de variables de entorno
├── .gitignore
└── package.json
```

---

## Instalación y Ejecución Local

### 1. Prerrequisitos
* **Node.js** v18 o superior
* **Microsoft SQL Server** en ejecución (local o remoto)

### 2. Clonar repositorio e instalar dependencias
```bash
git clone [https://github.com/chrismejia05/inventario-pos.git](https://github.com/chrismejia05/inventario-pos.git)
cd inventario-pos
npm install
```

### 3. Configurar variables de entorno
Crea un archivo `.env` en la raíz del proyecto basado en `.env.example`:

```env
PORT=3000
NODE_ENV=development

DB_HOST=localhost
DB_PORT=1433
DB_NAME=InventarioPOS
DB_USER=sa
DB_PASSWORD=tucontraseña

DATABASE_URL="sqlserver://localhost:1433;database=InventarioPOS;user=sa;password={tucontraseña};encrypt=true;trustServerCertificate=true"

JWT_SECRET="cambia_esta_clave_secreta"
```

### 4. Ejecutar migraciones y levantar el servidor
```bash
# Aplicar migraciones en SQL Server y generar Prisma Client
npx prisma migrate dev

# Iniciar servidor en modo desarrollo
npm run dev
```

Servidor disponible en `http://localhost:3000`. Estado verificable en `GET http://localhost:3000/api/health`.

---

## Documentación de Endpoints

### Salud del Sistema
| Método | Ruta | Acceso | Descripción |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Público | Verifica disponibilidad del servidor. |

### Autenticación y Usuarios (`/api/usuarios`)
| Método | Ruta | Acceso | Descripción |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/usuarios/login` | Público | Autentica credenciales y retorna el usuario junto con su JWT (`8h`). |
| `POST` | `/api/usuarios/logout` | Autenticado | Revoca el token activo en SQL Server y limpia tokens vencidos. |
| `POST` | `/api/usuarios/registro` | `ADMIN` | Registra un usuario (`ADMIN` o `CAJERO`) con contraseña encriptada. |
| `GET` | `/api/usuarios` | `ADMIN` | Lista todos los usuarios registrados. |
| `GET` | `/api/usuarios/:id` | `ADMIN` | Obtiene el perfil de un usuario por ID. |
| `PUT` | `/api/usuarios/:id` | `ADMIN` | Actualiza datos de usuario (re-encripta contraseña solo si se envía). |
| `DELETE` | `/api/usuarios/:id` | `ADMIN` | Elimina un usuario del sistema. |

### Categorías (`/api/categorias`)
| Método | Ruta | Acceso | Descripción |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/categorias` | Autenticado | Lista las categorías disponibles. |
| `POST` | `/api/categorias` | `ADMIN` | Crea una nueva categoría con nombre único. |
| `PUT` | `/api/categorias/:id` | `ADMIN` | Actualiza una categoría existente. |
| `DELETE` | `/api/categorias/:id` | `ADMIN` | Elimina una categoría por ID. |

### Productos (`/api/productos`)
| Método | Ruta | Acceso | Descripción |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/productos` | Autenticado | Lista productos ordenados por ID incluyendo su categoría asociada. |
| `GET` | `/api/productos/:id` | Autenticado | Obtiene un producto específico con los datos de su categoría. |
| `POST` | `/api/productos` | `ADMIN` | Crea un producto validando `codigoBarras` único, precios positivos y `categoriaId`. |
| `PUT` | `/api/productos/:id` | `ADMIN` | Actualiza datos, precios, stock o categoría de un producto. |
| `DELETE` | `/api/productos/:id` | `ADMIN` | Elimina un producto del catálogo. |

### Ejemplos de Petición y Respuesta

**Autenticación en rutas protegidas:**
```http
Authorization: Bearer <token_jwt>
```

**`POST /api/productos` — Body de ejemplo:**
```json
{
  "codigoBarras": "7411000123456",
  "nombre": "Teclado Mecánico RGB",
  "precioCompra": 32.50,
  "precioVenta": 49.99,
  "stock": 15,
  "activo": true,
  "categoriaId": 1
}
```

**Respuesta exitosa (`201 Created`):**
```json
{
  "ok": true,
  "data": {
    "id": 1,
    "codigoBarras": "7411000123456",
    "nombre": "Teclado Mecánico RGB",
    "precioCompra": "32.5",
    "precioVenta": "49.99",
    "stock": 15,
    "activo": true,
    "categoriaId": 1
  }
}
```

**Respuesta de error controlada (`409 Conflict` / `400 Bad Request`):**
```json
{
  "ok": false,
  "mensaje": "Ya existe un Producto con ese código de barras"
}
```

---

## Roadmap de Desarrollo

* **Módulo de Ventas (POS) con Transacciones Atómicas:** Implementación de `POST /api/ventas` utilizando `prisma.$transaction` para registrar ventas, generar líneas en `DetalleVenta`, calcular totales desde precios en servidor y descontar existencias en `Producto` de forma atómica.
* **Kardex / Movimientos de Inventario:** Bitácora de entradas, salidas y ajustes manuales vinculada al usuario responsable.
* **Búsqueda por Código de Barras y Filtros:** Endpoint dedicado (`GET /api/productos/barcode/:codigo`) para lectura rápida con escáner en caja, además de paginación y filtrado por categoría.
* **Documentación OpenAPI / Swagger:** Interfaz interactiva en `/api/docs`.
* **Pruebas Automatizadas:** Tests de integración para flujos críticos de autenticación, permisos y transacciones de venta.

---

## Autor

**Chris Mejía** — [GitHub @chrismejia05](https://github.com/chrismejia05)