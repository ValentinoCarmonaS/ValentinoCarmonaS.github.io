# Documentación de producto (SDD) — Portfolio de Valentino Carmona

- **Fecha:** 06/12/2026
- **Propósito:** contexto autocontenido para ejecutar especificaciones bajo Spec-Driven Development (`speckit-specify`) dentro de este repositorio y evidencia pública trazable de la feature `F03` (desarrollo asistido por IA con *human-in-the-loop*).
- **Idioma del sitio web:** inglés (`index.html`, `projects/*.html`).
- **Idioma de esta documentación:** español profesional neutro.

---

## Qué archivo leer según la tarea (punteros de contexto)

| Documento | Qué contiene | Cuándo leerlo |
|---|---|---|
| [`definicion-producto.md`](definicion-producto.md) | `Product Vision`, cuadrante `Es / No Es / Hace / No Hace v2`, `Personas` (`R01`–`R03`) y matriz `Features` (`F01`–`F06`). | Al validar propuesta de valor, tono, límites del producto o decisiones de alcance. |
| [`usm-producto.md`](usm-producto.md) | Arquitectura objetivo del sitio (`Home` + `projects/<slug>.html`), backbone `A01`–`A06` y 4 Releases evolutivos. | Al ubicar una sección nueva, planificar enlaces entre secciones o revisar un release completo. |
| [`backlog-producto.md`](backlog-producto.md) | 20 historias de usuario (`US-R1-01` a `US-R4-04`) con criterios de aceptación `Dado / Cuando / Entonces` y matriz de cobertura. | Siempre al ejecutar `speckit-specify` o verificar criterios de aceptación de un incremento. |
| [`cronograma-producto.md`](cronograma-producto.md) | Secuencia progresiva de 11 especificaciones (`SPEC-01` a `SPEC-11`) agrupadas por Sprint/Release sin bloqueos. | Antes de iniciar cualquier spec para elegir el paquete correcto de HUs y verificar prerrequisitos. |
| [`evidencia-y-reglas.md`](evidencia-y-reglas.md) | Hechos verificados de los 7 proyectos + este portfolio (`F03`), restricciones estrictas de autoría, stack, métricas de LeetCode, reglas editoriales y dirección visual. | Siempre al redactar copy, armar fichas de proyectos, definir autoría (`F04`) o auditar veracidad. |
| [`PORTFOLIO_TRACEABILITY.md`](PORTFOLIO_TRACEABILITY.md) | Registro activo de dependencias entre secciones (`DEP-01`–`DEP-04`), pendientes (`MIS-01`–`MIS-04`) y decisiones de diseño ya tomadas. | Antes y después de modificar `Hero`, `About`, `Footer`, navegación o cualquier sección existente. |

Para detalles exactos del código ya construido (tokens CSS, tipografía, espaciado, clases base y estructura HTML), inspeccionar directamente el entorno del repositorio (`css/tokens.css`, `css/base.css`, `index.html`).

---

## Flujo operativo para cada `SPEC-xx`

1. Identificar el siguiente `SPEC-xx` disponible en [`cronograma-producto.md`](cronograma-producto.md) y confirmar que sus prerrequisitos estén completados.
2. Leer las historias de usuario exactas de ese `SPEC-xx` en [`backlog-producto.md`](backlog-producto.md) y sus dependencias en [`PORTFOLIO_TRACEABILITY.md`](PORTFOLIO_TRACEABILITY.md).
3. Consultar los hechos verificados y límites aplicables en [`evidencia-y-reglas.md`](evidencia-y-reglas.md) antes de generar la especificación con `speckit-specify`.
4. Implementar el incremento respetando el sistema visual existente (`css/tokens.css`, `css/base.css`) y la arquitectura sin frameworks (HTML5, Vanilla CSS, Vanilla JS).
5. Verificar cada criterio `Dado / Cuando / Entonces` en desktop y mobile, validar enlaces activos y registrar decisiones nuevas en [`PORTFOLIO_TRACEABILITY.md`](PORTFOLIO_TRACEABILITY.md).

---

## Criterio de cierre de documentación

Una iteración está completa cuando el código cumple los criterios de aceptación del backlog, no introduce afirmaciones ni métricas sin respaldo y deja [`PORTFOLIO_TRACEABILITY.md`](PORTFOLIO_TRACEABILITY.md) sincronizado con el estado real del sitio.
