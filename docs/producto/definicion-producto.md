# Definición de producto (Lean Inception) — Portfolio de Valentino Carmona

- **Fecha:** 06/12/2026
- **Fuente:** consolidación en Markdown de los 4 artefactos vigentes de Lean Inception (`Product Vision`, `Es / No Es / Hace / No Hace v2`, `Personas` y `Features`).

---

## 1. Product Vision

- **Para:** recruiters, Engineering Managers, Hiring Managers y evaluadores técnicos de empresas de software exigentes que buscan talento Early Career en Computer Engineering, Software Engineering, Backend Engineering y desarrollo potenciado por IA.
- **Quienes:** buscan evaluar rápidamente si un candidato sin experiencia laboral formal posee capacidad real de ingeniería y profundidad técnica suficientes para ser considerado en una posición Early Career, sin poder observar directamente cómo piensa, diseña, implementa y resuelve problemas.
- **El:** perfil profesional y portfolio de Valentino Carmona.
- **Es un:** perfil Early Career de Computer Engineering, Software Engineering y Backend Engineering, enfocado en desarrollo backend, buen diseño de software y desarrollo potenciado con IA.
- **Que:** demuestra mediante evidencia técnica verificable capacidad para comprender problemas y requisitos, diseñar software, implementar sistemas backend, trabajar con bases de datos, testing y APIs, y profundizar en sistemas, protocolos y concurrencia cuando el problema lo requiere.
- **Diferente a:** perfiles Early Career genéricos que listan tecnologías, cursos o proyectos sin contexto sobre decisiones, contribuciones ni problemas técnicos resueltos, o que usan inteligencia artificial sin bases metodológicas cayendo en *vibe coding*.
- **Nuestro producto:** reduce la incertidumbre sobre la capacidad real del candidato mostrando de forma estructurada cómo recorre el ciclo *entender el problema -> diseñar la solución -> implementarla -> depurarla -> justificar decisiones -> aprender de ella*, manteniendo una distinción explícita entre experiencia individual y trabajo en equipo, potenciado por IA mediante Spec-Driven Development sin depender de ella.

---

## 2. Límites y alcance (`Es / No Es / Hace / No Hace v2`)

### Es
- Un portafolio de evidencia técnica verificable con proyectos reales, repositorios y despliegues.
- Un registro explícito de cómo piensa y razona el candidato como ingeniero, más allá de listar tecnologías o materias cursadas.
- Evidencia de uso maduro de inteligencia artificial bajo Spec-Driven Development (SDD) con supervisión humana únicamente en los proyectos donde se aplicó realmente.
- Perfil de estudiante avanzado de Ingeniería en Informática (FIUBA/UBA) enfocado en Ingeniería de Software, Backend, bases de datos y arquitectura de sistemas, con conocimientos full-stack complementarios.

### No es
- Un currículum tradicional lleno de palabras clave ni un resumen de programas universitarios.
- Un candidato senior ni un perfil que pretenda años de experiencia corporativa formal.
- Una muestra de código generado a ciegas por IA sin validación humana (*vibe coding*) ni uso retroactivo de SDD/IA donde no existió.
- Una colección de tutoriales copiados ni un perfil enfocado en frontend o diseño visual.

### Hace
- Reduce la incertidumbre de recruiters, hiring managers y evaluadores técnicos mediante evidencia verificable.
- Muestra el ciclo de vida completo del software y los modelos mentales/criterios técnicos anclados a decisiones reales.
- Diferencia explícitamente el trabajo individual del trabajo en equipo (`F04`).
- Evidencia el uso de IA como acelerador bajo SDD con supervisión humana (tomando este mismo portfolio como caso verificable de `F03`) y expone errores, limitaciones y aprendizajes (`F06`).
- Comunica con transparencia el dominio real del inglés: consumo técnico y audiovisual diario sin subtítulos, lectura de documentación y programación diaria en inglés, y capacidad funcional de escritura y conversación en práctica (sin haber rendido un examen internacional oficial).

