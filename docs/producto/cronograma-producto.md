# Cronograma de producto — Portfolio profesional de Valentino Carmona

- **Fecha:** 14/12/2026
- **Versión:** v1.1
- **Estado:** Fuente de verdad activa (SDD)
- **Índice de documentación SDD:** `docs/producto/README.md`
- **Documentos relacionados (sin modificar):**
  - `docs/producto/usm-producto.md` (`v3.1`)
  - `docs/producto/backlog-producto.md` (`v3.1`, 21 historias de usuario)
  - `docs/producto/PORTFOLIO_TRACEABILITY.md`
- **Horizonte del plan:** 9 semanas activas dentro de la grilla de 15 semanas (5 semanas previas de recopilación, Lean Inception y documentación SDD + 4 sprints de desarrollo a ritmo intensivo).

---

## Principios de organización y ejecución SDD

1. **Cadencia de desarrollo:** 1 Sprint = 1 Semana = 1 Release evolutivo (`Sprints 1 a 4` en `Semanas 6 a 9`).
2. **Agrupación por especificación (`SPEC-01` a `SPEC-11`):** dentro de cada sprint, las historias de usuario del `backlog-producto.md` se agrupan en paquetes cohesivos listos para ejecutar `speckit-specify` con alcance acotado, sin sobrecargar ni dispersar el contexto del agente de IA.
3. **Orden progresivo sin bloqueos (*deadlock-free*):** ninguna especificación depende de una especificación posterior ni de un sprint futuro. Cada `SPEC-xx` consume únicamente artefactos ya cerrados en especificaciones o fases previas.
4. **Sin fechas calendario fijas en los títulos de fase:** el cronograma se referencia por `Semana 1` a `Semana 9` para mantenerse vigente ante eventuales desplazamientos de calendario.

---

## Etapas previas al desarrollo de releases (Semanas 1 a 5)

### Fase 0A — Recopilación de información y base técnica (Semanas 1 a 3)

| Actividad | Detalle de entregables | Semanas |
|---|---|---|
| Perfil e identidad | Recopilación de CV actualizado (`valentino_carmona_cv_es_v4.1.docx`), situación académica en FIUBA/UBA e identidad heráldica (`Codex_Heraldicus_Domus_Carmona_v1.0.docx`). | Semana 1 |
| Inventario de proyectos y evidencia | Relevamiento de repositorios reales (RoomRTC, PSA & PMTool, Balatro Clone, Balatro Web, API-CRUD, Real-Time Chat, Sokoban) y métricas verificables de LeetCode (87 problemas). | Semanas 1–2 |
| Base técnica y criterio ingenieril | Compilación de `Tecnologias.md` y extracción de los 4 `Archivos Granulares` (Java/POO/SOLID, Go/TDAs/Algoritmos, Bases de Datos SQL/NoSQL, Ingeniería de Software/SDD). | Semanas 2–3 |
| Referencias visuales y prototipo base | Selección de dirección *Editorial Noir / Luxury Minimal*, construcción del prototipo inicial (`Hero` y `About`) y registro base en `PORTFOLIO_TRACEABILITY.md`. | Semana 3 |

### Fase 0B — Lean Inception y definición de producto (Semana 4)

| Actividad | Detalle de entregables | Semanas |
|---|---|---|
| Visión y límites | Elaboración de `Product Vision` y actualización coherente de `es-no-es-hace-no-hace-v2.csv` (incluyendo transparencia idiomática y de alcance SDD/IA). | Semana 4 |
| Audiencia y alcance | Definición de `Personas` (`P01`–`P08` consolidadas en `R01`, `R02`, `R03`) y matriz de impacto de `Features` (`F01`–`F06`). | Semana 4 |

### Fase 0C — Arquitectura, USM v3, Backlog v3 y Cronograma SDD (Semana 5)

| Actividad | Detalle de entregables | Semanas |
|---|---|---|
| Arquitectura y definición unificada | Definición del mapa depurado de secciones (`Home = síntesis` + `projects/<slug>.html`), redacción de `usm-producto.md` (`v3.csv`) y `backlog-producto.md` (`v3.csv`). | Semana 5 |
| Reorganización y plan de specs | Reorganización de `docs/` en 5 carpetas numeradas (`01-producto` a `05-historico`), archivado de artefactos previos y definición de `cronograma-producto.md` (`v1.csv`) con `SPEC-01` a `SPEC-11`. | Semana 5 |

---

## Sprints de desarrollo y secuencia de especificaciones SDD (Semanas 6 a 9)

### Sprint 1 / Release 1 — Identidad realineada y síntesis técnica (Semana 6)

| Orden | Spec SDD (`speckit-specify`) | Historias incluidas | Prerrequisito | Objetivo verificable |
|---:|---|---|---|---|
| 1 | `SPEC-01` Realineación de identidad y estructura base | `US-R1-01` | Fase 0C | Actualizar `Hero`, `About` y `Footer` a la nueva Product Vision (IA/SDD + mapa depurado + `MIS-01`). |
| 2 | `SPEC-02` Secciones de perfil, formación y contacto | `US-R1-02`, `US-R1-03`, `US-R1-04` | `SPEC-01` | Construir `Engineering Profile`, `Education` (FIUBA + inglés real sin examen inventado) y `Contact` (`DEP-03`). |
| — | Cierre Sprint 1 | Verificación SDD Sprint 1 | `SPEC-02` | Comprobar criterios de aceptación en desktop/mobile y actualizar `PORTFOLIO_TRACEABILITY.md`. |

### Sprint 2 / Release 2 — Motor de proyectos y primeros 3 casos profundos (Semana 7)

