# Evidencia verificada, reglas editoriales y guía visual

- **Fecha:** 14/12/2026
- **Propósito:** fuente única de hechos verificados sobre proyectos, límites estrictos de autoría, stack, métricas reales, reglas editoriales y dirección visual para redactar especificaciones y contenido sin invenciones ni arrastre de información obsoleta.

---

## 1. Reglas editoriales y de integridad (obligatorias en todo el sitio)

1. **`EVIDENCE_FIRST`:** respaldar cada afirmación técnica relevante con implementación, enlace a repositorio, diagrama, métrica verificada o explicación concreta. Preferir *"I diagnosed X caused by Y and changed Z"* o *"I implemented X using Y to solve Z"* en lugar de *"I know X"* o *"Experienced with Y"*.
2. **`OWNERSHIP_FIRST`:** separar explícitamente contribuciones individuales de trabajo en equipo en todo proyecto grupal usando verbos precisos respaldados por evidencia directa en el repositorio (`I led`, `I authored`, `I implemented`, `I contributed to`, `I proposed`, `I diagnosed`, `I collaborated on`).
3. **`NO_HYPE`:** describir capacidades con precisión técnica y hechos verificables. Evitar adjetivos sin respaldo como *"world-class"*, *"production-grade"*, *"highly scalable"*, *"enterprise-grade"*, *"complete"*, *"perfect"*, *"zero technical debt"* o *"optimal complexity"*.
4. **`NO_FAKE_METRICS`:** publicar únicamente números comprobables (cobertura medida, endpoints reales, cantidad de sesiones/iteraciones, problemas resueltos). Omitir métricas no medidas (mejoras de rendimiento, usuarios, tráfico, uptime o ingresos).
5. **Veracidad en CI y SDD:** etiquetar pipelines como **CI** (no CI/CD) cuando no exista despliegue continuo automatizado, y documentar `F03` (IA/SDD) únicamente en proyectos donde se aplicó realmente (**EasyEat**, este portfolio y futuros proyectos SDD).
6. **Transparencia académica e idiomática:** presentar Ingeniería en Informática (FIUBA/UBA) como carrera en curso y describir el inglés por hechos observables (lectura técnica y consumo audiovisual diario sin subtítulos; escritura y conversación funcional en práctica; sin examen internacional oficial rendido).
7. **Idioma del sitio:** todo el texto visible al usuario en `src/index.html` y `src/projects/*.html` se redacta en **inglés**.

---

## 2. Posicionamiento y jerarquía de stack (`Engineering Profile`)

- **Posicionamiento principal:** Backend Software Engineering + desarrollo potenciado por IA bajo SDD.
- **Dimensión complementaria:** Software Engineering + Systems / Networking cuando respaldan el perfil Backend.
- **No posicionar como identidad principal:** Frontend specialist, Fullstack designer, DevOps/SRE specialist, DBA ni ML/AI research engineer.

### Inventario técnico verificado (sin barras ni porcentajes)

| Dominio | Experiencia práctica (usado en proyectos) | Familiaridad académica (diferenciar explícitamente) |
|---|---|---|
| **Backend & APIs** | Java, Spring Boot, Node.js, Express, Flask, REST APIs, WebSockets, Socket.IO, JWT, HTTP/HTTPS | — |
| **Databases** | PostgreSQL, MongoDB, SQL, modelado relacional y NoSQL | Neo4j, Cassandra |
| **Languages** | Java, Python, JavaScript, Rust | Go, C/C++, Smalltalk, Assembly *(no vender Go ni C/C++ como experiencia fuerte)* |
| **Systems & Networking** | Linux/Unix, TCP/UDP, WebRTC, SDP, ICE, STUN, RTP, concurrencia | — |
| **Software Engineering & SDD** | OOP, SOLID, patrones GoF, TDD, BDD, SDD (*human-in-the-loop*), unit/integration testing, arquitectura de software, ingeniería de requerimientos, C4 Model, Lean Inception | — |
| **Tooling & Testing** | Git, Docker, GitHub Actions (CI), Spec Kit, Postman, Swagger UI, JUnit 5, JaCoCo, Cucumber, Jest, Supertest, pytest, Codecov | — |

