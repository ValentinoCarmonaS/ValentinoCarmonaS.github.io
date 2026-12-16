# Backlog de producto — Portfolio profesional de Valentino Carmona

- **Fecha:** 14/12/2026
- **Versión:** v3.1
- **Estado:** Fuente de verdad activa (SDD)
- **Documento hermano:** `docs/producto/usm-producto.md`
- **Documentos relacionados:** `docs/producto/definicion-producto.md`, `docs/producto/evidencia-y-reglas.md`, `docs/producto/cronograma-producto.md`
- **Total del alcance:** 21 historias de usuario distribuidas en 4 releases evolutivos
- **Escala de tamaño relativo:** `S` (ajuste acotado o sección simple), `M` (sección completa o caso de estudio estándar), `L` (arquitectura reutilizable, caso profundo con múltiples artefactos o lote de vistas).

---

## Reglas transversales de cumplimiento (Definition of Done para SDD)

Toda historia de este backlog se considera terminada únicamente cuando cumple:

1. **Veracidad e integridad:** se respetan `EVIDENCE_FIRST`, `OWNERSHIP_FIRST`, `NO_HYPE` y `NO_FAKE_METRICS`. No se inventan métricas, certificaciones de idiomas ni uso retroactivo de SDD/IA en proyectos donde no existió.
2. **Coherencia visual y técnica:** todo el código fuente del sitio vive aislado bajo `src/` (publicado como raíz web en GitHub Pages vía `.github/workflows/deploy-pages.yml`), respetando el sistema visual vigente (`shadcn` en modo oscuro definido en `.agents/skills/shadcn/SKILL.md`: paleta oscura, acento dorado y tokens semánticos de estado en `src/css/tokens.css`, grid `.page` de 1200 px, accesibilidad WCAG 2.2 AA e idioma inglés en el sitio).
3. **Verificación real:** todos los criterios de aceptación (`Dado / Cuando / Entonces`) fueron comprobados en navegador (desktop y mobile), con enlaces activos y sin errores de consola.
4. **Trazabilidad sincronizada:** cualquier decisión de diseño o modificación sobre secciones existentes queda registrada en `docs/producto/PORTFOLIO_TRACEABILITY.md`.

---

## Resumen ejecutivo del backlog

| ID | Release | Actividad | Tipo de impacto | Tamaño | Prioridad | Roles | Features |
|---|---|---|---|---:|---|---|---|
| `US-R1-01` | R1 | `A01` | `[Expansión de existente]` | M | Alta | `R01`, `R02`, `R03` | Product Vision, `F03` |
| `US-R1-02` | R1 | `A02` | `[Nueva sección]` | M | Alta | `R01`, `R02`, `R03` | `F02` |
| `US-R1-03` | R1 | `A02` | `[Nueva sección]` | S | Alta | `R01`, `R03` | Transparencia (`Hace/No Hace`) |
| `US-R1-04` | R1 | `A06` | `[Nueva sección]` | S | Media | `R01`, `R03` | `DEP-03` |
| `US-R2-01` | R2 | `A03` | `[Nueva sección]` | L | Alta | `R01`, `R02`, `R03` | `F01`, `F02` |
| `US-R2-02` | R2 | `A03` | `[Página de caso de estudio]` | L | Alta | `R01`, `R02`, `R03` | `F01`–`F06` |
| `US-R2-06` | R2 | `A03`, `A04` | `[Página de caso de estudio]` | L | Alta | `R01`, `R02`, `R03` | `F01`, `F02`, `F03`, `F04`, `F05`, `F06` |
| `US-R2-03` | R2 | `A03` | `[Página de caso de estudio]` | L | Alta | `R02`, `R03` | `F01`, `F02`, `F04`, `F05`, `F06` |
| `US-R2-04` | R2 | `A04` | `[Página de caso de estudio]` | L | Alta | `R02`, `R03` | `F01`, `F02`, `F03`, `F04`, `F06` |
| `US-R2-05` | R2 | `A01` | `[Expansión de existente]` | S | Alta | `R01`, `R02`, `R03` | `F01`, `F03` |
| `US-R3-01` | R3 | `A03` | `[Página de caso de estudio]` | M | Alta | `R01`, `R02`, `R03` | `F01`, `F02`, `F04`, `F06` |
| `US-R3-02` | R3 | `A03` | `[Página de caso de estudio]` | M | Alta | `R02`, `R03` | `F01`, `F02`, `F04`, `F05`, `F06` |
| `US-R3-03` | R3 | `A03` | `[Página de caso de estudio]` | L | Media | `R02`, `R03` | `F01`, `F02`, `F05`, `F06` |
| `US-R3-04` | R3 | `A04` | `[Infraestructura/Contenido]` | M | Alta | `R02`, `R03` | Modelos mentales, `F03` |
| `US-R3-05` | R3 | `A04` | `[Nueva sección]` | M | Alta | `R02`, `R03` | `F03`, `F05`, `F06` |
| `US-R3-06` | R3 | `A05` | `[Nueva sección]` | S | Media | `R02`, `R03` | `F05` |
| `US-R3-07` | R3 | `A02` | `[Expansión de existente]` | S | Media | `R01`, `R02`, `R03` | `F01`, `F02` |
| `US-R4-01` | R4 | `A06` | `[Nueva sección]` + `[Expansión de existente]` | M | Alta | `R01`, `R02`, `R03` | `DEP-01`, `DEP-04` |
| `US-R4-02` | R4 | `A06` | `[Infraestructura/QA]` | S | Media | `R01`, `R03` | `MIS-03` |
| `US-R4-03` | R4 | `A06` | `[Expansión de existente]` | S | Media | `R01`, `R02`, `R03` | Cierre de trazabilidad |
| `US-R4-04` | R4 | `A06` | `[Infraestructura/QA]` | M | Alta | `R01`, `R02`, `R03` | Cobertura integral MVP |

---

## Release 1 — Identidad realineada y síntesis técnica

