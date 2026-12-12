# PORTFOLIO_TRACEABILITY.md

**Documento:** Trazabilidad de dependencias e informacion faltante
**Scope actual:** HERO (Section 01) · ABOUT (Section 02) · ENGINEERING PROFILE (Section 03) · EDUCATION (Section 07) · CONTACT (Section 08) · FOOTER
**Ultima actualizacion:** 2026-12-12

---

## CONVENCIONES

| Simbolo | Significado |
|---------|-------------|
| RESUELTO | Resuelto |
| CRITICO  | Pendiente -- bloquea funcionalidad |
| PENDIENTE | Pendiente -- no bloquea, pero debe resolverse |
| OPCIONAL | Pendiente -- opcional / mejora futura |
| EN_ESPERA | Pendiente -- depende de que se construya otra seccion |

---

## 1. DEPENDENCIAS ENTRE SECCIONES

Detectadas durante el desarrollo del Hero. No implementar automaticamente -- registrar y resolver en la iteracion correspondiente.

---

### DEP-01 -- NAVIGATION / HEADER

**Estado:** EN_ESPERA -- se resuelve al construir la navegacion global

**Detalle:**
Si se agrega una barra de navegacion global (nav fijo o sticky), debe evaluarse si el Hero tiene suficiente padding-top para que el contenido no quede oculto debajo de la nav.

**Dato actual (2026-09-12):**
El padding-top del Hero fue eliminado (0). Padding-block actual: 0 arriba / var(--space-20) abajo.
Tambien se elimino min-height: 100dvh para evitar espacio muerto en pantallas ultrawide.

**Accion requerida cuando se construya la nav:**
- Agregar padding-block-start al Hero igual a la altura del nav (o usar calc() si la nav es variable).
- Si la nav es position: fixed o sticky y transparent sobre el Hero, el z-index del Hero__grid es 1 -- la nav debe tener z-index: 10 o superior.
- Si se quiere recuperar el efecto "Hero ocupa exactamente una pantalla", considerar reintroducir min-height: 100svh con un cap para ultrawide (ej: max-height: 60rem).

**Archivo afectado:** css/hero.css -> selector .hero

---

### DEP-02 -- ABOUT / ENGINEERING IDENTITY

**Estado:** RESUELTO -- seccion About construida y realineada a `SPEC-01` (2026-12-07)

**Implementacion:**
La seccion About amplia el statement del Hero sin repetirlo.
- Hero statement: "Building backend systems with a focus on software design, databases, systems engineering, and AI-assisted development under Spec-Driven Development (SDD)." (sintesis de una linea)
- About: desarrolla el enfoque de diseno y runtime (sistemas, protocolos, concurrencia, estado), filosofia de ingenieria (Understand / Design / Go Deep), practica aplicada y foco tecnico bajo supervision humana (`.about__practice`) y motto familiar.

**Componentes implementados:**
- Media + Intro: grid 55/45 (imagen izq / texto der) con `about-identity.png` y marco `1px` + `--radius-md` (`6px`)
- Tres pilares de ingenieria: 01 Understand · 02 Design · 03 Go Deep (sin links a casos no publicados ni atribucion retroactiva de SDD)
- Practica aplicada y foco tecnico (`.about__practice`, `Applied Practice & Technical Focus`): SDD y flujos de AI agentica aplicados diariamente bajo supervision humana + lista de 7 focos tecnicos (`Software Design`, `Systems`, `Protocols`, `Concurrency`, `State`, `Agentic AI`, `Spec-Driven Development (SDD)`). Se elimino por completo `.about__interests*` y cualquier phrasing exploratorio.
- Motto: "Sicvt Lvcifer Lvcet in Avrora ita est gens Carmona" (`role="note"`)

**Archivos afectados:** `index.html` (`#about`), `css/about.css`

---

### DEP-03 -- CONTACT

**Estado:** RESUELTO -- seccion Contact construida en `SPEC-02` (2026-12-08)

