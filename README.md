# URL Shortener (luxcas213)

Un acortador de URLs moderno y eficiente, construido con una arquitectura de monorepo utilizando Turborepo. Este proyecto fullstack cuenta con un backend robusto en Node.js y un frontend rápido en Next.js.

## 🚀 Tecnologías

### Core
*   **Monorepo:** [Turborepo](https://turbo.build/)
*   **Package Manager:** [pnpm](https://pnpm.io/)

### Apps
*   **Backend:**
    *   [Express.js](https://expressjs.com/) - Servidor web
    *   [Prisma](https://www.prisma.io/) - ORM
    *   [PostgreSQL](https://www.postgresql.org/) - Base de datos
*   **Frontend:**
    *   [Next.js](https://nextjs.org/) - Framework de React (App Router)
    *   [React](https://react.dev/) - Biblioteca de UI
    *   [Tailwind CSS](https://tailwindcss.com/) - Estilos (Previsto)

## 📂 Estructura del Proyecto

```text
.
├── apps/
│   ├── backend/    # Servidor Express API + Prisma
│   └── frontend/   # Aplicación Next.js
├── packages/
│   └── ...         # Paquetes compartidos (configuraciones, UI kit, etc.)
└── ...
```

## 🛠️ Instalación y Ejecución

### Requisitos Previos
*   Node.js (LTS recomendado)
*   pnpm (`npm install -g pnpm`)
*   PostgreSQL (instancia local o remota)

### Pasos

1.  **Instalar dependencias:**
    Desde la raíz del proyecto:
    ```bash
    pnpm install
    ```

2.  **Configurar Variables de Entorno:**
    *   Crea un archivo `.env` en `apps/backend/`.
    *   Define la variable `DATABASE_URL` con tu cadena de conexión a PostgreSQL.
    ```env
    DATABASE_URL="postgresql://usuario:password@localhost:5432/nombre_db?schema=public"
    ```

3.  **Inicializar Base de Datos:**
    ```bash
    # Ejecuta las migraciones de Prisma desde la carpeta apps/backend o utilizando el script del root si existe
    cd apps/backend
    npx prisma migrate dev --name init
    ```

4.  **Correr en Desarrollo:**
    Para iniciar tanto el backend como el frontend en paralelo:
    ```bash
    pnpm dev
    ```
    *   Backend: [http://localhost:3000](http://localhost:3000) (o el puerto configurado)
    *   Frontend: [http://localhost:3001](http://localhost:3001) (típicamente)

## 📖 Documentación de la API

El backend cuenta con endpoints para crear, listar, actualizar y eliminar URLs, así como la funcionalidad principal de redirección.
Para ver la documentación detallada de las rutas, consulta el [README del Backend](./apps/backend/README.md).

## 📄 Licencia

Este proyecto es propiedad de Lucas (luxcas213).