### `US-R1-01` — Realinear `Hero`, `About` y `Footer` a la nueva Product Vision
- **Actividad:** `A01` | **Tipo:** `[Expansión de existente]` | **Tamaño:** `M` | **Prioridad:** Alta
- **Roles:** `R01`, `R02`, `R03` | **Features:** Product Vision, `F03`
- **Secciones / archivos afectados:** `index.html` (`#hero`, `#about`, `#footer`), `css/hero.css`, `css/about.css`, `js/hero.js` (si aplica CV bilingüe)
- **Dependencias:** `MIS-01` (`docs/producto/PORTFOLIO_TRACEABILITY.md`)
- **Insumos requeridos:** `docs/producto/definicion-producto.md`, confirmación de archivos PDF de CV disponibles (`EN` y/o `ES`).
- **Descripción:** Como evaluador (`R01`/`R02`/`R03`), quiero que la primera pantalla y el mapa del sitio reflejen con exactitud el posicionamiento actual de Valentino (Backend Software Engineering + desarrollo potenciado por IA bajo SDD), para comprender en 30 segundos qué tipo de perfil estoy evaluando sin información desactualizada.
- **Criterios de aceptación:**
  - `CA-01`: Dado que un evaluador ingresa a `index.html`, cuando lee el `Hero`, entonces identifica en menos de 30 segundos: nombre, foco en Backend Software Engineering y desarrollo asistido por IA bajo SDD, estado de estudiante de Ingeniería en Informática (FIUBA/UBA) y accesos a GitHub, LinkedIn, Email y CV.
  - `CA-02`: Dado que la sección `About` ya presenta los intereses actuales, cuando el evaluador la recorre, entonces SDD e IA agéntica figuran como práctica metodológica aplicada (no solo "explorando") y el bloque absorbe los intereses técnicos sin requerir una sección separada `Interests`.
  - `CA-03`: Dado que el mapa de secciones fue depurado, cuando el evaluador llega al `Footer`, entonces `Portfolio Status` refleja exactamente las secciones vigentes del nuevo USM (eliminando la duplicación `Selected Projects` / `Personal Backend Projects` y la sección separada `Interests`).
  - `CA-04`: Dado el estado de `MIS-01`, cuando el evaluador hace clic en `Download CV`, entonces el comportamiento en `src/index.html` coincide con lo documentado en `PORTFOLIO_TRACEABILITY.md` y el archivo descargado existe realmente en `src/assets/`.

---

### `US-R1-02` — Construir la sección `Engineering Profile` con criterio por dominio
- **Actividad:** `A02` | **Tipo:** `[Nueva sección]` | **Tamaño:** `M` | **Prioridad:** Alta
- **Roles:** `R01`, `R02`, `R03` | **Features:** `F02` (base de mapeo hacia evidencia)
- **Secciones / archivos afectados:** `index.html` (`#profile`), `css/profile.css` (nuevo)
- **Dependencias:** `US-R1-01`
- **Insumos requeridos:** Inventario de stack y reglas en `docs/producto/evidencia-y-reglas.md` y CV vigente en `src/assets/valentino_carmona_cv.pdf`.
- **Descripción:** Como evaluador técnico o recruiter (`R01`/`R02`/`R03`), quiero ver el perfil técnico organizado alrededor de Backend con distinción entre experiencia práctica y familiaridad académica, junto a una línea de criterio por dominio, para evaluar el stack sin caer en una lista plana de *keywords*.
- **Criterios de aceptación:**
  - `CA-01`: Dado que el evaluador consulta `#profile`, cuando revisa los grupos técnicos, entonces encuentra categorías claras jerarquizadas en torno a Backend (Backend & APIs, Databases, Languages, Systems & Networking, Software Engineering & SDD, Tooling & Testing).
  - `CA-02`: Dado que existen tecnologías usadas en proyectos y otras vistas en contexto académico (como Go, C/C++, Smalltalk, Assembly, Neo4j, Cassandra), cuando el evaluador revisa Languages y Databases, entonces ambas categorías están visual y textualmente diferenciadas sin presentar tecnología académica como experiencia fuerte.
  - `CA-03`: Dado que se busca evitar *hype* y barras decorativas, cuando se renderiza `#profile`, entonces no existen barras de porcentaje ni niveles arbitrarios, y cada dominio incluye una síntesis breve del enfoque técnico aplicado.

---

### `US-R1-03` — Construir la sección `Education` con transparencia académica e idiomática
- **Actividad:** `A02` | **Tipo:** `[Nueva sección]` | **Tamaño:** `S` | **Prioridad:** Alta
- **Roles:** `R01`, `R03` | **Features:** Transparencia (`Es / No Es / Hace / No Hace`)
- **Secciones / archivos afectados:** `index.html` (`#education`), `css/education.css` (nuevo)
- **Dependencias:** `US-R1-01`
- **Insumos requeridos:** Datos verificados de cursada en FIUBA/UBA y transparencia idiomática en `docs/producto/definicion-producto.md` y `docs/producto/evidencia-y-reglas.md`.
- **Descripción:** Como recruiter o hiring manager (`R01`/`R03`), quiero conocer el estado académico real en FIUBA y el nivel real de inglés del candidato, para contextualizar sus logros dentro de una etapa Early Career sin ambigüedades ni exageraciones.
- **Criterios de aceptación:**
  - `CA-01`: Dado que el evaluador consulta `#education`, cuando revisa la formación universitaria, entonces identifica la carrera (Computer Engineering), la institución (FIUBA / UBA) y su estado explícito "en curso" sin presentarlo como graduado ni atribuir experiencia laboral corporativa inexistente.
  - `CA-02`: Dado que el candidato nunca rindió un examen internacional oficial de inglés, cuando el evaluador consulta idiomas en `#education`, entonces ve una descripción honesta y basada en hechos (lectura técnica y consumo audiovisual diario sin subtítulos; escritura y conversación funcional en práctica) sin afirmar una certificación CEFR oficial inexistente.
  - `CA-03`: Dado el objetivo de no resumir programas universitarios, cuando el evaluador lee el foco formativo de FIUBA, entonces encuentra una síntesis concisa de fundamentos (diseño de software, algoritmos/TDAs, bases de datos, sistemas e ingeniería de software) en lugar de una lista exhaustiva de materias.

---

