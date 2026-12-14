# User Story Map de producto — Portfolio profesional de Valentino Carmona

- **Fecha:** 14/12/2026
- **Versión:** v3.1
- **Estado:** Fuente de verdad activa (SDD)
- **Producto:** Portfolio profesional de ingeniería de Valentino Carmona (`https://valentinocarmonas.github.io/`)
- **Insumos alineados:**
  - `docs/producto/definicion-producto.md` (Lean Inception consolidado)
  - `docs/producto/evidencia-y-reglas.md` (hechos verificados, reglas y guía visual)
  - `docs/producto/PORTFOLIO_TRACEABILITY.md`
- **Índice de documentación SDD:** `docs/producto/README.md`.

---

## Propósito y criterios de alineación

Este documento define el User Story Map (USM) unificado de producto para construir y evolucionar el portfolio bajo Spec-Driven Development (SDD). A diferencia de la versión previa dividida en tres backlogs separados por rol, aquí cada unidad de trabajo representa un cambio real y verificable en el sitio web, etiquetado con los roles y features de Lean Inception que satisface.

El mapa responde directamente a la propuesta de valor establecida en `Product Vision` y a los límites fijados en `Es / No Es / Hace / No Hace`:

1. **Reducir la incertidumbre de evaluación:** mostrar mediante evidencia técnica verificable cómo el candidato recorre el ciclo completo (*entender el problema -> diseñar -> implementar -> depurar -> justificar decisiones -> aprender*).
2. **Demostrar cómo piensa el candidato:** exponer criterios y modelos mentales de ingeniería internalizados (destilados en `docs/producto/modelos-mentales-ingenieria.md` durante `US-R3-04`, sin explicar materias) y anclarlos a decisiones reales en proyectos.
3. **Diferenciar uso maduro de IA frente al *vibe coding*:** evidenciar Spec-Driven Development con supervisión humana (*human-in-the-loop*) únicamente donde se aplicó de forma real —tomando **EasyEat** (28 specs en Spec Kit, equipo de 6, 9 sprints) y **este mismo portfolio** como casos verificables de `F03`— sin fabricarlo en proyectos anteriores.
4. **Transparencia total:** distinguir explícitamente trabajo individual y trabajo en equipo (`F04`), presentar la formación universitaria en curso en FIUBA/UBA sin atribuir experiencia corporativa formal, describir el nivel real de inglés sin certificaciones inventadas (lectura y comprensión diaria sin subtítulos; escritura y habla funcional en práctica, sin examen oficial) y documentar limitaciones reales (`F06`).

---

## Consolidación de audiencia y features de Lean Inception

### Roles de evaluación (desde `Personas`)

| Código | Rol consolidado | Personas de Lean Inception | Qué busca confirmar en el sitio |
|---|---|---|---|
| `R01` | Recruiter / Talent Acquisition | Sofía (`P01`), Valeria (`P06`) | Comprensión del perfil en 30 s, situación académica real, proyectos verificables, autoría individual vs. equipo y señales de comunicación/colaboración. |
| `R02` | Technical Evaluator | Martín (`P02`), Laura (`P03`), Julián (`P05`), Diego (`P08`) | Diseño y arquitectura backend, bases de datos y APIs, repositorios limpios, testing/debugging real, criterio técnico y uso responsable de IA bajo SDD. |
| `R03` | Hiring Decision-Maker | Gonzalo (`P04`), Carla (`P07`) | Autonomía para construir soluciones de principio a fin, criterio ante restricciones, capacidad de aprendizaje y potencial de crecimiento con evidencia observable. |

### Features de Lean Inception (`F01` a `F06`)