**Implementacion:**
La seccion Contact agrega valor diferencial concreto sin duplicar los CTAs del Hero:
- Bloque izquierdo (`<dl>`): disponibilidad Early Career, roles objetivo (`Intern`, `Junior / Entry-Level`, `New Grad` en Backend / SWE / AI-assisted SDD), ubicacion y modalidad (`Buenos Aires, Argentina · UTC-3`; remoto LATAM/internacional e hibrido/presencial en Buenos Aires), canal preferido (`Email` formal / `LinkedIn` contacto rapido) y tiempo de respuesta esperado (`24 a 48 horas habiles`).
- Panel derecho (controles estaticos nativos): direccion visible `valencarmoon@gmail.com`, boton progresivo `Copy email` (`js/contact.js` con `navigator.clipboard.writeText`, estado `aria-live="polite"`, auto-reset de `~2.5s` y fallback persistente de copia manual sin `document.execCommand`), enlace directo `Send Email` (`mailto:valencarmoon@gmail.com`) y enlace a `LinkedIn`.
- Exclusiones explicitas: sin formularios de contacto ni Formspree, sin numero telefonico personal, y sin duplicar enlaces a GitHub ni botones `Download CV`.

**Archivos afectados:** `index.html` (`#contact`), `css/contact.css`, `js/contact.js`

---

### DEP-04 -- FOOTER / SCROLL INDICATOR

**Estado:** EN_ESPERA -- reservado para `US-R4-01` (navegacion y transicion entre secciones)

**Detalle:**
Nota factual (`2026-12-07`): el elemento `.hero__scroll` no existe actualmente en `index.html` ni en `css/hero.css`. Si en `US-R4-01` se incorpora un indicador de scroll interactivo hacia la siguiente seccion (`#about`), debe implementarse como anchor link accesible hacia un ID existente.

**Accion requerida cuando se implemente (`US-R4-01`):**
Agregar el anchor correspondiente apuntando a `#about` (que ya cuenta con `id="about"` en `index.html`):

  <a class="hero__scroll" href="#about" aria-label="Scroll to About section">

**Archivo afectado:** Ninguno por ahora (`index.html` y `css/hero.css` cuando se implemente `US-R4-01`).

---

## 2. INFORMACION FALTANTE

---

### MIS-01 -- CV PDF en repositorio

**Clasificacion original:** CRITICO
**Estado:** RESUELTO (`SPEC-01`, 2026-12-07)

**Detalle:**
El portfolio mantiene un unico documento de CV verificado en el repositorio (`docs/valentino_carmona_cv.pdf`), sin variantes separadas `_en`/`_es` ni selectores desplegables.

**Resolucion:**
Ambos botones `Download CV` (`.hero__cv-btn` en `#hero` y `.footer__cv-btn` en `#footer`) apuntan directamente a `docs/valentino_carmona_cv.pdf` con `aria-label="Download CV (PDF)"` y atributo `download`, garantizando descarga directa HTTP `200` sin dropdowns ni archivos faltantes.

---

### MIS-02 -- URL de produccion del portfolio

**Clasificacion original:** IMPORTANTE
**Estado:** RESUELTO

**Detalle:**
URL necesaria para el meta tag og:url.

**Resolucion:** URL confirmada -> https://valentinocarmonas.github.io/
Implementada en index.html:

  <meta property="og:url" content="https://valentinocarmonas.github.io/" />

Repositorio: ValentinoCarmonaS/ValentinoCarmonaS.github.io
Pages source: main / root

---

### MIS-03 -- og:image (social preview)

**Clasificacion original:** OPCIONAL
**Estado:** PENDIENTE -- no bloquea el portfolio

**Que es:**
og:image es la imagen que aparece como preview cuando alguien comparte la URL del portfolio en LinkedIn, Twitter/X, WhatsApp o Slack. Dimensiones estandar: 1200 x 630 px.

**Por que importa:**
Cuando un recruiter comparte el portfolio en Slack o LinkedIn, la preview es lo primero que ven sus colegas. Una imagen disenada aumenta la probabilidad de click.

**Opciones para generarla:**
- Captura de pantalla del Hero en 1200x630 exportada como PNG.
- Diseno editorial con nombre + especialidad + fondo negro/gold.
- Generar con herramienta de imagen en sesion de trabajo.