### `US-R1-04` — Construir la sección `Contact` con valor diferencial
- **Actividad:** `A06` | **Tipo:** `[Nueva sección]` | **Tamaño:** `S` | **Prioridad:** Media
- **Roles:** `R01`, `R03` | **Features:** Resolución de `DEP-03`
- **Secciones / archivos afectados:** `index.html` (`#contact`), `css/contact.css` (nuevo)
- **Dependencias:** `DEP-03` (`docs/producto/PORTFOLIO_TRACEABILITY.md`)
- **Insumos requeridos:** Disponibilidad real (roles objetivo Early Career / Intern / New Grad, ubicación Buenos Aires / remoto, canal preferido).
- **Descripción:** Como recruiter o hiring manager (`R01`/`R03`), quiero encontrar información clara sobre disponibilidad y mejor forma de contacto al final del recorrido, sin ver un duplicado vacío de los links del Hero, para saber cómo avanzar el proceso.
- **Criterios de aceptación:**
  - `CA-01`: Dado que el email y LinkedIn ya existen en `Hero` y `Footer`, cuando el evaluador llega a `#contact`, entonces encuentra valor adicional concreto: estado de disponibilidad para oportunidades Early Career, roles de interés, canal de contacto preferido y expectativa de respuesta.
  - `CA-02`: Dado que el portfolio es un sitio estático en GitHub Pages, cuando el evaluador interactúa con los accesos de contacto, entonces funcionan de forma nativa (enlaces directos o copia rápida de email) sin depender de un backend inexistente ni de botones rotos.

---

## Release 2 — Motor de proyectos y primeros tres casos profundos

### `US-R2-01` — Construir la sección `Projects` en la Home (vista resumida interactiva)
- **Actividad:** `A03` | **Tipo:** `[Nueva sección]` | **Tamaño:** `L` | **Prioridad:** Alta
- **Roles:** `R01`, `R02`, `R03` | **Features:** `F01`, `F02`
- **Secciones / archivos afectados:** `src/index.html` (`#projects`), `src/css/projects.css` (nuevo), `src/js/projects.js` (si requiere filtro ligero opcional)
- **Dependencias:** `US-R1-01`
- **Insumos requeridos:** URLs reales verificadas de GitHub y de despliegue/demo (cuando existan) para cada proyecto en alcance.
- **Descripción:** Como evaluador (`R01`/`R02`/`R03`), quiero ver todos los proyectos del candidato en el scroll de la Home en una versión resumida, clara y visualmente cuidada —diferenciando proyectos *flagship* de proyectos personales— con acceso inmediato a GitHub y al despliegue, y poder hacer clic para abrir la vista ampliada de cada uno.
- **Criterios de aceptación:**
  - `CA-01`: Dado que el evaluador recorre `#projects` en la Home, cuando visualiza el listado, entonces aparecen todos los proyectos en versión resumida diferenciando visualmente proyectos *flagship* (casos de estudio principales) de proyectos personales de backend, con etiqueta explícita de contexto (individual vs. equipo).
  - `CA-02`: Dado que un evaluador técnico quiere ir directo al código o demo sin abrir el caso completo, cuando inspecciona cualquier tarjeta resumida, entonces dispone de enlace directo a GitHub (y enlace a deploy/live demo si el proyecto está desplegado) sin bloquear el clic de apertura del caso de estudio.
  - `CA-03`: Dado que el evaluador quiere profundizar en un proyecto, cuando hace clic en la tarjeta o en su CTA de detalle, entonces navega de forma intuitiva a la página dedicada `projects/<slug>.html` correspondiente (y para proyectos cuyo detalle corresponda al Release 3, queda claramente indicado o protegido sin enlaces rotos `404`).

---

### `US-R2-02` — Diseñar e implementar la plantilla reutilizable `projects/<slug>.html`
- **Actividad:** `A03` | **Tipo:** `[Página de caso de estudio]` | **Tamaño:** `L` | **Prioridad:** Alta
- **Roles:** `R01`, `R02`, `R03` | **Features:** `F01`, `F02`, `F03`, `F04`, `F05`, `F06`
- **Secciones / archivos afectados:** `src/css/case-study.css` (nuevo), `src/projects/_template.html` o primera implementación base compartida
- **Dependencias:** `US-R2-01`
- **Insumos requeridos:** Sistema visual de `src/css/tokens.css` y `src/css/base.css`, estructura de caso de estudio alineada con `F01–F06`.
- **Descripción:** Como evaluador (`R01`/`R02`/`R03`), quiero que todas las vistas ampliadas de proyectos compartan una estructura predecible, navegable y compartible por URL, para inspeccionar problema, arquitectura, autoría, decisiones, pruebas, IA/SDD (cuando aplique), video, código y aprendizajes sin reaprender el formato en cada proyecto.
- **Criterios de aceptación:**
  - `CA-01`: Dado que un evaluador abre cualquier página `projects/<slug>.html`, cuando se carga la vista, entonces dispone de una URL propia compartible, botón claro de retorno a `index.html#projects` y barra de acciones con links redundantes a GitHub, despliegue/demo (si existe) y video (si existe).
  - `CA-02`: Dado que un caso de estudio cubre las features `F01` a `F06`, cuando el evaluador recorre la página, entonces encuentra bloques semánticos consistentes: Overview + Contexto, Problem, Architecture (diagrama o flujo técnico), Ownership Matrix (`F04`), Technical Deep Dive & Decisions (*Why / Decision / Trade-off / Result*), AI/SDD Process (`F03`, opcional según veracidad del proyecto), Testing & Debugging (`F05`) y Lessons Learned & Limitations (`F06`).
  - `CA-03`: Dado el sistema visual `shadcn` en modo oscuro (`.agents/skills/shadcn/SKILL.md`), cuando la plantilla se renderiza en desktop y mobile, entonces mantiene legibilidad óptima, jerarquía clara para bloques de código/diagramas y cumplimiento de contraste accesible WCAG 2.2 AA.

---