| Orden | Spec SDD (`speckit-specify`) | Historias incluidas | Prerrequisito | Objetivo verificable |
|---:|---|---|---|---|
| 3 | `SPEC-03` Motor de proyectos en Home y plantilla de casos | `US-R2-01`, `US-R2-02` | Sprint 1 | Implementar `#projects` (9 tarjetas resumidas con EasyEat destacado #1, GitHub y deploy) y la plantilla reutilizable `projects/<slug>.html` (`F01`–`F06`, video, repo, demo). |
| 3B | `SPEC-03B` Caso de estudio profundo: EasyEat | `US-R2-06` | `SPEC-03` | Publicar `projects/easyeat.html` (proyecto insignia #1: liderazgo SDD con 28 specs en equipo de 6 durante 9 sprints, backend multi-tenant Java 21 / Spring Boot / PostgreSQL, CI/JaCoCo `>= 80%`, `F03`–`F06`). |
| 4 | `SPEC-04` Siguientes dos casos de estudio profundos | `US-R2-03`, `US-R2-04` | `SPEC-03B` | Publicar `projects/roomrtc.html` (sistemas/concurrencia/deadlock + `F04`) y `projects/engineering-portfolio.html` (evidencia real `F03` SDD/IA individual). |
| 5 | `SPEC-05` Expansión de `About` con enlaces a casos | `US-R2-05` | `SPEC-04` | Conectar pilares y bloque SDD/IA de `About` directamente a los casos publicados (`EasyEat`, `RoomRTC`, `Engineering Portfolio`) sin enlaces rotos. |
| — | Cierre Sprint 2 | Verificación SDD Sprint 2 | `SPEC-05` | Validar navegación Home <-> páginas de casos, URLs compartibles y trazabilidad. |

### Sprint 3 / Release 3 — Profundidad técnica completa y criterios de ingeniería (Semana 8)

| Orden | Spec SDD (`speckit-specify`) | Historias incluidas | Prerrequisito | Objetivo verificable |
|---:|---|---|---|---|
| 6 | `SPEC-06` Casos de estudio *flagship* restantes | `US-R3-01`, `US-R3-02` | `SPEC-03` / Sprint 2 | Publicar `projects/psa-pmtool.html` y `projects/balatro-clone.html` con matriz de autoría estricta (`F04`) y evidencia verificable (`F05`/`F06`). |
| 7 | `SPEC-07` Vistas ampliadas de proyectos personales | `US-R3-03` | `SPEC-06` | Publicar `balatro-web.html`, `api-crud.html`, `realtime-chat.html` y `sokoban.html` con métricas reales de cobertura, repo, deploy y video (si existe). |
| 8 | `SPEC-08` Modelos mentales y prácticas de ingeniería | `US-R3-04`, `US-R3-05` | `SPEC-06`, `SPEC-07` | Destilar `modelos-mentales-ingenieria.md` desde `Archivos Granulares` (aprobado por Valentino) y construir `#practices` enlazando cada criterio a evidencia real. |
| 9 | `SPEC-09` Algoritmos y enlaces cruzados de evidencia | `US-R3-06`, `US-R3-07` | `SPEC-08` | Construir `#algorithms` (87 problemas LeetCode + aplicaciones en proyectos) y expandir `Engineering Profile` y `About` con enlaces cruzados completos. |
| — | Cierre Sprint 3 | Verificación SDD Sprint 3 | `SPEC-09` | Verificar integridad de enlaces cruzados entre principios, perfil y todos los casos de estudio. |

### Sprint 4 / Release 4 — Navegación global, trazabilidad y pulido de producción (Semana 9)

| Orden | Spec SDD (`speckit-specify`) | Historias incluidas | Prerrequisito | Objetivo verificable |
|---:|---|---|---|---|
| 10 | `SPEC-10` Navegación global y metadatos sociales | `US-R4-01`, `US-R4-02` | Sprint 3 | Implementar `Global Nav`, ajustar `Hero` (`DEP-01` y `DEP-04`), generar `img/og-preview.png` (`MIS-03`) y completar metadatos Open Graph por página. |
| 11 | `SPEC-11` Cierre operativo, trazabilidad y QA integral | `US-R4-03`, `US-R4-04` | `SPEC-10` | Retirar bloque "In Development" del `Footer`, cerrar ítems en `PORTFOLIO_TRACEABILITY.md` y ejecutar QA integral (enlaces, responsive, accesibilidad y veracidad). |
| — | Cierre Sprint 4 / Release MVP | Validación final en producción | `SPEC-11` | Confirmar despliegue íntegro del MVP en `https://valentinocarmonas.github.io/`. |

---

## Mapa de dependencias entre especificaciones (sin ciclos ni locks)

```text
Fase 0A (Sem 1-3) -> Fase 0B (Sem 4) -> Fase 0C (Sem 5)
  -> Sprint 1 (Sem 6): SPEC-01 -> SPEC-02
  -> Sprint 2 (Sem 7): SPEC-03 -> SPEC-03B -> SPEC-04 -> SPEC-05
  -> Sprint 3 (Sem 8): SPEC-06 -> SPEC-07 -> SPEC-08 -> SPEC-09
  -> Sprint 4 (Sem 9): SPEC-10 -> SPEC-11
```

---

## Guía rápida de ejecución con `speckit-specify`

Al iniciar cada bloque del sprint:

1. Tomar el `SPEC-xx` que corresponde según el orden progresivo (verificando que el anterior esté cerrado).
2. Copiar las historias de usuario exactas listadas para ese `SPEC-xx` desde `docs/producto/backlog-producto.md`.
3. Ejecutar `speckit-specify` pasando esas historias junto con los insumos referenciados en ellas.
4. Implementar, verificar los criterios de aceptación (`Dado / Cuando / Entonces`) y registrar decisiones en `docs/producto/PORTFOLIO_TRACEABILITY.md` antes de avanzar al siguiente `SPEC`.
