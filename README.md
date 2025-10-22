# FyaFrontend

Proyecto frontend en Angular (estructura basada en Angular Universal) para la gestión de créditos.

## Requisitos
- Node.js 18+ (recomendado)
- npm
- Angular CLI (opcional, se puede usar `npx ng`)

## Estructura principal
- src/
  - main.ts — entry cliente
  - main.server.ts — entry servidor (SSR)
  - styles.css
  - app/
    - components/ (home, login, register, credit-list, credit-form, navbar)
    - services/ (auth.service.ts, credit.service.ts, token-storage.service.ts)
    - interceptors/ (auth.interceptor.ts)
    - guards/ (auth.guard.ts)
    - models/ (user.ts, credit.ts, api-response.ts)

## Clonar y preparar
1. Clonar el repositorio:
   ```sh
   git clone <https://github.com/Joineredh19/fya-frontend.git>
   cd fya-frontend
   ```

2. Instalar dependencias:
   ```sh
   npm install
   ```

## Desarrollo (dev server)
Iniciar servidor de desarrollo (Hot reload):
```sh
npm start
# abrir http://localhost:4200
```
Si no existe el script `start`, usar:
```sh
npx ng serve
```

## Build de producción y SSR
1. Build cliente (producción):
   ```sh
   npm run build
   # o: npx ng build --configuration production
   ```

2. Build servidor (Universal / SSR):
   ```sh
   npx ng run fya-frontend:server:production
   ```

3. Servir la versión SSR:
   ```sh
   npm run serve:ssr
   # o: node dist/fya-frontend/server/main.js (según la salida de build)
   ```
Por defecto el servidor SSR suele escucharf en el puerto 4000; puedes cambiarlo con la variable de entorno `PORT`.

## Tests
Ejecutar tests unitarios (Karma + Jasmine si están configurados):
```sh
npm test
```

## API backend esperado
La aplicación espera un backend REST. Por defecto las rutas usadas en los servicios:
- Auth: http://localhost:8080/api/auth
- Créditos: http://localhost:8080/api/creditos

Si tu backend está en otra URL, actualiza las constantes en:
- src/app/services/auth.service.ts
- src/app/services/credit.service.ts

## Autenticación y flujo
- Tokens almacenados en src/app/services/token-storage.service.ts
- Interceptor que agrega Authorization en src/app/interceptors/auth.interceptor.ts
- Rutas protegidas controladas por src/app/guards/auth.guard.ts

## Comandos útiles
- npm install — instalar dependencias
- npm start / npx ng serve — desarrollo
- npm run build / npx ng build — build producción cliente
- npx ng run fya-frontend:server:production — build servidor SSR
- npm run serve:ssr — ejecutar SSR
- npm test — ejecutar tests

## Problemas comunes y soluciones
- CORS: habilitar CORS en el backend si hay errores al llamar API.
- Token no enviado: verificar que TokenStorage guarda el token y que el interceptor está registrado en providers.
- ng no encontrado: usar `npx ng <comando>` o instalar `@angular/cli` globalmente.
- Puertos: frontend dev 4200, backend esperado 8080, SSR 4000 (por defecto).

## Sugerencias de mejora / despliegue
- Añadir archivo .env o configuración para la URL del API.
- Dockerizar frontend y/o backend para despliegues reproducibles.
- Añadir pipeline CI (GitHub Actions) para builds y tests automáticos.
- Documentar variables y secretos (no commit de credenciales).

---

Si quieres, genero un archivo .env.example, los scripts npm recomendados en package.json o un Dockerfile para desplegar.  
```// filepath: c:\Users\joine\OneDrive\Escritorio\FYA PRUEBA\fya-frontend\README.md
# FyaFrontend

Proyecto frontend en Angular (estructura basada en Angular Universal) para la gestión de créditos.

## Requisitos
- Node.js 18+ (recomendado)
- npm
- Angular CLI (opcional, se puede usar `npx ng`)

## Estructura principal
- src/
  - main.ts — entry cliente
  - main.server.ts — entry servidor (SSR)
  - styles.css
  - app/
    - components/ (home, login, register, credit-list, credit-form, navbar)
    - services/ (auth.service.ts, credit.service.ts, token-storage.service.ts)
    - interceptors/ (auth.interceptor.ts)
    - guards/ (auth.guard.ts)
    - models/ (user.ts, credit.ts, api-response.ts)

## Clonar y preparar
1. Clonar el repositorio:
   ```sh
   git clone <tu-repo-url>
   cd fya-frontend
   ```

2. Instalar dependencias:
   ```sh
   npm install
   ```

## Desarrollo (dev server)
Iniciar servidor de desarrollo (Hot reload):
```sh
npm start
# abrir http://localhost:4200
```
Si no existe el script `start`, usar:
```sh
npx ng serve
```

## Build de producción y SSR
1. Build cliente (producción):
   ```sh
   npm run build
   # o: npx ng build --configuration production
   ```

2. Build servidor (Universal / SSR):
   ```sh
   npx ng run fya-frontend:server:production
   ```

3. Servir la versión SSR:
   ```sh
   npm run serve:ssr
   # o: node dist/fya-frontend/server/main.js (según la salida de build)
   ```
Por defecto el servidor SSR suele escucharf en el puerto 4000; puedes cambiarlo con la variable de entorno `PORT`.

## Tests
Ejecutar tests unitarios (Karma + Jasmine si están configurados):
```sh
npm test
```

## API backend esperado
La aplicación espera un backend REST. Por defecto las rutas usadas en los servicios:
- Auth: http://localhost:8080/api/auth
- Créditos: http://localhost:8080/api/creditos

Si tu backend está en otra URL, actualiza las constantes en:
- src/app/services/auth.service.ts
- src/app/services/credit.service.ts

## Autenticación y flujo
- Tokens almacenados en src/app/services/token-storage.service.ts
- Interceptor que agrega Authorization en src/app/interceptors/auth.interceptor.ts
- Rutas protegidas controladas por src/app/guards/auth.guard.ts

## Comandos útiles
- npm install — instalar dependencias
- npm start / npx ng serve — desarrollo
- npm run build / npx ng build — build producción cliente
- npx ng run fya-frontend:server:production — build servidor SSR
- npm run serve:ssr — ejecutar SSR
- npm test — ejecutar tests

## Problemas comunes y soluciones
- CORS: habilitar CORS en el backend si hay errores al llamar API.
- Token no enviado: verificar que TokenStorage guarda el token y que el interceptor está registrado en providers.
- ng no encontrado: usar `npx ng <comando>` o instalar `@angular/cli` globalmente.
- Puertos: frontend dev 4200, backend esperado 8080, SSR 4000 (por defecto).


---