### `US-R2-06` — Publicar caso de estudio profundo: EasyEat (`SPEC-03B`, proyecto #1 de liderazgo SDD y backend multi-tenant)
- **Actividad:** `A03`, `A04` | **Tipo:** `[Página de caso de estudio]` | **Tamaño:** `L` | **Prioridad:** Alta
- **Roles:** `R01`, `R02`, `R03` | **Features:** `F01`, `F02`, `F03`, `F04`, `F05`, `F06`
- **Secciones / archivos afectados:** `src/projects/easyeat.html` (nuevo), assets de diagramas en `src/img/projects/easyeat/` (si aplica), tarjeta destacada #1 actualizada en `src/index.html#projects`
- **Dependencias:** `US-R2-02`
- **Insumos requeridos:** Datos verificados de `docs/producto/evidencia-y-reglas.md` (sección 3.1) + repositorio público `https://github.com/ValentinoCarmonaS/G12---GDSI` (`specs/001-*` a `specs/028-*`, `.specify/memory/constitution.md`, CI/JaCoCo, despliegue Docker/Render en `https://easyeat-frontend.onrender.com`) + detalle adicional provisto por Valentino al especificar `SPEC-03B`.
- **Descripción:** Como evaluador (`R01`/`R02`/`R03`), quiero examinar el caso de estudio profundo de **EasyEat** (plataforma gastronómica multi-tenant en Java 21 / Spring Boot / PostgreSQL desarrollada por un equipo de 6 personas durante 9 sprints bajo Scrum + SDD con 28 especificaciones en Spec Kit), para comprobar la capacidad de Valentino para liderar especificaciones, arquitectura backend, pruebas/CI y ejecución en equipo sin *vibe coding*.
- **Criterios de aceptación:**
  - `CA-01`: Dado que EasyEat fue un proyecto colaborativo de 6 personas (FIUBA GDSI, 9 sprints), cuando el evaluador consulta la Matriz de Autoría (`F04`), entonces distingue explícitamente el rol de liderazgo técnico/SDD de Valentino (autoría de las 28 especificaciones Spec Kit desde `specify` hasta `tasktoissues`, coordinación de asignación e implementación de sus propias specs) frente a las implementaciones ejecutadas por el resto del equipo.
  - `CA-02`: Dado que EasyEat constituye el caso más grande de práctica real de `F03` (SDD en equipo), cuando el evaluador recorre el bloque `AI/SDD Process`, entonces encuentra evidencia trazable del flujo Scrum + Spec Kit (`constitution.md`, 28 specs `001`–`028`, revisión y control humano) junto con decisiones reales de arquitectura multi-tenant, pagos/webhooks, KDS/mostrador y CI con gate JaCoCo `>= 80%` (`F05`).
  - `CA-03`: Dado el cierre del caso, cuando el evaluador inspecciona enlaces y `F06`, entonces dispone de links activos a GitHub (`https://github.com/ValentinoCarmonaS/G12---GDSI`) y Live Demo (si sigue activo en `https://easyeat-frontend.onrender.com`), además de limitaciones concretas y aprendizajes reales del trabajo en equipo.

---

### `US-R2-03` — Publicar caso de estudio profundo: RoomRTC
- **Actividad:** `A03` | **Tipo:** `[Página de caso de estudio]` | **Tamaño:** `L` | **Prioridad:** Alta
- **Roles:** `R02`, `R03` | **Features:** `F01`, `F02`, `F04`, `F05`, `F06`
- **Secciones / archivos afectados:** `src/projects/roomrtc.html` (nuevo), assets de diagramas en `src/img/projects/roomrtc/` (si aplica), tarjeta actualizada en `src/index.html#projects`
- **Dependencias:** `US-R2-02`
- **Insumos requeridos:** Datos verificados de `docs/producto/evidencia-y-reglas.md` (sección 3.2) + verificación directa del repositorio real de RoomRTC en GitHub (URL, commits, tests, posible video/demo).
- **Descripción:** Como evaluador técnico o hiring manager (`R02`/`R03`), quiero examinar el caso de estudio profundo de RoomRTC (Rust, SDP, STUN/ICE, concurrencia RTP y diagnóstico de deadlock), con una matriz estricta de autoría individual frente al equipo de 4 personas, para verificar profundidad real en sistemas y depuración.
- **Criterios de aceptación:**
  - `CA-01`: Dado que RoomRTC fue un proyecto grupal de 4 personas (FIUBA, 2025), cuando el evaluador consulta la Matriz de Autoría (`F04`), entonces distingue explícitamente qué implementó/propuso/diagnosticó Valentino (librería SDP desde cero, contribución STUN/ICE/RTP, arquitectura multi-hilo RTP, resolución de deadlock) y excluye expresamente lo que no fue contribución propia (WSS/TLS signaling, JWT routing, DTLS/SRTP, AES, HMAC-SHA1, replay protection).
  - `CA-02`: Dado el bloque de Debugging (`F05`), cuando el evaluador revisa el incidente de concurrencia, entonces puede seguir la secuencia completa: `Global Mutex en RtpSession -> bloqueo en lectura de red -> inanición del sender -> separación Arc<Mutex<RtpSender>> / Arc<Mutex<RtpReceiver>> -> envío/recepción concurrente restaurados`.
  - `CA-03`: Dado que en RoomRTC no se documentó un flujo formal SDD/IA, cuando se publica el caso, entonces no se incluye un bloque `F03` inventado y se incluyen los links verificables al repositorio (y video si existe) junto con limitaciones y aprendizajes reales (`F06`).

---

### `US-R2-04` — Publicar caso de estudio profundo: Este Portfolio (evidencia real `F03` SDD/IA)
- **Actividad:** `A04` | **Tipo:** `[Página de caso de estudio]` | **Tamaño:** `L` | **Prioridad:** Alta
- **Roles:** `R02`, `R03` | **Features:** `F01`, `F02`, `F03`, `F04`, `F06`
- **Secciones / archivos afectados:** `src/projects/engineering-portfolio.html` (nuevo), tarjeta en `src/index.html#projects`
- **Dependencias:** `US-R2-02`
- **Insumos requeridos:** Artefactos reales de este repositorio: `docs/producto/definicion-producto.md`, `docs/producto/usm-producto.md`, `docs/producto/backlog-producto.md`, `docs/producto/PORTFOLIO_TRACEABILITY.md`, historial de commits y decisiones de revisión humana.
- **Descripción:** Como Tech Lead, Especialista en IA o Hiring Manager (`R02`/`R03`), quiero inspeccionar un caso real donde el candidato haya aplicado Spec-Driven Development y desarrollo asistido por IA con supervisión humana (*human-in-the-loop*), para verificar que no hace *vibe coding* y que controla especificaciones, arquitectura y calidad.
- **Criterios de aceptación:**
  - `CA-01`: Dado que el evaluador abre `projects/engineering-portfolio.html`, cuando revisa el bloque `F03`, entonces puede recorrer evidencia trazable y real del ciclo completo: Lean Inception (`Product Vision`, `Personas`, `Features`) -> USM y Backlog de producto -> entrevista de diseño / especificaciones SDD -> implementación asistida -> validación humana de decisiones y correcciones.
  - `CA-02`: Dado que se quiere diferenciar uso maduro de IA frente a *vibe coding*, cuando el evaluador inspecciona el caso, entonces encuentra ejemplos concretos de errores o sobreingeniería detectados y corregidos por criterio humano (por ejemplo, reemplazar un plan inflado de 12 sprints/142 HUs por un USM ejecutable de 4 releases, y evitar afirmaciones sin respaldo).
  - `CA-03`: Dado que el proyecto es 100% individual y está desplegado en producción, cuando el evaluador revisa los enlaces y `F04`/`F06`, entonces dispone de links activos al repositorio de GitHub y a `https://valentinocarmonas.github.io/`, además de limitaciones reales y aprendizajes registrados.