| Código | Feature | Cómo se materializa en el sitio |
|---|---|---|
| `F01` | Casos de estudio integrales | Páginas dedicadas `projects/<slug>.html` con recorrido completo: problema, arquitectura, implementación, decisiones y *trade-offs*. |
| `F02` | Repositorios verificables | Links directos a GitHub (y demo/despliegue cuando exista) tanto en las tarjetas resumidas de la Home como dentro de cada vista ampliada. |
| `F03` | Registro de desarrollo asistido por IA (SDD) | Casos de estudio verificables de **EasyEat** (`G12---GDSI`, 28 specs SDD en equipo de 6) y de **este mismo portfolio** (Lean Inception -> USM -> Specs -> revisión humana -> código) + sección `Engineering Practices`. |
| `F04` | Matriz de autoría | Bloque obligatorio en proyectos grupales separando contribuciones individuales de trabajo en equipo (`I implemented / contributed / proposed / diagnosed`). |
| `F05` | Evidencia de pruebas y depuración | Cobertura real medida, suites de tests, pipelines de CI (sin inflar a CD) y casos concretos de debugging paso a paso (incidente -> causa raíz -> solución). |
| `F06` | Bitácora de aprendizaje | Reflexiones técnicas breves sobre errores cometidos, limitaciones actuales de cada solución y mejoras futuras dentro de cada caso de estudio. |

---

## Arquitectura objetivo del sitio

El sitio mantiene su idioma principal en **inglés** (coherente con `Hero` y `About` ya publicados y con el uso diario de lectura y programación en inglés), manteniendo la regla estructural **`Home = síntesis y navegación`** y **`Páginas dedicadas = profundidad técnica`**.

### Secciones en la Home (`index.html`)

| Orden | Sección | Estado actual (06/12/2026) | Rol en la arquitectura depurada |
|---:|---|---|---|
| 00 | `Global Nav` | Pendiente (`DEP-01`) | Navegación fija/sticky entre secciones de la Home y retorno desde páginas de proyectos. |
| 01 | `Hero` | Construida (requiere realineación) | Identidad, posicionamiento Backend + desarrollo con IA bajo SDD, estado FIUBA, enlaces y CV. |
| 02 | `About / Engineering Identity` | Construida (requiere expansión) | Filosofía de ingeniería, 3 pilares (*Understand*, *Design*, *Go Deep*) enlazados a casos de estudio, intereses integrados (absorbe `Interests`) y motto personal. |
| 03 | `Engineering Profile` | Pendiente | Stack jerarquizado alrededor de Backend (distinguiendo experiencia práctica de familiaridad académica) + criterio técnico por dominio. |
| 04 | `Projects` | Pendiente | Unifica proyectos *flagship* y personales en un mismo scroll en versión resumida, intuitiva y atractiva: cada tarjeta incluye links a GitHub y despliegue (si existe) y permite hacer clic para abrir la vista ampliada. |
| 05 | `Engineering Practices` | Pendiente | Sintetiza cómo piensa y trabaja el candidato: modelos mentales destilados de `Archivos Granulares`, flujo SDD con *human-in-the-loop*, testing/CI y colaboración técnica, enlazados a evidencia real. |
| 06 | `Algorithms & Data Structures` | Pendiente | Criterio algorítmico (invariantes, complejidad, TDAs) respaldado por métricas verificables (87 problemas de LeetCode) y aplicaciones en proyectos. |
| 07 | `Education` | Pendiente | Situación académica en curso (FIUBA/UBA), base formativa y uso real del inglés descrito con precisión. |
| 08 | `Contact` | Pendiente (`DEP-03`) | Disponibilidad Early Career, preferencia de canal y contexto de contacto sin duplicar los CTAs del Hero. |
| 09 | `Footer` | Construida (requiere actualización) | Mapa de secciones actualizado, links profesionales e identidad heráldica. |

### Páginas dedicadas de proyectos (`projects/<slug>.html`)

Al hacer clic sobre cualquier proyecto en la Home, el usuario accede a una página propia con URL compartible, botón de retorno al listado y profundidad técnica estructurada (`F01` a `F06`, link a video si existe, link a GitHub y link a despliegue/demo redundantes con la tarjeta resumida):