---

## 3. Evidencia verificada de proyectos y restricciones de autoría

### Proyectos *flagship* (casos de estudio profundos)

#### 3.1. EasyEat (`projects/easyeat.html`)
- **Contexto:** FIUBA — Gestión de Desarrollo de Sistemas Informáticos (GDSI) — 2026. Equipo de **6 personas**, trabajo en Scrum a lo largo de **9 sprints semanales** (6 sprints de código y 3 sprints de documentación).
- **Repositorio y despliegue verificados:** GitHub `https://github.com/ValentinoCarmonaS/G12---GDSI` | Live Demo (Render): `https://easyeat-frontend.onrender.com`.
- **Foco:** proyecto principal y mayor evidencia viva de **`F03` (Spec-Driven Development con Spec Kit y *human-in-the-loop* en equipo)** junto a arquitectura **Backend multi-tenant** (**Java 21**, **Spring Boot 3.3**, **PostgreSQL** con **Flyway** y **Neon**, **Spring Security / JWT**, **Docker**, **Testcontainers**, **JaCoCo**, integración con **Mercado Pago** y SPA **React / TypeScript** por rol).
- **Evidencia verificada:** 28 especificaciones Spec Kit (`specs/001-*` a `specs/028-*`) gobernadas por `.specify/memory/constitution.md`, 4 perfiles operativos (Comensal, Chef/KDS, Encargado de mostrador con PIN antifraude y Administrador con motor de *food-cost* y analíticas BI), migraciones Flyway, despliegue contenedorizado en Docker/Render y pipeline **CI** en GitHub Actions (`mvn -B clean verify` con umbral obligatorio JaCoCo `>= 80%` de cobertura de líneas e instrucciones + linting, tests Vitest y build de frontend).
- **Contribución individual verificada (`F04`):**
  - *Led / Orchestrated:* liderazgo técnico y metodológico del equipo de 6 integrantes bajo Scrum + SDD.
  - *Authored:* redacción completa de los artefactos Spec Kit (`specify`, `clarify`, `plan`, `tasks`, `analyze`, `tasktoissues`) para las 28 especificaciones del proyecto y coordinación de la asignación (una spec por integrante por iteración).
  - *Implemented:* implementación directa de las especificaciones asignadas a Valentino a lo largo del backend, despliegue Docker/Render y funcionalidades clave (verificable en historial de commits y PRs del repositorio).
- **Restricción estricta (`F04`):** distinguir explícitamente el liderazgo metodológico, la autoría de especificaciones y las specs implementadas por Valentino frente a las implementaciones ejecutadas por los otros 5 compañeros del equipo; nunca presentar el trabajo implementado por el resto del equipo como autoría individual exclusiva.

#### 3.2. RoomRTC (`projects/roomrtc.html`)
- **Contexto:** FIUBA — Taller de Programación — 2025. Equipo de **4 personas**.
- **Foco:** Systems, Networking y Concurrencia en **Rust** (SDP, STUN RFC 5389, ICE, RTP, Cargo workspace modular).
- **Contribución individual verificada (`F04`):**
  - *Implemented:* librería SDP desde cero (`SessionDescription`, `MediaDescription`, `SessionOrigin`, `MediaType`, `Connection`, `Attribute`, `Codec`, `SdpError`).
  - *Contributed to:* STUN RFC 5389, ICE candidate gathering, lógica RTP.
  - *Proposed:* configuración STUN por archivo `.conf`, estructura multi-hilo RTP sender/receiver, Cargo workspace modular, arquitectura MVC para UI.
  - *Diagnosed & fixed:* deadlock en RTP y cuellos de botella de concurrencia en video.
