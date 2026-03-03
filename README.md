# CRUD Clientes

Aplicación full-stack: backend Node/Express + PostgreSQL y frontend React (Vite).

## Requisitos

- **Docker** y **Docker Compose** (Recomendado para levantar todo el entorno)
- **Node.js 18+** (Solo si deseas ejecutar en formato de desarrollo local)

## Cómo ejecutar

Existen dos formas de ejecutar la aplicación: levantando todo el stack con Docker o levantando los servicios directamente desde tu máquina local.

### Opción A: Levantar todo con Docker (Recomendado)

Desde la raíz del proyecto (donde está el archivo `docker-compose.yml`):

```bash
docker-compose up -d
```
*(Nota: también puedes usar `docker compose up -d` dependiendo de tu versión de Docker).*

Una vez que termine de construir la imagen `app` y de levantar PostgreSQL, abre en tu navegador: **http://localhost:3001**
El contenedor `app` servirá tanto el API del backend como los archivos estáticos del frontend.

**Nota para BD:** La primera vez se crea la base `clientes` y la tabla `clientes` automáticamente usando el script de `init-db/`. Si ya tenías un volumen `postgres_data` anterior sin la tabla, créala manualmente:

```bash
docker exec -i postgres_db psql -U user -d clientes < init-db/01-init-clientes.sql
```

### Opción B: Desarrollo Local (Ejecución Separada)

Ideal si quieres hacer modificaciones al código y probarlas instantáneamente.

#### 1. Levantar sólo PostgreSQL con Docker

```bash
docker-compose up -d postgres_db
```

#### 2. Backend (API en puerto 3001)

```bash
cd backend
npm install
npm start
```

Deberías ver en la terminal: `Server CRUD en puerto 3001`.

#### 3. Frontend (interfaz en puerto 5173)

En otra terminal:

```bash
cd frontend
npm install
npm run dev
```

Abre en el navegador: **http://localhost:5173**

## Resumen de puertos

| Servicio         | Puerto |
|------------------|--------|
| PostgreSQL       | 5432   |
| App Dockerizada  | 3001   |
| Backend Local    | 3001   |
| Frontend Local   | 5173   |

## Credenciales PostgreSQL (Docker)

- Usuario: `user`
- Contraseña: `12345678`
- Base de datos: `clientes`
