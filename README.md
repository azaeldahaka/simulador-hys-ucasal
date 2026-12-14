# 🛡️ Simulador Final — Higiene y Seguridad (UCASAL)

Aplicación Web Progresiva (**PWA 100% offline**, *mobile-first* y adaptativa para PC) diseñada para preparar el examen final escrito y oral de **Higiene y Seguridad (`75 1850`) — Ingeniería en Informática, UCASAL**.

> **Versión online (GitHub Pages):** `https://azaeldahaka.github.io/simulador-hys-ucasal/` *(una vez activado Pages en el repositorio)*

---

## 🎯 ¿Qué es y cómo es la dinámica del simulador?

En lugar de leer apuntes pasivos, el simulador replica la estructura y el nivel de exigencia del final real de UCASAL (**aprobación con `60/100`**) mediante **5 modos integrados**:

### 1. 📝 Simulacro de Examen Final (`100 pts`)
Cada vez que hacés clic en **Nuevo Modelo**, el generador arma un examen distinto combinando parámetros numéricos aleatorios y bancos rotativos en **7 puntos** (con reloj configurable de `60`, `90` o `120` minutos):
- **Punto 1 (`15 pts`) — Marco Legal y `Dec. 1338/96`:** cálculo dinámico de **Trabajadores Equivalentes (`TE`)** con trampa de contratistas externos, horas-profesional mensuales (`Cat. B/C`), Técnico Auxiliar (`150–450 TE`), cambio de plantel + definición/norma legal de Unidad I (`5 pts`).
- **Punto 2 (`15 pts`) — Evaluación de Riesgos (`P × G`) + Jerarquía + Paso C:** cuadro interactivo para clasificar `Probabilidad (1–3)` × `Gravedad (A–C)`, nivel de riesgo, orden de prioridad `#1 al #4`, medidas según la **Jerarquía de Controles** y análisis de caso integrador (*Incidente vs. Accidente*, Axiomas, Causas Básicas).
- **Punto 3 (`15 pts`) — Iluminación (`Res. SRT 84/12`):** generador de local (`L × A`, `h_lum` o trampa `h_techo − 0,80 m`, `E_req` y grilla de puntos) con cuadros numéricos para `x`, `N_mín`, `N_med`, `E_media`, `E_mín`, `E_media / 2` y selección de medidas de readecuación.
- **Punto 4 (`15 pts`) — Ruido (`Res. SRT 85/12` y `Res. 295/03`):** rota entre `NSCE + Dosis` por tramos horarios (`8 h`), suma simultánea de fuentes y atenuación de protector auditivo + medidas `Art. 87` *(en modo Programa U1–U7 también rota con Ventilación `Art. 66` y Carga Térmica `TGBH`)*.
- **Punto 5 (`15 pts`) — Tablero Trifásico `3F + N` (`SVG` dinámico):** dibuja un esquema unifilar con `0 a 3` fallas sembradas al azar (orden `TG → ID → TS`, `ID < TG`, `300 mA`, `TS ≥ TG`, llaves `3P`, `PE` pasando por llave o colores `IRAM 2183` incorrectos) para diagnosticar.
- **Punto 6 (`10 pts`) — Definiciones y Leyes Anti-Obvias (`2 × 5 pts`):** consignas de selección única con distractores muy parecidos.
- **Punto 7 (`15 pts`) — Incendios / Evacuación (`Anexo VII`, `10 pts`) + 5 V/F Capciosos (`5 pts`):** cantidad de matafuegos (`⌈S/200⌉`), potencial extintor `R3`, Red de Hidrantes (`E3`/`E4`), tiempo de evacuación y 5 afirmaciones de Verdadero/Falso nivel final.

Además podés alternar arriba entre **`🎯 Modelo 2026`** y **`📚 U1–U7 Completo`** (incluye Ergonomía, Vibraciones, Carga Térmica, Ventilación, `Res. 311/03` y `Dec. 911/96`), **volver a abrir cualquier simulacro guardado** tocando su fila en el historial, y **compartir / descargar el examen rendido** en **PDF Completo**, **Imagen Resumen (`PNG`)** o **Imagen Completa (`P1–P7`)**.

### 2. ⚡ Verdadero / Falso Capcioso (`41` ítems)
- Afirmaciones con trampas literales de finales UCASAL (`2020–2026`), filtrables por **Unidad (`U1–U7`)** y por **Radar (`🔴 Fijas / 🟡 Probables / ⚪ Reconocer`)**.
- Incluye **Radar Cazabobos** en cada corrección explicando qué palabra, verbo legal, número o artículo invalida la frase.

### 3. ⚖️ Definición Correcta, Leyes y Artículos (`20` ítems anti-obvios)
- Cuatro opciones casi idénticas (barajadas automáticamente en cada ronda) sobre definiciones de cátedra, `Ley 19.587` (`Art. 3, 4, 9, 10`), `Ley 24.557` (`Art. 39 inc. 5` y objetivos), `Dec. 351/79`, `1338/96`, `658/96`, `911/96`, `Res. 311/03`, `743/03`, `801/15`, `84/12`, `85/12`, leyes ambientales e `IRAM`.

### 4. 🧮 Entrenador de Cuadros, Soluciones y `SVG 3F+N`
- Práctica ilimitada tema por tema (`TE`, `Matriz P×G`, `Iluminación`, `Ruido`, `Tablero 3F+N`, `Incendio/Evac.`, `Ventilación/TGBH`) con generación infinita de valores nuevos y resolución paso a paso con fórmulas formateadas.

### 5. 📖 Apuntes: Normas, Fórmulas y Tablas
- Buscador instantáneo sobre **`22` fichas normativas** etiquetadas con **prioridad real de examen (`🔴` / `🟡` / `⚪`)**, **`6` tarjetas de fórmulas** y **`4` tablas de examen** (`Dec. 1338/96`, `Matriz P×G`, `Potencial Extintor + IRAM 2183`, `Art. 66 + Res. 311/03`).

---

## 🤝 Contribuciones y Correcciones (¡Bienvenidos!)

Este proyecto está pensado para ayudar a estudiar mejor a cualquiera que esté preparando **Higiene y Seguridad en UCASAL**.  
**Si encontrás algún error en una definición, artículo, fórmula, tabla o criterio de corrección —o tenés ideas para mejorar la dinámica o sumar preguntas de parciales/finales— ¡sos totalmente bienvenido/a a sugerir cambios!**

- Podés abrir un **[Issue](../../issues)** detallando qué definición, ejercicio o norma habría que corregir/agregar (indicando si podés la fuente o resolución exacta).
- O enviar directamente un **Pull Request** sobre `src/data/` (`questions-tf.js`, `questions-definitions.js`, `laws-radar.js` o `generators.js`).

---

## 💻 Cómo correrlo en local

Por el uso de `ES Modules` y `Service Worker`, debe abrirse desde un servidor HTTP local (o desde GitHub Pages):

```powershell
python -m http.server 8080
```

Luego abrí `http://localhost:8080` en tu navegador (o instalalo como app en Android/iOS desde *"Agregar a pantalla de inicio"*).