- **Caso real de debugging (`F05`):** `Global Mutex` sobre `RtpSession` -> el receptor bloqueaba el lock esperando lectura de red -> el emisor quedaba bloqueado sin poder enviar -> separación en `Arc<Mutex<RtpSender>>` y `Arc<Mutex<RtpReceiver>>` -> envío y recepción concurrentes restaurados.
- **Restricción estricta (NO atribuir como contribución personal):** servidor de señalización WSS/TLS, enrutamiento de sesiones JWT, implementación DTLS/SRTP, AES-128/256, HMAC-SHA1 y protección contra *replay attacks* (existieron en el proyecto grupal pero no corresponden a autoría individual verificada).
- **Nota `F03`:** no incluir sección SDD/IA inventada en este caso.

#### 3.3. Este Portfolio (`projects/engineering-portfolio.html`)
- **Contexto:** proyecto **100% individual**, en producción en `https://valentinocarmonas.github.io/`.
- **Foco:** evidencia viva y verificable de **`F03` (Spec-Driven Development + desarrollo asistido por IA con *human-in-the-loop*)**.
- **Evidencia trazable:** Lean Inception (`Product Vision`, `Es/No Es/Hace/No Hace v2`, `Personas`, `Features`) -> `usm-producto.md` (`v3`) -> `backlog-producto.md` (`v3`, 20 HUs) -> `cronograma-producto.md` (`v1`, `SPEC-01` a `SPEC-11`) -> `PORTFOLIO_TRACEABILITY.md` -> HTML5/CSS/JS sin dependencias en GitHub Pages.
- **Ejemplos concretos de control humano (anti-*vibe coding*):** detección y descarte de un plan sobredimensionado (12 sprints / 142 HUs redundantes) reemplazado por 4 releases evolutivos y 20 HUs verificables; eliminación de afirmaciones no verificadas (nivel CEFR sin examen oficial, uso retroactivo de SDD en proyectos viejos).

#### 3.4. PSA & PMTool (`projects/psa-pmtool.html`)
- **Contexto:** FIUBA — Ingeniería de Software I + Gestión de Desarrollo de Sistemas. Proyecto en equipo.
- **Foco:** Ingeniería de requerimientos, arquitectura y backend (**Spring Boot**, **PostgreSQL**, **REST API**).
- **Evidencia verificada:** 6 sesiones formales documentadas con stakeholders (CEO, Finance, Operations, Support), Lean Inception, Personas, SRS, trazabilidad bidireccional punto a punto, registro de riesgos, Domain Storytelling / DDD y diagramas C4 (Context y Containers).
- **Restricción estricta (`F04`):** no afirmar *"Led the requirements process"* salvo evidencia individual adicional; formular como *"Participated in requirements elicitation"*, *"Produced an SRS"*, *"Designed the architecture"* e *"Implemented the backend"*.

#### 3.5. Balatro Clone (`projects/balatro-clone.html`)
- **Contexto:** FIUBA — Algoritmos y Programación III — 2025. Equipo de **5 desarrolladores**, 4 iteraciones funcionales en 5 semanas.
- **Foco:** **Java**, POO, SOLID, patrones GoF, algoritmos y testing (**JUnit 5**, TDD/BDD, **CI** con GitHub Actions).
- **Diseño central:** jerarquía `JokerStrategy` (`apply()` con `HandJokerStrategy`, `ScoreJokerStrategy`, `DiscardJokerStrategy`, `MultiJokerStrategy`) aplicando Open/Closed Principle; `Factory` para creación de mazos/cartas; `Observer` para eventos de juego; algoritmo de evaluación de manos de póker.
- **Restricciones:** describir la autoría con precisión dentro del equipo de 5 personas; indicar cobertura solo donde esté verificada; etiquetar automatización como **CI** (no CI/CD).

---

### Proyectos personales de backend (vistas ampliadas concisas, 100% individuales)