- **Casos de estudio profundos (*flagship*):**
  - `projects/easyeat.html` — EasyEat (plataforma gastronómica multi-tenant en Java 21 / Spring Boot / PostgreSQL, liderazgo SDD con 28 specs en Spec Kit en equipo de 6 durante 9 sprints, Docker/Render, Testcontainers y CI con gate JaCoCo `>= 80%`).
  - `projects/roomrtc.html` — RoomRTC (Rust, SDP, STUN/ICE, concurrencia RTP, diagnóstico de deadlock).
  - `projects/engineering-portfolio.html` — Este Portfolio (evidencia real y trazable de `F03`: Lean Inception -> USM -> SDD -> *human-in-the-loop* -> código).
  - `projects/psa-pmtool.html` — PSA & PMTool (Spring Boot, PostgreSQL, requerimientos con stakeholders, SRS, C4, Domain Storytelling).
  - `projects/balatro-clone.html` — Balatro Clone (Java, POO, SOLID, Strategy/Factory/Observer, TDD/BDD, JUnit 5, CI).
- **Vistas ampliadas de proyectos personales de backend:**
  - `projects/balatro-web.html` — Balatro Web (Spring Boot, JWT, Docker, JaCoCo 89%, OWASP Dependency-Check).
  - `projects/api-crud.html` — API-CRUD (Node.js, Express, MongoDB, JWT, Jest/Supertest, Swagger, 98.64% statement / 93.75% branch).
  - `projects/realtime-chat.html` — Real-Time Chat (Node.js, Socket.IO, WebSockets, MongoDB, JWT, 95% branch).
  - `projects/sokoban.html` — Sokoban (Python, Flask, REST, DFS/backtracking, Docker, pytest, 90% coverage).

---

## Mapa de historias de usuario (USM)

### Backbone: actividades del evaluador (`A01` a `A06`)

| ID | Actividad (flujo del evaluador) | Roles principales | Features asociadas |
|---|---|---|---|
| `A01` | Primera impresión y posicionamiento (30 s) | `R01`, `R02`, `R03` | Identidad / Product Vision |
| `A02` | Exploración de perfil técnico, formación y transparencia | `R01`, `R02`, `R03` | `F02`, `F06` |
| `A03` | Descubrimiento y evaluación profunda de proyectos | `R01`, `R02`, `R03` | `F01`, `F02`, `F04`, `F05`, `F06` |
| `A04` | Validación de cómo piensa y desarrollo asistido por IA (SDD) | `R02`, `R03` | `F03`, `F06` |
| `A05` | Verificación de fundamentos algorítmicos y calidad | `R02`, `R03` | `F05` |
| `A06` | Navegación fluida, contacto y pulido de producción | `R01`, `R02`, `R03` | Transversal (`DEP-01`–`DEP-04`, `MIS-01`–`MIS-03`) |

### Matriz visual: actividades x releases evolutivos

Cada release es un corte vertical (*vertical slice*) de valor desplegable. Al construir secciones nuevas, un mismo release también puede **expandir o reconectar secciones ya existentes** (por ejemplo, actualizar `Hero`, enlazar los pilares de `About` o ajustar el `Hero` al incorporar la navegación global).