### No hace
- No reemplaza la entrevista técnica presencial ni las evaluaciones de la empresa.
- No oculta debilidades, limitaciones de las soluciones actuales ni falta de certificaciones formales de idioma.
- No promete experiencia laboral corporativa formal ni presenta tecnologías de familiaridad académica como experiencia fuerte.
- No funciona como documento estático: evoluciona con cada proyecto y release.

---

## 3. Audiencia objetivo (`Personas` -> roles consolidados)

Las 8 personas de Lean Inception se consolidan en 3 roles operativos de evaluación:

| Rol | Personas | Perfil y comportamiento | Necesidades clave en el sitio |
|---|---|---|---|
| `R01` Recruiter / Talent Acquisition | **Sofía** (`P01`, Technical Recruiter) y **Valeria** (`P06`, HRBP) | Escaneo inicial en menos de 10 s; descarta listas de tecnologías sin proyectos reales; busca señales de colaboración, comunicación y encaje en equipo ágil. | Entender el perfil en 2 min, distinguir potencial real de perfiles inflados, ver autoría individual vs. grupal (`F04`) y evidencia de trabajo colaborativo y *feedback* (`F06`). |
| `R02` Technical Evaluator | **Martín** (`P02`, Engineering Manager), **Laura** (`P03`, Tech Lead Backend), **Julián** (`P05`, Líder de IA/Innovación) y **Diego** (`P08`, Dev Backend Ssr) | Analíticos y escépticos; leen decisiones y *trade-offs* antes que el código; inspeccionan GitHub (tests, excepciones, commits, PRs, CI); rechazan el *vibe coding*. | Ver diseño backend, APIs, BD y testing/debugging real (`F01`, `F02`, `F05`), comprobar uso de SDD y *human-in-the-loop* (`F03`) y código legible/mantenible. |
| `R03` Hiring Decision-Maker | **Gonzalo** (`P04`, Head of Engineering) y **Carla** (`P07`, CTO Startup Seed) | Enfoque estratégico o pragmático sin tiempo para procesos largos; evalúan ROI del talento, autonomía, capacidad de entrega end-to-end y aprendizaje autónomo. | Comprobar que construye sistemas backend completos sin bloquearse, prioriza bajo restricciones, razona con evidencia y tiene proyección de crecimiento (`F01`, `F02`, `F06`). |

---

## 4. Features priorizadas y matriz de impacto (`F01` a `F06`)

Puntuación de valor del `1` al `5` según relevancia por persona (`-` indica no prioritario para ese perfil):

| ID | Feature | Descripción operativa | `P01` Sofía | `P02` Martín | `P03` Laura | `P04` Gonzalo | `P05` Julián | `P06` Valeria | `P07` Carla | `P08` Diego |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `F01` | Casos de estudio integrales | Recorrido completo: problema, arquitectura, implementación, decisiones y *trade-offs*. | 5 | 5 | 4 | 5 | 4 | 4 | 5 | 2 |
| `F02` | Repositorios verificables | Enlaces directos a GitHub (y demo/deploy) para auditar estructura, commits y código. | - | 5 | 5 | - | 4 | - | 5 | 5 |
| `F03` | Registro de desarrollo asistido por IA (SDD) | Specs formales, decisiones de contexto y validaciones *human-in-the-loop* donde se aplicó. | 2 | 4 | 5 | 3 | 5 | - | 4 | 3 |
| `F04` | Matriz de autoría | Distinción explícita entre contribuciones individuales y trabajo en equipo. | 4 | 3 | 2 | 4 | - | 5 | - | - |
| `F05` | Evidencia de pruebas y depuración | Testing automatizado, métricas reales de cobertura, CI y debugging paso a paso. | - | 5 | 5 | - | 3 | - | 4 | 5 |
| `F06` | Bitácora de aprendizaje | Errores cometidos, limitaciones actuales de cada solución y mejoras propuestas. | 3 | 4 | 4 | 5 | 3 | 5 | - | - |