| Proyecto | Página | Stack principal | Evidencia verificada |
|---|---|---|---|
| **Balatro Web** | `projects/balatro-web.html` | Spring Boot, React/TS, REST, JWT, Docker, Spring Security, JaCoCo, OWASP Dependency-Check | Cobertura backend JaCoCo **89%**, arquitectura stateless con autoridad en backend, CORS, cabeceras de seguridad y escaneo OWASP Dependency-Check. |
| **API-CRUD** | `projects/api-crud.html` | Node.js, Express, MongoDB, Mongoose, JWT, Docker, Jest, Supertest, Swagger | **7 endpoints**, middleware global JWT, modelo CRUD User, cobertura **98.64% statement / 93.75% branch**, documentación Swagger. |
| **Real-Time Chat** | `projects/realtime-chat.html` | Node.js, Socket.IO, WebSockets, MongoDB, JWT, Swagger | Mensajería multi-sala con autenticación JWT Bearer, persistencia de salas y mensajes en MongoDB, unit + integration tests, **95% branch coverage**. |
| **Sokoban** | `projects/sokoban.html` | Python, Flask, REST, Docker, pytest | Backtracking / DFS, detección de ciclos, búsqueda de estados, pila undo/redo, **90% backend code coverage**. |

*Nota operativa:* antes de publicar cada caso en `SPEC-03B`, `SPEC-04`, `SPEC-06` y `SPEC-07`, confirmar las URLs exactas de GitHub, despliegue/demo y video (si existe) para cada proyecto.

---

## 4. Algoritmos y estructuras de datos (`Algorithms & Data Structures`)

- **Hechos verificados (LeetCode):** **87 problemas** resueltos (**46 Easy**, **40 Medium**, **1 Hard**), **percentil 76.7**.
- **Presentación:** evidencia sobria y concisa conectada con aplicaciones reales en proyectos (evaluación de manos en Balatro Clone, DFS/detección de ciclos en Sokoban). Evitar listados exhaustivos de problemas o sugerir preparación de entrevistas basada solo en LeetCode.

---

## 5. Dirección visual y convenciones técnicas

- **Estilo y skill de referencia:** diseño **`shadcn` en modo oscuro** (*developer-first* sobrio, bordes finos de `1px`, paneles elevados por contraste de superficie sin sombras difusas), documentado operativamente en `.agents/skills/shadcn/SKILL.md`.
- **Stack técnico:** HTML5, Vanilla CSS modular (BEM-like) y Vanilla JavaScript aislados en `src/` (publicados estáticamente en GitHub Pages vía `.github/workflows/deploy-pages.yml`); cero frameworks, cero Tailwind y cero pasos de build.
- **Tokens y tipografía:** fuente única en `src/css/tokens.css` y `src/css/base.css` (paleta oscura `#0b0b0d` / `#111115` / `#2a2a32`, texto `#f0ede8`, acento dorado `#c9a96e` usado con moderación y tokens semánticos de estado WCAG 2.2 AA; tipografía **`Geist` + `DM Mono`**, migrando `EB Garamond` fuera del sitio en `SPEC-01`; esquinas nítidas `6px` en tarjetas/paneles y `4px` en botones/badges; contenedor `.page` de `1200 px`).
- **Principio visual:** el contenido técnico es el material visual (diagramas de arquitectura/protocolos, bloques de código, salidas de terminal, reportes de cobertura, flujos CI). Evitar imágenes genéricas de stock, ilustraciones decorativas arbitrarias, lluvias de logos, barras de progreso de skills y animaciones excesivas.
- **Presentación de proyectos:** todos los proyectos visibles en el scroll de la Home en tarjetas resumidas intuitivas que incluyen links directos a GitHub y despliegue (si existe); el clic abre la página dedicada `projects/<slug>.html` con URL compartible, links redundantes a repo/deploy, video (si existe) y profundidad técnica.
