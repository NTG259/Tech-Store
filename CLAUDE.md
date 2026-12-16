# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

TechStore is an e-commerce app made of two independent projects plus Docker setup:

- `backend/`: Spring Boot 4 (Java 17, Gradle Kotlin DSL), MySQL, JWT auth. Port **8082**.
- `frontend/`: React 19 + Vite 7 (JavaScript, no TypeScript), Ant Design 6, Tailwind 4, Redux Toolkit, react-router v6. Port **5173**.
- `docker/docker-compose.yml`: runs mysql + backend + frontend (nginx).

Language rules:
- Code comments are in Vietnamese.
- Client-facing UI (`page/client`, `page/auth`, `layout/client`, `layout/response`) is in **English**. The shop is "Crooked Lane Magic Shop", a dark wizarding-shop theme.
- The admin area (`page/admin`, `components/`, `layout/admin`) is still in Vietnamese.
- Backend messages (`ErrorCode`, validation messages, `ApiResponse.message`) are still in Vietnamese. Client pages that show `err.message` from the backend therefore show Vietnamese text.

**Coding conventions live in `docs/`**: `api-conventions.md`, `backend-conventions.md`, `frontend-conventions.md` and `new-feature-checklist.md`. Read the relevant file before writing code and follow it. The whole API is snake_case: Jackson has `SNAKE_CASE` enabled globally. Java fields stay camelCase, but `@RequestParam` names must be written in snake_case explicitly. Frontend keys for API data are snake_case, while JS variables and props stay camelCase.

## Commands

Backend (run from `backend/`; on Windows use `gradlew.bat`):
```bash
./gradlew bootRun                     # needs MySQL on localhost:3306, db `ltw` (see application.properties)
./gradlew bootJar -x test             # build jar into build/libs/
./gradlew test                        # tests (only a context-load test exists; it needs the DB too)
./gradlew test --tests "com.store.BE.SomeTest.method"   # single test
```

Frontend (run from `frontend/`):
```bash
npm install
npm run dev      # Vite dev server on :5173, uses .env.development (VITE_BACKEND_URL=http://localhost:8082)
npm run build
npm run lint     # eslint
```

Docker (from `docker/`): `docker compose up -d --build`. The app is served at http://localhost. MySQL is on host port 3307. The MySQL image is built from `docker/mysql/` (utf8mb4 config in `my.cnf`). Scripts in `docker/mysql/init/` run only when the `mysql_data` volume is first created. Run `docker compose down -v` to re-run them.

## Architecture

### Backend (`com.store.BE`)
- The code follows **controller → service interface (`service/`) → implementation (`service/implement/`) → JPA repository**. Some services (`CartService`, `SecurityService`) have no interface.
- Controllers are split by audience under `controller/admin`, `controller/client` and `controller/auth`. URL prefixes and access rules are set in `config/SecurityConfig`:
  - `/api/auth/**`, `/api/client/products/**`, `/api/client/categories/**`, `/api/address/**` are public.
  - `/api/admin/**` requires `ROLE_ADMIN`.
  - `/api/client/**` requires USER or ADMIN.
- `domain/` is grouped by feature (`cart`, `order`, `product`, `user`), and each feature keeps its JPA entities and request/response records together. `domain/dto`, `domain/search` (filter params) and `domain/response` hold the shared ones.
- **Filtering and pagination:** search request objects in `domain/search` are turned into JPA `Specification`s by `utils/specification/*Specification`, then wrapped with `utils/convert/PaginationUtil` into `PaginationResponse`. Entity → response mapping lives in `utils/convert/*Convert`.
- **Errors:** throw `BusinessException(ErrorCode.X)`. `utils/exception/GlobalException` (`@RestControllerAdvice`) converts it into `ApiResponse(data, message, errors, status)`. To add a new error case, add an entry to the `ErrorCode` enum. Validation errors return `errors: {code, fields: {field: msg}}`. `FormatRestResponse` is a stub that does nothing.
- **Auth:** the app is a stateless OAuth2 resource server with HS-signed JWTs.
  - `SecurityService` issues the tokens. The `roles` claim carries `USER`/`ADMIN`, and `jwtAuthenticationConverter` adds the `ROLE_` prefix.
  - The refresh token is set as the HttpOnly cookie `rf_token` and is used by `POST /api/auth/refresh`.
  - `jwt.secret` must be base64.
  - `SecurityUtils.getCurrentUserLogin()` returns the current user's email (the JWT subject).
- CORS (`config/CorsConfig`) only allows `http://localhost:5173`. Under Docker, nginx proxies `/api/` on the same origin, so CORS does not come into play.
- `AddressController` proxies an external Vietnamese address API (`production.cas.so`).
- `spring.jpa.hibernate.ddl-auto=update`: the schema comes from the entities. There are no migrations.
- `backend/README.md` is the API reference (request/response shapes per endpoint). Keep it in sync when endpoints change.

### Frontend (`frontend/src`)
- Routes are all defined in `main.jsx` (`createBrowserRouter`).
  - Client pages are at `/`, `/products`, `/movies`, `/cart`, `/checkout`, `/profile`, `/orders`, …. Auth-only pages are wrapped in `RequireAuth`, which checks the Redux `auth.isAuthenticated` state.
  - The admin area is `/dashboard/*`, nested under `App.jsx`, which uses `layout/admin/AdminLayout`.
- `page/` holds route components (`admin`, `client`, `auth`). `components/` holds admin forms and modals per entity. `layout/` holds the admin/client shells and the success/error pages.
- **API layer:** each `service/<entity>/api.js` calls the shared axios instance in `utils/axios.custom.js`, which:
  - sets `baseURL` from `VITE_BACKEND_URL`. An empty value means same-origin, which is what the Docker/nginx setup uses.
  - adds `Authorization: Bearer <localStorage.access_token>` to requests.
  - **unwraps the response.** Callers receive `response.data` (the backend `ApiResponse`), not the axios response.
  - on a 401, calls `/api/auth/refresh` once (via the cookie), stores the new token, and retries the request. If the refresh fails, it clears storage and redirects to `/login`.
- Auth state is kept in `service/auth/authSlice.js` plus `storage.js` (localStorage keys `access_token` and `user`). The Redux store only has the `auth` reducer.
- Image uploads go straight from the browser to Cloudinary (`service/img/api.js`, unsigned preset). The backend only stores the URLs.
- **Client theme:** `layout/client/magic/` holds the shared dark theme: `magic.css` (CSS variables plus classes such as `magic-page`, `btn-gold`, `btn-ghost`, `magic-card`, `magic-input`, `magic-label`), the parallax/reveal hooks, the SVG scene layers, `PageBanner`, and `antdTheme.js` (wrap antd popups in `ConfigProvider` with it). The admin area keeps the default antd look.
- Static, non-API content lives in `src/data/` (e.g. `movies.js` for `/movies`). `utils/format.js` has `formatVND`.
- React Compiler (`babel-plugin-react-compiler`) is enabled in `vite.config.js`.
