# PORTFOLIO_TRACEABILITY.md

**Documento:** Trazabilidad de dependencias e informacion faltante
**Scope actual:** HERO (Section 01) · ABOUT (Section 02)
**Ultima actualizacion:** 2026-12-06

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

**Estado:** RESUELTO -- seccion About construida y aprobada (2026-09-12)

**Implementacion:**
La seccion About amplia el statement del Hero sin repetirlo.
- Hero statement: "Building backend systems with a focus on software design, databases, and systems engineering." (sintesis de una linea)
- About: desarrolla intereses tecnicos (sistemas, protocolos, concurrencia, estado), filosofia de ingenieria (Understand / Design / Go Deep), intereses actuales (AI Agents, SDD) y motto familiar.

**Componentes implementados:**
- Media + Intro: grid 55/45 (imagen izq / texto der) con about-identity.png
- Tres pilares de ingenieria: 01 Understand · 02 Design · 03 Go Deep
- Intereses actuales: AI Agents & Agentic Software Development · Spec-Driven Development (SDD)
- Motto: "Sicvt Lvcifer Lvcet in Avrora ita est gens Carmona"

**Archivos afectados:** index.html (#about), css/about.css

---

### DEP-03 -- CONTACT

**Estado:** EN_ESPERA -- se resuelve al construir la seccion Contact

**Detalle:**
El email y el LinkedIn ya estan expuestos en el CTA del Hero. La seccion Contact NO debe duplicarlos como elementos primarios -- debe agregar valor adicional.

**Opciones para agregar valor en Contact:**
- Mensaje de disponibilidad (ej. "Open to intern and new grad opportunities")
- Indicacion de tiempo de respuesta esperado
- Preferencia de contacto (LinkedIn DM vs email)
- Formulario de contacto (requeriria Formspree -- sin backend)

**Archivo afectado:** Ninguno por ahora. Aplicar al construir la seccion #contact.

---

### DEP-04 -- FOOTER / SCROLL INDICATOR

**Estado:** EN_ESPERA -- se resuelve cuando exista la siguiente seccion

**Detalle:**
El Scroll Indicator del Hero es actualmente decorativo. Si se activa como anchor link hacia la siguiente seccion, el ID objetivo debe existir antes de activar el comportamiento.

**Accion requerida:**
Cuando se construya la seccion siguiente (#about o similar), agregar el href correspondiente:

  <a class="hero__scroll" href="#about" aria-label="Scroll to About section">

Y agregar id="about" al elemento correspondiente en la siguiente seccion.

**Archivo afectado:** index.html -> .hero__scroll wrapper (actualmente es un <div>).

---

## 2. INFORMACION FALTANTE

---

### MIS-01 -- CV PDF en repositorio

**Clasificacion original:** CRITICO
**Estado:** RESUELTO

**Detalle:**
El boton "Download CV" apuntaba a docs/valentino_carmona_cv.pdf como placeholder de un unico archivo.

**Resolucion:** 
Se dividio en dos versiones: `docs/valentino_carmona_cv_en.pdf` (English) y `docs/valentino_carmona_cv_es.pdf` (Español).
Para preservar la direccion visual sin duplicar botones primarios, se implemento un dropdown accesible (`.hero__cv-dropdown`) con trigger on-click, soporte completo de teclado (ARIA menu pattern), fondo elevated (`#111115`) con borde gold sutil y descarga directa con auto-cierre.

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
| Statement | "Building backend systems with a focus on software design, databases, and systems engineering." | 3 alternativas de voz |
| CTA block | 3 icon links + 1 primary button (CV) | Solo GitHub+CV, 4 links planos |
| Descarga de CV | Boton unico con dropdown bilingue (EN/ES) on-click | Dos botones paralelos |
| Animacion de entrada | Staggered fade-up, 90ms stagger, 640ms, ease-out-expo | Sin animacion, typewriter, clip-path reveal |
| Background | Grain noise SVG sobre #0b0b0d | Solo color plano, codigo decorativo |
| Idioma | English only | Ingles + espanol con toggle |
| Foto en mobile | Oculta | Reducida o visible |
| min-height Hero | Eliminado (content-height) | 100dvh (generaba espacio muerto en ultrawide) |
| padding-top Hero | 0 (no hay nav todavia) | 6rem reservado para nav futura |

### ABOUT (Section 02)

| Decision | Valor elegido | Alternativas descartadas |
|----------|---------------|--------------------------|
| Layout | Fixed-width 1200px (.page), columna unica de contenido | Grid con sidebar de indice como el Hero |
| Media + Intro | Grid 55/45 (imagen izq / texto der) | Solo texto, imagen arriba full-width |
| Heading | "Hello!" (tono personal, apertura directa) | "Engineering Identity" (demasiado formal) |
| Pilares | 3 articulos: Understand / Design / Go Deep, grid 3 columnas | Lista, tabs, acordeon |
| Separador de secciones | Regla gold clamp(3rem, 8vw, 5rem) | Sin separador, borde completo |
| Foto About | about-identity.png, 16:9, masked 4 bordes, brightness reducida | Sin imagen, ilustracion geometrica |
| Idioma | English only | Bilingue |

### SISTEMA VISUAL GLOBAL (Decision 2026-12-06)

| Decision | Valor elegido | Alternativas descartadas |
|----------|---------------|--------------------------|
| Sistema de componentes | `shadcn` dark developer-first (`.agents/skills/shadcn/SKILL.md`) en Vanilla CSS modular | `Pure` (no descargable), `Sleek`, `Power`, Tailwind CSS |
| Paleta y superficies | Mantener tokens oscuros + acento dorado en `css/tokens.css` (`#0b0b0d`, `#111115`, `#2a2a32`, `#f0ede8`, `#c9a96e`) | Modo claro `#FFFFFF` por defecto de `shadcn` |
| Tipografia | 100% `Geist` (headings, cuerpo y UI) + `DM Mono` (codigo, etiquetas, metricas) | Mantener serif `EB Garamond` en headings, usar `Fira Code` |
| Geometria y elevacion | Radios `6px` (`--radius-md`) en cards/paneles y `4px` (`--radius-sm`) en botones/badges, bordes `1px` sin sombras difusas | Bordes `0px-2px` planos, tarjetas `12px` con sombras |

**Migracion pendiente para `SPEC-01` (`US-R1-01`):**
- Retirar `EB Garamond` (`--font-editorial`) de `index.html`, `css/tokens.css` y `css/base.css`, pasando `h1`–`h6` a `var(--font-sans)` (`Geist`).
- Agregar tokens `--radius-sm: 4px` y `--radius-md: 6px` en `css/tokens.css`.

---