**Accion requerida cuando se decida implementar:**
1. Crear og-preview.png en Portfolio/img/
2. El meta tag ya existe en index.html:
   <meta property="og:image" content="https://valentinocarmonas.github.io/img/og-preview.png" />

**Archivo afectado:** img/og-preview.png (crear). El meta tag ya esta implementado.

---

### MIS-04 -- Boton Email -- comportamiento esperado

**Clasificacion:** ACLARACION (no era dato faltante, era expectativa)
**Estado:** RESUELTO -- comportamiento correcto, no requiere accion

**Detalle:**
El link mailto:valencarmoon@gmail.com abre el cliente de correo predeterminado del sistema con un nuevo email ya dirigido a Valentino.

Si en un sistema no hay ningun cliente de correo configurado como predeterminado, el link no produce efecto visible. Esto es comportamiento estandar de mailto: en todos los navegadores -- no es un bug.

---

## 3. REGISTRO DE DECISIONES DE DISENO

### HERO (Section 01)

| Decision | Valor elegido | Alternativas descartadas |
|----------|---------------|--------------------------|
| Layout | Fixed-width grid 1200px centrado (.page), 2 columnas 55/45 texto+foto | Full-bleed, foto absoluta escapando el contenedor |
| Foto | In-flow, columna derecha 45fr, gradient mask izq+inferior | Absoluta mitad derecha, foto oculta |
| Acento | Structural gold rule (linea separadora) #c9a96e | Gradient headline, Ambient glow |
| Statement | "Building backend systems with a focus on software design, databases, systems engineering, and AI-assisted development under Spec-Driven Development (SDD)." | Version anterior sin AI-assisted SDD |
| Kicker | "Backend Software Engineering · AI-Assisted SDD" | Kicker previo sin SDD |
| CTA block | 3 icon links + 1 primary button (CV), radios `--radius-sm` (`4px`), targets `>= 24x24px` desktop y `>= 44x44px` mobile | Solo GitHub+CV, 4 links planos |
| Descarga de CV | Descarga directa de archivo unico `docs/valentino_carmona_cv.pdf` (`aria-label="Download CV (PDF)"`, `download`) | Dropdown bilingue (`_en`/`_es`) con archivos inexistentes |
| Animacion de entrada | Staggered fade-up, 90ms stagger, `700ms`, ease-out-expo, single-delay con doble `requestAnimationFrame` en `js/hero.js` | Doble delay accidental (`setTimeout` + `transitionDelay`), sin animacion |
| Semantica y contraste | `<main id="main-content">` envolviendo `#hero` y `#about`; `.hero__credential` en `var(--color-text-secondary)` (`5.76:1`, WCAG 2.2 AA) | `.hero__credential` en `--color-text-tertiary` (`2.25:1`) |
| Background | Grain noise SVG sobre #0b0b0d | Solo color plano, codigo decorativo |
| Idioma | English only | Ingles + espanol con toggle |
| Foto en mobile | Oculta | Reducida o visible |
| min-height Hero | Eliminado (content-height) | 100dvh (generaba espacio muerto en ultrawide) |
| padding-top Hero | 0 (no hay nav todavia) | 6rem reservado para nav futura |

### ABOUT (Section 02)

| Decision | Valor elegido | Alternativas descartadas |
|----------|---------------|--------------------------|
| Layout | Fixed-width 1200px (.page), columna unica de contenido | Grid con sidebar de indice como el Hero |
| Media + Intro | Grid 55/45 (imagen izq / texto der), `border: 1px solid var(--rule-color)` y `--radius-md` (`6px`) | `outline`, sin marco en mobile |
| Heading | "Hello!" en `var(--font-sans)` (`Geist`, upright) | "Engineering Identity", `EB Garamond` italic |
| Pilares | 3 articulos: Understand / Design / Go Deep, grid 3 columnas, sin links a casos no publicados ni atribucion retroactiva de SDD | Lista, tabs, acordeon |
| Practica aplicada | Sub-bloque `.about__practice` (`Applied Practice & Technical Focus`) con SDD/AI bajo supervision humana y 7 focos tecnicos | Seccion independiente `Interests` o phrasing exploratorio |
| Contraste y semantica | `.about__pillar-evidence` y `.about__motto-text` en `var(--color-text-secondary)` (`5.76:1`, WCAG 2.2 AA); `role="note"` en `.about__motto` | `--color-text-tertiary` (`2.25:1`) |
| Separador de secciones | Regla gold clamp(3rem, 8vw, 5rem) | Sin separador, borde completo |
| Foto About | about-identity.png, 16:9, masked 4 bordes, brightness reducida | Sin imagen, ilustracion geometrica |
| Idioma | English only | Bilingue |