---

### `US-R2-05` — Expandir `About` para enlazar pilares de ingeniería a casos de estudio
- **Actividad:** `A01` | **Tipo:** `[Expansión de existente]` | **Tamaño:** `S` | **Prioridad:** Alta
- **Roles:** `R01`, `R02`, `R03` | **Features:** `F01`, `F03`
- **Secciones / archivos afectados:** `src/index.html` (`#about`), `src/css/about.css`
- **Dependencias:** `US-R2-06`, `US-R2-03`, `US-R2-04`
- **Insumos requeridos:** URLs finales de los casos de estudio publicados en Release 2.
- **Descripción:** Como evaluador (`R01`/`R02`/`R03`), quiero poder hacer clic desde la evidencia mencionada en los pilares de `About` y en el bloque de IA/SDD para saltar directamente al caso de estudio correspondiente, para pasar de la filosofía a la prueba en un solo clic.
- **Criterios de aceptación:**
  - `CA-01`: Dado que `About` menciona RoomRTC en el pilar `03 Go Deep` y SDD/IA en su bloque metodológico, cuando el evaluador hace clic en esas referencias, entonces navega directamente a `projects/roomrtc.html`, `projects/easyeat.html` y `projects/engineering-portfolio.html`.
  - `CA-02`: Dado que los pilares `01 Understand` (PSA & PMTool) y `02 Design` (Balatro Clone) se completan en Release 3, cuando el evaluador interactúa con ellos en Release 2, entonces apuntan a su tarjeta en `#projects` (o quedan sin enlace roto hasta habilitar sus páginas en `US-R3-07`).

---

## Release 3 — Profundidad técnica completa y criterios de ingeniería ("cómo pienso")

### `US-R3-01` — Publicar caso de estudio profundo: PSA & PMTool
- **Actividad:** `A03` | **Tipo:** `[Página de caso de estudio]` | **Tamaño:** `M` | **Prioridad:** Alta
- **Roles:** `R01`, `R02`, `R03` | **Features:** `F01`, `F02`, `F04`, `F06`
- **Secciones / archivos afectados:** `src/projects/psa-pmtool.html` (nuevo), tarjeta actualizada en `src/index.html#projects`
- **Dependencias:** `US-R2-02`
- **Insumos requeridos:** Datos verificados de `docs/producto/evidencia-y-reglas.md` (sección 3.4) + verificación directa del repositorio y artefactos reales (SRS, C4, Domain Storytelling, API Spring Boot/PostgreSQL).
- **Descripción:** Como evaluador (`R01`/`R02`/`R03`), quiero explorar el caso de estudio de PSA & PMTool para comprobar cómo Valentino elicita requerimientos con stakeholders reales, modela el dominio y traduce requisitos en arquitectura C4 y backend Spring Boot + PostgreSQL.
- **Criterios de aceptación:**
  - `CA-01`: Dado el caso `projects/psa-pmtool.html`, cuando el evaluador lo recorre, entonces visualiza el recorrido completo: 6 sesiones formales con stakeholders (CEO, Finance, Operations, Support) -> Lean Inception / Personas / SRS / trazabilidad bidireccional -> Domain Storytelling + C4 -> implementación backend Spring Boot + PostgreSQL.
  - `CA-02`: Dado el principio `OWNERSHIP_FIRST`, cuando el evaluador lee la Matriz de Autoría (`F04`), entonces se describe la participación real en el equipo sin afirmar liderazgo exclusivo del proceso de requerimientos salvo que exista evidencia verificable.
  - `CA-03`: Dado el cierre del caso, cuando el evaluador consulta enlaces y `F06`, entonces dispone de acceso al repositorio/artefactos disponibles y a aprendizajes/limitaciones técnicas concretas.

---

### `US-R3-02` — Publicar caso de estudio profundo: Balatro Clone
- **Actividad:** `A03` | **Tipo:** `[Página de caso de estudio]` | **Tamaño:** `M` | **Prioridad:** Alta
- **Roles:** `R02`, `R03` | **Features:** `F01`, `F02`, `F04`, `F05`, `F06`
- **Secciones / archivos afectados:** `src/projects/balatro-clone.html` (nuevo), tarjeta actualizada en `src/index.html#projects`
- **Dependencias:** `US-R2-02`
- **Insumos requeridos:** Datos verificados de `docs/producto/evidencia-y-reglas.md` (sección 3.5) + verificación directa del repo en GitHub (commits, jerarquía `JokerStrategy`, JUnit 5, GitHub Actions CI, cobertura verificada).
- **Descripción:** Como evaluador técnico (`R02`/`R03`), quiero inspeccionar el caso de estudio de Balatro Clone (Java, POO, SOLID, patrones GoF, TDD/BDD y CI) para evaluar cómo el candidato aplica principios de diseño orientado a objetos y pruebas automatizadas en un equipo de 5 desarrolladores.
- **Criterios de aceptación:**
  - `CA-01`: Dado el caso `projects/balatro-clone.html`, cuando el evaluador revisa el bloque de diseño, entonces encuentra la justificación concreta de `JokerStrategy` (y Factory/Observer) explicando qué problema resuelve, qué *trade-off* implica y cómo respeta Open/Closed Principle.
  - `CA-02`: Dado el bloque de testing (`F05`), cuando el evaluador revisa calidad y automatización, entonces se muestra JUnit 5, TDD/BDD, cobertura solo donde está verificada y pipeline etiquetado estrictamente como **CI** (no CI/CD, ya que no hay despliegue continuo automatizado).
  - `CA-03`: Dado que el proyecto fue desarrollado en equipo de 5 personas en 4 iteraciones (5 semanas), cuando el evaluador lee `F04`, entonces distingue con precisión las responsabilidades individuales frente a las del equipo.

