# Documentación de la API del Backend

Esta API gestiona las operaciones de acortamiento de URLs.

**Base URL:** `http://localhost:3000` (por defecto)

## Endpoints

### General

| Método | Ruta | Descripción |
| :--- | :--- | :--- |
| `GET` | `/health` | Verifica el estado del servicio. Retorna "API is working". |
| `GET` | `/api` | Ruta de prueba. Retorna "API API API". |

### Redirección

| Método | Ruta | Descripción |
| :--- | :--- | :--- |
| `GET` | `/:shortUrl` | Redirige a la URL original asociada al `shortUrl`. Retorna 404 si no existe. |

### Gestión de URLs (CRUD)

Estas rutas permiten crear, listar, obtener, actualizar y eliminar enlaces.

#### Listar todas las URLs
*   **Ruta:** `/urls`
*   **Método:** `GET`
*   **Respuesta:** Array de objetos URL.

#### Obtener una URL específica
*   **Ruta:** `/urls/:id`
*   **Método:** `GET`
*   **Parámetros:**
    *   `id`: ID único del enlace.
*   **Respuesta:** Objeto URL detallado.

#### Crear una nueva URL corta
*   **Ruta:** `/urls`
*   **Método:** `POST`
*   **Body (JSON):**
    ```json
    {
      "url": "https://www.ejemplo.com/url-muy-larga-para-acortar",
      "shortUrl": "mi-short-url"
    }
    ```
*   **Respuesta:** Objeto URL creado (status 201).

#### Actualizar una URL
*   **Ruta:** `/urls/:id`
*   **Método:** `PUT`
*   **Parámetros:**
    *   `id`: ID único del enlace.
*   **Body (JSON):**
    Campos que se deseen actualizar (ej. `url`, `shortUrl`).
*   **Respuesta:** Objeto URL actualizado.

#### Eliminar una URL
*   **Ruta:** `/urls/:id`
*   **Método:** `DELETE`
*   **Parámetros:**
    *   `id`: ID único del enlace.
*   **Respuesta:** Mensaje de éxito.