### ENGINEERING PROFILE (Section 03)

| Decision | Valor elegido | Alternativas descartadas |
|----------|---------------|--------------------------|
| Arquitectura visual | Backend Layer-Cake Bento de 2 capas: Layer 01 `Core Backend` (`Backend & APIs` crown full-width con borde izquierdo dorado + `Databases` y `Languages` en par 50/50) y Layer 02 `Supporting Depth` (3 columnas: `Systems & Networking`, `Software Engineering & SDD`, `Tooling & Testing`) | Grilla uniforme de 6 cards sin jerarquia de posicionamiento, barras de porcentaje o ratings |
| Inventario curado | Tecnologias verificadas de alta senal (`FR-002`, incluyendo `Spec Kit`), omitiendo relleno de baja senal (`HTTP/HTTPS`, `Postman`, `Codecov`, `Cucumber`, `Lean Inception`) y cero links o citas prematuras a proyectos | Listado exhaustivo sin curacion, enlaces prematuros antes de `US-R3-07` |
| Separacion de niveles | Separacion visual (no solo por color) y textual en `Databases` y `Languages` mediante sub-headings `<h5 id="...">`, columnas con divisor y tags solidos (`Project Experience`, `12.19:1`) vs. tags transparentes con borde punteado (`Academic Familiarity`, `5.52:1`) | Diferenciacion solo por color o mezcla de experiencia practica y academica |
| Criterio aplicado | Una oracion concisa de criterio tecnico aplicado por dominio (`FR-004`) | Adjetivos sin respaldo o listas de tareas |
| Vista tecnica extendida | Diferida a **Release 3 / `SPEC-08`** (`Documentation UI with Persistent Sidebar Navigation` para casos de estudio profundos y navegacion documental) | Incorporar sidebar documental dentro del scroll principal de Release R1 |

### EDUCATION (Section 07)

| Decision | Valor elegido | Alternativas descartadas |
|----------|---------------|--------------------------|
| Layout | Grid asimetrico `60fr / 40fr` con dos paneles elevados (`--color-bg-raised`, `6px`): formacion academica a la izquierda e idiomas a la derecha | Columna unica extensa, grilla simetrica |
| Transparencia academica | `Computer Engineering` en `FIUBA / UBA` (`Faculty of Engineering, University of Buenos Aires`), estado explicito `2022 – Present · In progress`, sintesis de 5 pilares (`Software Design`, `Algorithms & Data Structures (ADTs)`, `Databases`, `Systems`, `Software Engineering`) sin listado de materias ni metricas de LeetCode | Porcentaje de avance, reclamos de graduacion, lista exhaustiva de asignaturas |
| Transparencia idiomatica | `Spanish (Native)` y uso observable de `English` (lectura/audiovisual sin subtitulos, programacion y documentacion diaria, comunicacion funcional en practica, aclarando ausencia de examen oficial) | Niveles CEFR (`B2`/`C1`) o certificaciones no rendidas |

### CONTACT (Section 08)