---

### `US-R3-03` — Publicar vistas ampliadas de los 4 proyectos personales de backend
- **Actividad:** `A03` | **Tipo:** `[Página de caso de estudio]` | **Tamaño:** `L` | **Prioridad:** Media
- **Roles:** `R02`, `R03` | **Features:** `F01`, `F02`, `F05`, `F06`
- **Secciones / archivos afectados:** `src/projects/balatro-web.html`, `src/projects/api-crud.html`, `src/projects/realtime-chat.html`, `src/projects/sokoban.html` (nuevos), tarjetas actualizadas en `src/index.html#projects`
- **Dependencias:** `US-R2-02`
- **Insumos requeridos:** Repositorios reales de GitHub de los 4 proyectos (endpoints, reportes reales de cobertura, Dockerfiles, links a deploy o video si existen).
- **Descripción:** Como evaluador técnico (`R02`/`R03`), quiero ampliar cualquiera de los proyectos personales de backend desde la Home para ver su arquitectura, contratos de API, seguridad, cobertura real de tests, decisiones técnicas y acceso directo a repo/demo/video.
- **Criterios de aceptación:**
  - `CA-01`: Dado que los 4 proyectos personales (Balatro Web, API-CRUD, Real-Time Chat, Sokoban) figuran en `#projects`, cuando el evaluador hace clic en cualquiera de ellos, entonces accede a su página dedicada con la plantilla consistente (en versión más concisa que los *flagship*, sin relleno).
  - `CA-02`: Dado que todos son proyectos individuales con métricas verificadas de testing, cuando el evaluador revisa `F05`, entonces encuentra las métricas exactas y verificables (JaCoCo 89% + OWASP Dependency-Check en Balatro Web; 98.64% statement / 93.75% branch en API-CRUD; 95% branch en Real-Time Chat; 90% pytest en Sokoban) sin adjetivos inflados como "exhaustive" o "production-grade".
  - `CA-03`: Dado que cada tarjeta resumida ya enlaza a GitHub/deploy, cuando el evaluador ingresa a la vista ampliada, entonces vuelve a encontrar los links a repo, deploy (si existe), video (si existe) y una reflexión honesta de limitaciones (`F06`).

---

### `US-R3-04` — Destilar modelos mentales y criterios de ingeniería desde `Archivos Granulares`
- **Actividad:** `A04` | **Tipo:** `[Infraestructura/Contenido]` | **Tamaño:** `M` | **Prioridad:** Alta
- **Roles:** `R02`, `R03` | **Features:** Modelos mentales ("cómo pienso"), `F03`
- **Secciones / archivos afectados:** `docs/producto/modelos-mentales-ingenieria.md` (documento interno de síntesis)
- **Dependencias:** Ninguna (puede prepararse en paralelo antes de `US-R3-05`)
- **Insumos requeridos:** Apuntes granulares técnicos provistos por Valentino en la sesión de `SPEC-08` + validación explícita de Valentino.
- **Descripción:** Como autor del portfolio, quiero destilar los ~550 KB de apuntes en tercera persona de `Archivos Granulares` en un núcleo breve de 8 a 12 principios propios en primera persona (sin explicar materias y filtrando contenido solo académico), para alimentar `Engineering Practices` y `Engineering Profile` con rigor y autenticidad.
- **Criterios de aceptación:**
  - `CA-01`: Dado que `Archivos Granulares` contiene cuatro ejes (Diseño/POO, Algoritmos/TDAs, Bases de Datos e Ingeniería de Software/SDD), cuando se produce `modelos-mentales-ingenieria.md`, entonces cada principio está formulado en primera persona como criterio accionable de ingeniería y nunca como resumen de materia.
  - `CA-02`: Dado que los principios deben respaldarse con hechos, cuando se revisa el documento destilado, entonces cada principio está mapeado a al menos un proyecto o práctica real donde Valentino lo aplicó, y se excluye contenido que no forma parte de su experiencia fuerte (como Go como stack principal).
  - `CA-03`: Dado que el documento representa el criterio personal de Valentino, antes de volcarlo al sitio cuenta con su revisión y aprobación explícita.

---

### `US-R3-05` — Construir la sección `Engineering Practices` (cómo pienso y trabajo)
- **Actividad:** `A04` | **Tipo:** `[Nueva sección]` | **Tamaño:** `M` | **Prioridad:** Alta
- **Roles:** `R02`, `R03` | **Features:** `F03`, `F05`, `F06`
- **Secciones / archivos afectados:** `src/index.html` (`#practices`), `src/css/practices.css` (nuevo)
- **Dependencias:** `US-R3-04`, `US-R2-06`, `US-R2-04`
- **Insumos requeridos:** `docs/producto/modelos-mentales-ingenieria.md` aprobado y casos de estudio publicados.
- **Descripción:** Como evaluador técnico o hiring manager (`R02`/`R03`), quiero comprender cómo piensa, diseña, prueba, colabora y utiliza IA Valentino en su flujo de trabajo diario, con cada principio enlazado a evidencia concreta en sus proyectos, para validar su criterio más allá de las herramientas que usa.
- **Criterios de aceptación:**
  - `CA-01`: Dado que el evaluador consulta `#practices`, cuando recorre la sección, entonces comprende cuatro ejes concretos: (1) criterio de diseño y datos (mantenibilidad, *trade-offs*, modelado desde el problema), (2) desarrollo potenciado por IA bajo SDD con *human-in-the-loop* (anti-*vibe coding*), (3) testing automatizado y pipelines de CI reales, y (4) colaboración mediante PRs, revisiones de código y *feedback*.
  - `CA-02`: Dado que ninguna afirmación debe quedar puramente declarativa, cuando el evaluador lee cada práctica o modelo mental, entonces cuenta con referencia directa o enlace al caso de estudio donde esa práctica está demostrada.
  - `CA-03`: Dado el criterio `NO_HYPE`, cuando se menciona automatización, entonces se usa "CI" (nunca "CI/CD" donde no haya despliegue continuo) y no se afirman prácticas inexistentes.

---