| Release | `A01` Primera impresión | `A02` Perfil y transparencia | `A03` Proyectos y casos | `A04` Cómo pienso e IA/SDD | `A05` Algoritmos y calidad | `A06` Navegación y contacto |
|---|---|---|---|---|---|---|
| **R1 — Identidad realineada y síntesis técnica** | `US-R1-01` Realinear `Hero`, `About` y `Footer` (IA/SDD + mapa depurado + `MIS-01`) | `US-R1-02` Crear `Engineering Profile`<br>`US-R1-03` Crear `Education` (FIUBA + inglés real) | — | — | — | `US-R1-04` Crear `Contact` (`DEP-03`) |
| **R2 — Motor de proyectos y primeros 3 casos profundos** | `US-R2-05` Expandir `About` enlazando pilares a casos de estudio | — | `US-R2-01` Crear `Projects` en Home (tarjetas resumidas + repo/deploy)<br>`US-R2-02` Plantilla `projects/<slug>.html`<br>`US-R2-06` Caso profundo **EasyEat** (proyecto #1, liderazgo SDD + backend multi-tenant)<br>`US-R2-03` Caso profundo **RoomRTC** | `US-R2-04` Caso profundo **Este Portfolio** (evidencia real `F03` SDD/IA) | — | — |
| **R3 — Profundidad completa y criterios de ingeniería** | — | `US-R3-07` Expandir `Engineering Profile` y `About` con enlaces cruzados a evidencia | `US-R3-01` Caso **PSA & PMTool**<br>`US-R3-02` Caso **Balatro Clone**<br>`US-R3-03` Vistas de 4 proyectos personales | `US-R3-04` Destilar modelos mentales desde `Archivos Granulares`<br>`US-R3-05` Crear `Engineering Practices` | `US-R3-06` Crear `Algorithms & Data Structures` | — |
| **R4 — Navegación global, trazabilidad y pulido** | — | — | — | — | — | `US-R4-01` Crear `Global Nav` + ajustar `Hero` (`DEP-01`, `DEP-04`)<br>`US-R4-02` `og:image` y metadatos (`MIS-03`)<br>`US-R4-03` Cerrar `Footer` y trazabilidad<br>`US-R4-04` QA integral y auditoría de integridad |

---

## Secuencia de releases evolutivos

### Release 1 — Identidad realineada y síntesis técnica (4 historias)
- **Objetivo de valor:** cualquier evaluador (`R01`, `R02`, `R03`) comprende en 30 segundos a 2 minutos el posicionamiento actual (Backend + desarrollo potenciado por IA bajo SDD), la situación académica real en FIUBA, el uso real del inglés, el stack con criterio por dominio y cómo iniciar contacto.
- **Tipo de evolución:** modifica secciones existentes (`Hero`, `About`, `Footer`) y suma tres secciones nuevas (`Engineering Profile`, `Education`, `Contact`).

### Release 2 — Motor de proyectos y primeros tres casos profundos (6 historias)
- **Objetivo de valor:** habilitar la experiencia central del producto: ver todos los proyectos (9 en total, con EasyEat destacado en primer lugar) en el scroll de la Home con acceso directo a GitHub/demo y profundizar mediante clic en páginas dedicadas, probando de punta a punta los tres diferenciadores principales (**EasyEat** como proyecto insignia de liderazgo SDD + backend multi-tenant, **RoomRTC** para sistemas/concurrencia y **este Portfolio** para `F03` SDD/IA individual).
- **Tipo de evolución:** crea `Projects` en la Home, la plantilla `projects/<slug>.html`, tres casos completos y **vuelve a expandir `About`** para conectar sus pilares con evidencia navegable.

### Release 3 — Profundidad técnica completa y "cómo pienso" (7 historias)
- **Objetivo de valor:** completar el catálogo de casos de estudio (*flagship* y personales) y materializar el criterio ingenieril del candidato destilado desde `Archivos Granulares` en `Engineering Practices` y `Algorithms & Data Structures`, cerrando los enlaces cruzados con `Engineering Profile` y `About`.
- **Tipo de evolución:** crea dos secciones nuevas, seis vistas ampliadas de proyectos, un insumo destilado de modelos mentales y **expande `Engineering Profile` y `About`** con referencias directas a evidencia.

### Release 4 — Navegación global, trazabilidad y pulido de producción (4 historias)
- **Objetivo de valor:** unificar la experiencia de navegación entre la Home y las páginas de proyectos, cerrar todas las dependencias abiertas en `PORTFOLIO_TRACEABILITY.md` (`DEP-01`, `DEP-03`, `DEP-04`, `MIS-01`, `MIS-03`) y validar el 100% del sitio contra las reglas de calidad e integridad.
- **Tipo de evolución:** incorpora `Global Nav`, **expande `Hero`** para absorber el espacio y el *scroll indicator*, actualiza `Footer` y completa el cierre operativo.

---

## Reglas de evolución y sincronización

1. **Una historia = una especificación verificable:** antes de implementar cualquier historia no trivial del `backlog-producto.md`, se valida su especificación puntual y sus criterios de aceptación.
2. **Retroalimentación entre secciones:** cada vez que una historia modifique una sección ya publicada (`[Expansión de existente]`), debe registrarse la decisión en `docs/producto/PORTFOLIO_TRACEABILITY.md`.
3. **Veracidad por encima del impacto:** ninguna historia puede introducir métricas inventadas, certificaciones inexistentes, atribución individual de trabajo grupal ni uso retroactivo de SDD/IA donde no ocurrió.