| Decision | Valor elegido | Alternativas descartadas |
|----------|---------------|--------------------------|
| Layout | Grid asimetrico `58fr / 42fr`: brief de disponibilidad y logistica (`<dl>`) a la izquierda y panel de canales directos (`--color-bg-raised`, `6px`) a la derecha | Duplicacion simple de iconos del Hero, formulario de contacto |
| Controles estaticos | Email visible `valencarmoon@gmail.com`, boton progresivo `Copy email` (`hidden` sin JS, revelado por `js/contact.js`, `navigator.clipboard.writeText`, `~2.5s` auto-reset, fallback manual persistente sin `execCommand`), `Send Email` (`mailto:`) y `LinkedIn` | Formspree / backend de formularios, `document.execCommand`, numero telefonico, duplicar GitHub o `Download CV` |
| Accesibilidad | Targets `>= 44px`, `aria-live="polite"` en `#contact-copy-status`, borde por defecto `>= 5.76:1` (WCAG 1.4.11) y soporte completo por teclado (`Enter`/`Space`) | Feedback solo visual o targets menores a `44px` |

### FOOTER

| Decision | Valor elegido | Alternativas descartadas |
|----------|---------------|--------------------------|
| Portfolio Status | 8 secciones USM exactas como indicadores de solo lectura (`0` links): 5 `Currently Available` (`Hero`, `About / Engineering Identity`, `Engineering Profile`, `Education`, `Contact`) y 3 `In Development` (`Projects`, `Engineering Practices`, `Algorithms & Data Structures`) | Estado previo `2/6`, `Selected Projects`, `Personal Backend Projects`, `Interests`, items clickeables |
| Posicionamiento | `.footer__discipline` alineado 1:1 con Hero (`Backend Software Engineering · AI-Assisted SDD`) | Disciplina previa sin SDD |
| Semantica | `#footer-status-heading` promovido a `<h2>` y titulos de grupo a `<h3>`; fallback estatico `#footer-year` en `2026` | `<p>` para titulos de seccion |
| Contraste y UI | `.footer__status-item--available` en `var(--color-text-primary)` (`16.84:1`); `--dev`, ubicacion, motto, copyright (sin `opacity: 0.6`) y borde por defecto de `.footer__cv-btn` en `var(--color-text-secondary)` (`5.76:1`, WCAG 2.2 AA 1.4.11); radios `--radius-sm` (`4px`); targets `>= 24x24px` desktop y `>= 44x44px` mobile | `--color-text-tertiary` (`2.25:1`), `opacity: 0.6` |
| Descarga de CV | `.footer__cv-btn` con `href="docs/valentino_carmona_cv.pdf"`, `aria-label="Download CV (PDF)"` y `download` | Dropdown bilingue o etiqueta ambigua |

### SISTEMA VISUAL GLOBAL (Decision 2026-12-06)

| Decision | Valor elegido | Alternativas descartadas |
|----------|---------------|--------------------------|
| Sistema de componentes | `shadcn` dark developer-first (`.agents/skills/shadcn/SKILL.md`) en Vanilla CSS modular | `Pure` (no descargable), `Sleek`, `Power`, Tailwind CSS |
| Paleta y superficies | Mantener tokens oscuros + acento dorado en `css/tokens.css` (`#0b0b0d`, `#111115`, `#2a2a32`, `#f0ede8`, `#c9a96e`); `--color-text-tertiary` restringido a uso decorativo | Modo claro `#FFFFFF` por defecto de `shadcn` |
| Tipografia | 100% `Geist` (headings, cuerpo y UI, upright) + `DM Mono` (codigo, etiquetas, metricas) | Mantener serif `EB Garamond` en headings, usar `Fira Code` |
| Geometria y elevacion | Radios `6px` (`--radius-md`) en cards/paneles y `4px` (`--radius-sm`) en botones/badges, bordes `1px` sin sombras difusas | Bordes `0px-2px` planos, tarjetas `12px` con sombras |
| Tokens semanticos de estado | Incorporados en `css/tokens.css` en tonos oscuros sobrios verificados WCAG 2.2 AA (`>= 4.5:1` sobre `base`/`raised`/`muted`): `--color-status-success` (`#5fa87a`), `--color-status-warning` (`#d99b43`), `--color-status-danger` (`#e07575`) y variantes `-dim` | Colores saturados de modo claro (`#16A34A`, `#D97706`, `#DC2626`) |
| Gobierno de skill y versionado `.agents` | `.agents/skills/shadcn/SKILL.md` refactorizada in-place como guia operativa del portfolio (eliminando `DESIGN.md` duplicado); `.agents/skills/` y `.agents/rules/` versionados en Git como evidencia `F03`, ignorando `.agents/mcp_config.json` y `.agents/skills/impeccable/scripts/bin/` | Plantilla generica `typeui.sh` en modo claro, versionar binario `.exe` de 14.7 MB o mantener `.agents/` completamente ignorada |