### `US-R3-06` — Construir la sección `Algorithms & Data Structures`
- **Actividad:** `A05` | **Tipo:** `[Nueva sección]` | **Tamaño:** `S` | **Prioridad:** Media
- **Roles:** `R02`, `R03` | **Features:** `F05` (evidencia verificable)
- **Secciones / archivos afectados:** `src/index.html` (`#algorithms`), `src/css/algorithms.css` (nuevo)
- **Dependencias:** `US-R3-02`, `US-R3-03`
- **Insumos requeridos:** Métricas reales de LeetCode (87 problemas: 46 Easy, 40 Medium, 1 Hard, percentil 76.7, link al perfil) y ejemplos aplicados en Balatro Clone (evaluación de manos) y Sokoban (DFS/backtracking, detección de ciclos).
- **Descripción:** Como evaluador técnico (`R02`/`R03`), quiero verificar los fundamentos algorítmicos y de estructuras de datos del candidato mediante evidencia concisa y aplicaciones en proyectos reales, sin convertir el portfolio en un feed de LeetCode.
- **Criterios de aceptación:**
  - `CA-01`: Dado que el evaluador consulta `#algorithms`, cuando revisa la evidencia, entonces visualiza de forma sobria los datos reales de LeetCode (87 problemas: 46 Easy, 40 Medium, 1 Hard, percentil 76.7) con enlace verificable al perfil.
  - `CA-02`: Dado que se busca demostrar aplicación práctica del razonamiento algorítmico, cuando el evaluador lee la sección, entonces ve cómo esos fundamentos (complejidad, invariantes, búsqueda de estados, estructuras de datos) se conectan con problemas resueltos en proyectos reales (como Balatro Clone y Sokoban).

---

### `US-R3-07` — Expandir `Engineering Profile` y `About` con enlaces cruzados a evidencia
- **Actividad:** `A02` | **Tipo:** `[Expansión de existente]` | **Tamaño:** `S` | **Prioridad:** Media
- **Roles:** `R01`, `R02`, `R03` | **Features:** `F01`, `F02`
- **Secciones / archivos afectados:** `src/index.html` (`#about`, `#profile`), `src/css/profile.css`
- **Dependencias:** `US-R3-01`, `US-R3-02`, `US-R3-03`, `US-R1-02`
- **Insumos requeridos:** URLs finales de todos los casos de estudio publicados.
- **Descripción:** Como evaluador técnico (`R02`), quiero poder saltar desde cada área clave de `Engineering Profile` y desde los 3 pilares de `About` directamente a los proyectos que demuestran esa capacidad, para verificar cada competencia declarada en menos de dos clics.
- **Criterios de aceptación:**
  - `CA-01`: Dado que los 3 pilares de `About` mencionan `PSA & PMTool`, `Balatro Clone` y `RoomRTC`, cuando el evaluador hace clic en cualquiera de ellos, entonces navega a su caso de estudio dedicado (`projects/psa-pmtool.html`, `projects/balatro-clone.html`, `projects/roomrtc.html`).
  - `CA-02`: Dado que `Engineering Profile` declara dominios técnicos prácticos (Backend, Databases, Systems, Software Engineering & SDD), cuando el evaluador los consulta, entonces cada bloque enlaza a los casos de estudio concretos que lo respaldan.

---

## Release 4 — Navegación global, trazabilidad y pulido de producción

### `US-R4-01` — Implementar `Global Nav` y ajustar `Hero` (`DEP-01` y `DEP-04`)
- **Actividad:** `A06` | **Tipo:** `[Nueva sección]` + `[Expansión de existente]` | **Tamaño:** `M` | **Prioridad:** Alta
- **Roles:** `R01`, `R02`, `R03` | **Features:** Resolución de `DEP-01` y `DEP-04`
- **Secciones / archivos afectados:** `src/index.html`, `src/projects/*.html`, `src/css/nav.css` (nuevo), `src/css/hero.css`, `src/js/nav.js` (nuevo)
- **Dependencias:** Todas las secciones de la Home existentes (`R1`–`R3`), `DEP-01` y `DEP-04` en `PORTFOLIO_TRACEABILITY.md`
- **Insumos requeridos:** Lista definitiva de anclas de secciones (`#about`, `#profile`, `#projects`, `#practices`, `#algorithms`, `#education`, `#contact`).
- **Descripción:** Como evaluador con poco tiempo (`R01`/`R02`/`R03`), quiero una barra de navegación discreta y accesible para saltar directamente a la sección que me interesa —tanto desde la Home como al volver desde un caso de estudio— sin romper el encuadre visual del `Hero`.
- **Criterios de aceptación:**
  - `CA-01`: Dado que se agrega una navegación fija/sticky, cuando se renderiza `#hero` en desktop y mobile, entonces el `padding-block-start` del `Hero` y el `z-index` de la nav (`>= 10`) evitan cualquier solapamiento de contenido (resolviendo `DEP-01`).
  - `CA-02`: Dado el *scroll indicator* del `Hero` registrado en `DEP-04`, cuando existe la navegación hacia `#about`, entonces el comportamiento de desplazamiento y el menú en mobile son completamente accesibles por teclado (ARIA y estados de foco visibles).
  - `CA-03`: Dado que un evaluador está leyendo `projects/<slug>.html`, cuando usa la navegación superior, entonces puede regresar a la Home o saltar a `#projects` / `#contact` sin perder contexto.

---

### `US-R4-02` — Generar `og:image` y auditar metadatos sociales (`MIS-03`)
- **Actividad:** `A06` | **Tipo:** `[Infraestructura/QA]` | **Tamaño:** `S` | **Prioridad:** Media
- **Roles:** `R01`, `R03` | **Features:** Resolución de `MIS-03`
- **Secciones / archivos afectados:** `src/img/og-preview.png` (nuevo), `src/index.html`, `src/projects/*.html`
- **Dependencias:** `US-R1-01`, `MIS-03`
- **Insumos requeridos:** Captura o composición editorial `1200 x 630 px` alineada a la paleta `#0b0b0d` / `#c9a96e` / `#f0ede8`.
- **Descripción:** Como recruiter o hiring manager que comparte el portfolio por LinkedIn, Slack o WhatsApp (`R01`/`R03`), quiero que la vista previa del enlace muestre una imagen editorial nítida y coherente con el posicionamiento actual, para transmitir profesionalismo desde antes del clic.
- **Criterios de aceptación:**
  - `CA-01`: Dado el meta tag `og:image` en `index.html`, cuando se verifica `img/og-preview.png`, entonces el archivo existe en el repositorio desplegado con dimensiones `1200 x 630 px` y refleja el posicionamiento actualizado.
  - `CA-02`: Dado que existen páginas dedicadas `projects/<slug>.html`, cuando se revisan sus `<head>`, entonces cada una tiene `<title>`, `meta description` y metadatos Open Graph específicos del proyecto.