**Migracion `SPEC-01` (`US-R1-01`) -- COMPLETADA (2026-12-07):**
- [x] Retirado `EB Garamond` (`--font-editorial`) de `index.html`, `css/tokens.css` y `css/base.css`, pasando `h1`–`h6` a `var(--font-sans)` (`Geist`, upright).
- [x] Agregados tokens `--radius-sm: 4px` y `--radius-md: 6px` en `css/tokens.css` y aplicados en `css/base.css`, `css/hero.css`, `css/about.css` y `css/footer.css`.
- [x] Remediado contraste WCAG 2.2 AA (`>= 5.76:1` en texto y borde por defecto de `.footer__cv-btn`), landmarks semanticos (`<main>`, `<h2>`/`<h3>`), targets de interaccion y animacion single-delay en `js/hero.js`.

**Alineamiento de skill `shadcn` y tokens de estado -- COMPLETADO (2026-12-12):**
- [x] Agregados tokens semanticos `--color-status-success`, `--color-status-warning`, `--color-status-danger` y variantes `-dim` en `css/tokens.css` (WCAG 2.2 AA `>= 4.72:1` en las tres superficies).
- [x] Reescrita `.agents/skills/shadcn/SKILL.md` en ingles tecnico con fundamentos reales, patrones de componentes (`SPEC-03`–`SPEC-11`), reglas WCAG 2.2 AA, anti-patrones y QA checklist; eliminada `.agents/skills/shadcn/DESIGN.md`.
- [x] Actualizado `.gitignore` para versionar `.agents/skills/` y `.agents/rules/` excluyendo `.agents/mcp_config.json` y `.agents/skills/impeccable/scripts/bin/`.

### ARQUITECTURA DE REPOSITORIO Y DESPLIEGUE (Decision 2026-12-12)

| Decision | Valor elegido | Alternativas descartadas |
|----------|---------------|--------------------------|
| Segregacion de codigo fuente | Todo el codigo del sitio aislado en `src/` (`src/index.html`, `src/.nojekyll`, `src/css/`, `src/js/`, `src/img/`, `src/assets/`, futuro `src/projects/`) | Mantener archivos del sitio mezclados en la raiz con `.specify/`, `specs/`, `.agents/` y `docs/producto/` |
| Ubicacion del CV publico | `src/assets/valentino_carmona_cv.pdf` (enlaces actualizados en `src/index.html` a `assets/valentino_carmona_cv.pdf`), dejando `docs/` 100% para documentacion | Mantener el PDF en `docs/` (fuera del artefacto desplegado) o duplicar `src/docs/` |
| Despliegue en GitHub Pages | Workflow estatico `.github/workflows/deploy-pages.yml` (`actions/upload-pages-artifact` con `path: src` + `actions/deploy-pages`), sin paso de build ni dependencias; enmienda constitucional `1.0.0 -> 1.1.0` | Deploy from a branch en `/docs` (colisiona con `docs/producto/`) o permanecer en root |

**Reorganizacion `src/` -- COMPLETADA (2026-12-12):**
- [x] Movidos con `git mv` `index.html`, `.nojekyll`, `css/`, `js/` e `img/` a `src/`, y `docs/valentino_carmona_cv.pdf` a `src/assets/valentino_carmona_cv.pdf`.
- [x] Creado `.github/workflows/deploy-pages.yml` para publicar `src/` en GitHub Pages (requiere configurar *Settings -> Pages -> Source: GitHub Actions* en el repositorio de GitHub).
- [x] Enmendada `.specify/memory/constitution.md` a `v1.1.0` y sincronizadas rutas en `.agents/skills/shadcn/SKILL.md`, `README.md`, `docs/producto/evidencia-y-reglas.md` y `docs/producto/backlog-producto.md` (preservando `specs/001-*` y `specs/002-*` cerrados sin alterar historia).

---