---

### `US-R4-03` — Cerrar estado de `Footer` y actualizar `PORTFOLIO_TRACEABILITY.md`
- **Actividad:** `A06` | **Tipo:** `[Expansión de existente]` | **Tamaño:** `S` | **Prioridad:** Media
- **Roles:** `R01`, `R02`, `R03` | **Features:** Cierre documental y operativo
- **Secciones / archivos afectados:** `src/index.html` (`#footer`), `docs/producto/PORTFOLIO_TRACEABILITY.md`
- **Dependencias:** `US-R4-01`, `US-R4-02`
- **Insumos requeridos:** Registro de decisiones tomadas durante `R1` a `R4`.
- **Descripción:** Como propietario del portfolio, quiero retirar los indicadores de "en desarrollo" del `Footer` y dejar `PORTFOLIO_TRACEABILITY.md` sincronizado con el estado final de todas las secciones, para que el sitio en producción y la documentación interna coincidan al 100%.
- **Criterios de aceptación:**
  - `CA-01`: Dado que todas las secciones del MVP están desplegadas, cuando el evaluador llega al `#footer`, entonces ya no figura el bloque de secciones "In Development" y el mapa de navegación del footer apunta a secciones activas.
  - `CA-02`: Dado que se cerraron `DEP-01`, `DEP-03`, `DEP-04`, `MIS-01` y `MIS-03`, cuando se consulta `docs/producto/PORTFOLIO_TRACEABILITY.md`, entonces todos los ítems figuran como `RESUELTO` y las decisiones de diseño de las nuevas secciones están documentadas.

---

### `US-R4-04` — Ejecutar QA integral y auditoría de cumplimiento del MVP
- **Actividad:** `A06` | **Tipo:** `[Infraestructura/QA]` | **Tamaño:** `M` | **Prioridad:** Alta
- **Roles:** `R01`, `R02`, `R03` | **Features:** Verificación integral `F01`–`F06`
- **Secciones / archivos afectados:** Todo el sitio (`src/index.html`, `src/projects/*.html`, `src/css/*`, `src/js/*`)
- **Dependencias:** `US-R4-01`, `US-R4-02`, `US-R4-03`
- **Insumos requeridos:** Checklist contra `Product Vision`, `Es / No Es / Hace / No Hace`, `Features` y reglas de integridad.
- **Descripción:** Como ingeniero responsable del lanzamiento, quiero ejecutar una auditoría técnica, visual y editorial completa antes de declarar terminado el MVP, para garantizar que ningún enlace esté roto, el diseño responda en todos los viewports y toda afirmación tenga evidencia verificable.
- **Criterios de aceptación:**
  - `CA-01`: Dado el sitio completo desplegado o servido localmente, cuando se prueban todos los enlaces internos y externos (GitHub, LinkedIn, Email, CV, despliegues, videos, casos de estudio), entonces el 100% responde sin errores `404` ni errores en la consola del navegador.
  - `CA-02`: Dado un recorrido en viewports mobile, tablet, desktop estándar y ultrawide, cuando se verifica el layout, entonces no existe overflow horizontal, los textos mantienen contraste legible y toda interacción funciona por teclado.
  - `CA-03`: Dado el criterio editorial `NEVER SACRIFICE TRUTH FOR IMPRESSIVENESS`, cuando se audita el texto final frente a `Product Vision` y `Es / No Es / Hace / No Hace`, entonces no existe ninguna métrica inventada, ningún título académico/certificación falsa, ningún adjetivo *hype* sin respaldo ni atribución individual de trabajo grupal.

---

## Matriz de cobertura e integridad

### Cobertura de features de Lean Inception (`F01` a `F06`)

| Feature | Historias que la implementan | Cobertura |
|---|---|---|
| `F01` Casos de estudio integrales | `US-R2-01`, `US-R2-02`, `US-R2-06`, `US-R2-03`, `US-R2-04`, `US-R2-05`, `US-R3-01`, `US-R3-02`, `US-R3-03`, `US-R3-07` | 100% |
| `F02` Repositorios verificables | `US-R1-02`, `US-R2-01`, `US-R2-02`, `US-R2-06`, `US-R2-03`, `US-R2-04`, `US-R3-01`, `US-R3-02`, `US-R3-03`, `US-R3-07` | 100% |
| `F03` Registro de desarrollo asistido por IA (SDD) | `US-R1-01`, `US-R2-02`, `US-R2-06`, `US-R2-04`, `US-R2-05`, `US-R3-04`, `US-R3-05` | 100% (solo donde fue real) |
| `F04` Matriz de autoría | `US-R2-02`, `US-R2-06`, `US-R2-03`, `US-R2-04`, `US-R3-01`, `US-R3-02` | 100% |
| `F05` Evidencia de pruebas y depuración | `US-R2-02`, `US-R2-06`, `US-R2-03`, `US-R3-02`, `US-R3-03`, `US-R3-05`, `US-R3-06` | 100% |
| `F06` Bitácora de aprendizaje y limitaciones | `US-R2-02`, `US-R2-06`, `US-R2-03`, `US-R2-04`, `US-R3-01`, `US-R3-02`, `US-R3-03`, `US-R3-05` | 100% |

### Cierre de dependencias de `PORTFOLIO_TRACEABILITY.md`

| Ítem | Estado inicial (06/12/2026) | Historia que lo resuelve |
|---|---|---|
| `DEP-01` Navigation / Hero padding y `z-index` | `EN_ESPERA` | `US-R4-01` |
| `DEP-02` About / Engineering Identity | `RESUELTO` (se expande con enlaces) | `US-R1-01`, `US-R2-05`, `US-R3-07` |
| `DEP-03` Contact sin duplicar Hero | `EN_ESPERA` | `US-R1-04` |
| `DEP-04` Scroll indicator hacia `#about` | `EN_ESPERA` | `US-R4-01` |
| `MIS-01` Sincronización CV en `index.html` | Desalineado en código | `US-R1-01` |
| `MIS-03` `og:image` (`1200 x 630 px`) | `PENDIENTE` | `US-R4-02` |
