# Guía de Landing de Alta Conversión (curso / infoproducto)

Guía reutilizable para construir landings de venta de cursos, formaciones o servicios. Sale de cómo está construida la landing de ConstelarQuito, pero está escrita para adaptarse a cualquier marca: qué secciones poner, en qué orden, qué piezas visuales (mockups, galardones, contadores) preparar y cómo implementarlas.

> [!NOTE]
> No es una plantilla para copiar. Cambia la paleta, la tipografía, los textos y las imágenes. Lo que se mantiene es la estructura persuasiva y los patrones.

---

## 1. Principios

1. **Una sola acción.** Todo lleva al checkout. Sin menús ni enlaces de salida (salvo WhatsApp y legales).
2. **Mobile-first.** La mayoría del tráfico pagado llega desde el celular. Diseña a 375 px y luego amplía.
3. **Prueba antes que promesa.** Cada afirmación fuerte va acompañada de una evidencia cerca: testimonio, número, galardón o mockup.
4. **Configuración central.** Precio, enlaces, WhatsApp, contador y cupos viven en un solo archivo (`config.js`). Ningún precio se escribe a mano en el HTML: se enlaza con `data-bind`.
5. **Sin dependencias pesadas.** HTML + CSS + JS vanilla. Solo se cargan scripts externos para video (Wistia/YouTube) y checkout (Hotmart u otra plataforma).

---

## 2. Arquitectura de archivos

```
/
├── index.html          # Landing principal
├── checkout.html       # Vista dedicada de pago (checkout embebido)
├── css/styles.css      # Un solo CSS, organizado por bloques numerados
├── js/config.js        # window.CONFIG: precios, links, contador, cupos, toasts
├── js/main.js          # Lógica: binding, contador, CTAs, toasts, sticky, reveals
└── assets/
    ├── logo.png / logo-white.png
    ├── mockup-images/  # Un mockup por bono/beneficio (.webp)
    ├── awards/         # Galardones en SVG
    ├── guarantee-7days.png
    └── tarjetas-credito-logos.png
```

### `config.js` (patrón)

```js
window.CONFIG = {
  HOTMART_CHECKOUT_URL: 'checkout.html',
  HERO_CTA_TARGET: 'offer',          // 'offer' = scroll a #oferta | 'checkout' = directo
  PASS_UTMS_TO_CHECKOUT: true,       // reenvía utm_* como src/sck
  PRICE_CURRENT: '$198',
  CURRENCY_LABEL: 'USD',
  FOMO_SPOTS: { ENABLED: true, INITIAL_SPOTS: 7, MIN_SPOTS: 3 },
  COUNTDOWN: { MODE: 'evergreen', EVERGREEN_HOURS: 24 },
  VSL: { WISTIA_MEDIA_ID: '...', DELAY_SECONDS: 15 },
  WHATSAPP_NUMBER: '593...',
  FOMO_TOASTS: { ENABLED: true, ITEMS: [ /* nombre, ciudad, acción, tiempo */ ] },
  TEXT: { N_CLASES: 'Más de 70', DIAS_GARANTIA: '7', RATING_SCORE: '4.9/5' },
  META_PIXEL_ID: '', GTM_ID: ''
};
```

En el HTML: `<span data-bind="PRICE_CURRENT">$198</span>`. El valor del HTML sirve de respaldo si el JS falla.

---

## 3. Sistema visual

### 3.1 Paleta (estructura, no colores fijos)

| Rol | Variable | Ejemplo usado | Uso |
|---|---|---|---|
| Marca / texto fuerte | `--brand` | `#2C3E50` azul pizarra | Títulos, cajas oscuras, contador |
| Acento / CTA | `--cta`, `--gold` | `#E67E22` naranja | Botones, badges, bordes destacados |
| Acento profundo | `--gold-deep` | `#B85F12` | Eyebrows, textos sobre fondo claro |
| Acento suave | `--gold-light` | `#FDEEDC` | Fondos de eyebrow e insignias |
| Éxito | `--success` / `--success-bg` | `#15803D` / `#DCFCE7` | "Incluido", "Compra verificada", SSL |
| Texto | `--ink`, `--ink-soft`, `--ink-muted` | | Jerarquía de párrafos |
| Bordes | `--border`, `--border-gold` | rgba bajos | Tarjetas |

Regla: **un solo color de acento** para todo lo accionable. Si el naranja es el CTA, nada decorativo debe competir con él.

### 3.2 Fondos de sección

Alterna fondos claros para separar secciones sin líneas duras:

- `--white` (blanco con matiz marfil/hielo)
- `--warm` (arena / durazno suave)
- `--slate` y `--slate-light` (pizarra muy claro)
- `--champagne` (crema dorado)
- `--dark` (solo para la oferta: máximo contraste)

**Degradado en movimiento sutil** en todas las secciones:

```css
.section--warm {
  background-image: linear-gradient(125deg, #FAF6F0 0%, #FDE7CE 32%, #FFFDF9 65%, #F5EDE2 100%);
  background-size: 280% 280%;
  animation: heroGradientShift 12s ease-in-out infinite alternate;
}
@keyframes heroGradientShift {
  0%, 100% { background-position: 0% 50%; }
  50%      { background-position: 100% 50%; }
}
@media (prefers-reduced-motion: reduce) { .section--warm { animation: none; } }
```

En el hero y en el checkout, suma dos "orbes" de luz difuminada (`::before` cálido y `::after` frío, `filter: blur(65px)`) que flotan lentamente.

### 3.3 Tipografía

- Una sola familia (ej. Montserrat) con pesos 400 a 800.
- Escala fluida con `clamp()` para que crezca en pantallas grandes:

```css
body { font-size: 16.5px; }
@media (min-width: 768px)  { body { font-size: 18.5px; } }
@media (min-width: 1200px) { body { font-size: 20px; } }
h1 { font-size: clamp(2.15rem, 1.55rem + 3vw, 3.85rem); }
h2 { font-size: clamp(1.8rem, 1.35rem + 2.1vw, 3.1rem); }
h3 { font-size: clamp(1.25rem, 1.1rem + 0.55vw, 1.65rem); }
```

- **Eyebrow** sobre cada H2: texto corto en mayúsculas, 11–13 px, con fondo de acento suave. Le dice al lector de qué trata la sección antes del título.

### 3.4 Ancho

- Contenedor a ancho completo en escritorio (`--maxw: 100%`) con padding lateral fluido `clamp(32px, 3vw, 56px)`.
- Limita solo los bloques de lectura: `.lead` a ~88ch, `.section-head` a ~1180 px.

### 3.5 Componentes base

| Componente | Claves de estilo |
|---|---|
| Tarjeta | Fondo blanco, borde `--border`, radio 8–12 px, sombra suave |
| Tarjeta destacada | Borde 2–2.5 px en `--cta`, sombra naranja, `translateY(-3px)`, badge flotante |
| Badge flotante | `position:absolute; top:-12px`, píldora, fondo blanco + borde acento + texto acento oscuro |
| Botón CTA | Fondo `--cta`, texto blanco 700, alto mínimo 52 px, flecha a la derecha |
| Pill | Píldora blanca con borde suave; usa `inline-block`, no `inline-flex` (si no, el texto se parte en columnas en móvil) |

---

## 4. Estructura de secciones (orden recomendado)

```mermaid
flowchart TD
  A["0. Barra FOMO sticky"] --> B["1. Hero + VSL + pilares"]
  B --> C["2. Para quién es + CTA + videos testimonio"]
  C --> D["3. Qué incluye: bonos con mockups"]
  D --> E["4. Método en 3 pasos"]
  E --> F["5. Imagina / transformación"]
  F --> G["6. Prueba social: métrica + chats"]
  G --> H["7. Temario en acordeón"]
  H --> I["8. Equipo / autoridad"]
  I --> J["9. Oferta"]
  J --> K["10. Garantía"]
  K --> L["11. FAQ"]
  L --> M["12. Cierre + WhatsApp + legales"]
  J -.-> N["checkout.html"]
```

### 0. Barra FOMO superior (sticky)

- Contenido: **badge "Oferta de lanzamiento"** (con llama animada), texto "El precio termina en:", **contador inline** y **"Solo N cupos hoy"** con punto verde pulsante.
- `position: sticky; top: 0`. Mide su altura real con `ResizeObserver` y guárdala en `--topbar-h` para que los toasts y los anclajes no queden tapados en móvil.
- Badge: píldora con degradado del acento, ícono en círculo translúcido, animación `badge-pulse` (brillo que respira) y `flame-sway` (la llama se mece).

### 1. Hero

- Logo + calificación (estrellas + "4.9/5 · +15 años") + botón secundario "Ver programa".
- Badges de contexto: "Formación online", "Acceso de por vida", "Sin experiencia previa".
- **H1 = nombre del producto**. Subtítulo = el dolor + la promesa en una frase.
- **VSL** (video de ventas) dentro de una tarjeta.
- **Smart delay** opcional: oculta todo lo de abajo hasta que el video lleva N segundos (`html.vsl-gated`). Muestra un aviso "Sigue viendo el video para desbloquear". Guarda el desbloqueo en `localStorage`.
- **4 pilares de confianza** debajo: ícono + título + subtítulo. El 4.º es el diferencial y va como tarjeta destacada con badge flotante (ej. "1 AL MES · EN VIVO" en blanco con texto naranja).

### 2. Para quién es

- Lista de 5 checks verdes en primera persona del lector ("Sientes que…", "Quieres…").
- Bloque de encuadre: qué NO es (evita reembolsos y expectativas falsas).
- **Primer CTA**: avatares apilados + estrellas, precio grande, chip "12 módulos · 100% online", botón y micro-confianza (pago seguro, acceso inmediato, garantía).
- **Video testimonios** al final: 3 videos 16:9 en **una fila ancha** en escritorio, dentro de un bloque destacado (fondo cálido, borde dorado). Cada tarjeta: video + nombre/tema + 5 estrellas.

### 3. Qué incluye (stack de valor)

- H2 con el valor total: "Incluye más de $1.200 en beneficios".
- Grid de tarjetas (1 / 2 / 3 columnas). Cada tarjeta:
  - **Mockup arriba** (ver sección 5).
  - Etiqueta "Bono #N" + badge verde "HOY GRATIS" / "INCLUIDO".
  - Título, descripción corta (2 líneas máximo en desktop).
  - Pie: "Valorado en ~~$600~~" → "**$0 HOY**".
- El último bono va a ancho completo (`--full`) con imagen y texto lado a lado.
- **Barra resumen**: "Más de $X en bonos hoy por un único pago de **$198**" + CTA.

### 4. Método en 3 pasos

Línea de tiempo numerada (01, 02, 03). Hace que el producto parezca un sistema, no un montón de videos.

### 5. Transformación ("Imagina…")

Antes/después o lista de resultados deseados en lenguaje emocional.

### 6. Prueba social

- **Una métrica grande animada** (`15+ años`) con contador que cuenta al entrar en pantalla. Muestra solo métricas reales; las que no tengan dato se ocultan solas.
- **Testimonios tipo chat** (estilo WhatsApp): avatar con inicial, nombre + ciudad + "Alumna verificada", estrellas, burbuja con la cita y hora con doble check.

### 7. Temario

- Acordeón nativo `<details>` por módulo + botón "Expandir todos".
- El primero abierto por defecto.

### 8. Autoridad / equipo

- Si no hay fotos profesionales, usa **una sola descripción general** del equipo (no listar personas con placeholders).
- Si hay fotos: tarjetas con foto 4:5, nombre, rol y bio de una línea.

### 9. Oferta

- Fondo oscuro (único bloque oscuro de la página → atrae la mirada).
- Layout 3 columnas en desktop: **galardón + testimonios** | **tarjeta de oferta** | **galardón + testimonios**. En móvil la tarjeta va primero.
- Tarjeta de oferta, en este orden:
  1. Tags: "Oferta de lanzamiento" + "Solo N cupos hoy".
  2. Título del producto + subtítulo.
  3. Caja de precio (precio enorme + "pago único · acceso inmediato · de por vida").
  4. **Contador en cajas** (días/horas/min/seg).
  5. Checklist de todo lo incluido con valor tachado o "Incluido" en verde (nunca tachar "Incluido").
  6. CTA grande → `checkout.html`.
  7. Microcopy: acceso por correo + garantía.
  8. Logos de tarjetas + "SSL 100% seguro".

### 10. Garantía

Sello (imagen 180 px) + eyebrow "Riesgo cero" + H2 "Pruébalo 7 días…" + 2 párrafos: qué puede hacer el usuario y cómo pide el reembolso (un clic, sin preguntas).

### 11. FAQ

Acordeón con las objeciones reales: conocimientos previos, certificación, modalidad, duración del acceso, dispositivos, precio, grabaciones, garantía, "¿reemplaza terapia?".

### 12. Cierre y pie

- Frase emocional + precio + CTA final.
- Tarjeta de asistencia por **WhatsApp**.
- Firma del equipo en cursiva.
- Pie legal: dirección, redes, privacidad, términos y descargo (Meta, Hotmart, no sustituye tratamiento profesional).

---

## 5. Mockups y piezas visuales a preparar

Por cada bono o beneficio, prepara **un mockup** con fondo transparente. Formato `.webp`, ~1000 px de ancho, menos de 200 KB.

| Beneficio | Mockup recomendado |
|---|---|
| Clases grabadas | Portadas de módulos + plataforma en laptop + celular |
| Clases en vivo | Videollamada en laptop + tablet con foto de grupo |
| Talleres / experiencia | iMac o monitor + tablet con fotos reales de talleres |
| Biblioteca / material | Cajas 3D con el nombre ("Biblioteca Sistémica") |
| Meditaciones / audio | Audífonos con logo + tablet |
| Comunidad | Laptop con foto de grupo + cartel de mesa "Comunidad privada" |
| Descuento / cupón | Tablet + tickets/cupones con el texto del descuento |

Implementación:

```html
<div class="bonus-card__img">
  <img src="assets/mockup-images/mockup-1.webp" alt="Descripción del mockup" loading="lazy" decoding="async">
</div>
```

```css
.bonus-card__img { aspect-ratio: 4/3; position: relative; overflow: hidden;
  background: radial-gradient(circle at 50% 60%, #FFF6E8, #FFF 70%); }
.bonus-card__img img { position: absolute; inset: 12px;
  width: calc(100% - 24px); height: calc(100% - 24px); object-fit: contain; }
```

> [!TIP]
> El `position: absolute` + `inset` evita que el mockup desborde la tarjeta (en tarjetas anchas una imagen al 100% sin alto fijo se sale encima del texto).

### Otras piezas

- **Galardones (SVG):** tarjeta oscura con borde degradado dorado, laureles a los lados, estrellas, y 3 líneas de texto (categoría / título grande / año) + subtítulo. Haz 2: uno de "excelencia/regional" y otro de "trayectoria + años". En las columnas laterales deben ocupar el 100% del ancho, igual que las demás tarjetas.
- **Sello de garantía** (PNG transparente).
- **Logos de tarjetas** de crédito (PNG).
- **Logo** en versión oscura y clara.
- **Imagen OG** 1200×630 para compartir.

> [!WARNING]
> Usa solo reconocimientos y menciones que puedas respaldar ("#1 de LATAM", "+5.000 familias"). En anuncios pagados, las afirmaciones no verificables pueden causar rechazos y problemas legales.

---

## 6. Elementos de urgencia y prueba en vivo

| Elemento | Cómo funciona | Dónde aparece |
|---|---|---|
| **Contador evergreen** | Fecha límite por visitante guardada en `localStorage` (24 h). Modo `fixed` para fechas reales | Barra superior (inline), oferta (cajas), sticky CTA |
| **Cupos del día** | Empieza en `INITIAL_SPOTS`, baja 1 a los 45 s hasta `MIN_SPOTS`, guardado en `sessionStorage` | Barra superior, oferta, sticky |
| **Toasts de prueba social** | Notificación abajo/arriba: "María de Quito se inscribió · hace 6 min". Primer aviso a los 9 s, luego cada 22 s. Se puede cerrar | Toda la página (en móvil, debajo de la barra superior) |
| **Sticky CTA** | Barra fija abajo con título, contador, precio y botón. Aparece cuando el hero sale de pantalla y se oculta cuando la oferta es visible | Toda la página |
| **Contadores numéricos** | Animan de 0 al número al entrar en pantalla (`.js-counter`) | Métricas |
| **Reveals** | Fade/slide al hacer scroll con `IntersectionObserver`; `data-stagger` escalona los hijos | Toda la página |

Todas las animaciones respetan `prefers-reduced-motion`.

---

## 7. CTAs

- **Mínimo 4 CTAs**: después de "Para quién es", en la barra de bonos, en la oferta y en el cierre (+ sticky).
- Los CTAs de arriba hacen **scroll a `#oferta`** (el usuario ve el valor completo antes de pagar). Los de la oferta, el cierre y el sticky van **directo al checkout**.
- Texto en primera persona y con precio: "Sí, quiero inscribirme ahora por $198 USD".
- Debajo de cada CTA: microcopy de confianza (pago seguro · acceso inmediato · garantía).
- Pasa los `utm_*` de la URL al checkout (`src` y `sck` en Hotmart) para atribuir ventas.
- Registra eventos: `InitiateCheckout`, `ViewContent` (al ver la oferta), `Contact` (WhatsApp), `VSL_Play`, `VSL_Unlock`.

---

## 8. Vista de checkout dedicada (`checkout.html`)

Sacar el checkout de la landing evita que el formulario alargue la oferta y permite rodearlo de prueba social.

**Estructura:**

1. Barra FOMO (misma que la landing, sincronizada).
2. Cabecera compacta: logo + "← Volver a la oferta" + insignia de reconocimiento ("Curso #1 de…") + "Checkout 100% seguro".
3. Franja: H1 "Finaliza tu inscripción…" + resumen (precio, acceso, bonos) + **pills de menciones** (#1, rating, años, alumnos).
4. **Grid de 3 columnas** en desktop:
   - Izquierda: mención de ranking + galardón + 2 testimonios.
   - Centro (protagonista, ~560–660 px): tarjeta con tags de oferta, título, **checkout embebido**, logos de tarjetas y SSL.
   - Derecha: mención + galardón + 2 testimonios + caja de WhatsApp.
   - Columnas laterales `position: sticky` para que acompañen el formulario sin dejar huecos.
   - En móvil: checkout primero, luego el resto apilado.
5. **Sección de garantía** completa debajo.
6. Pie mínimo.

**Checkout embebido (Hotmart):**

```html
<script src="https://checkout.hotmart.com/lib/hotmart-checkout-elements.js"></script>
<div id="inline_checkout"></div>
<script>
  const elements = checkoutElements.init('inlineCheckout', { offer: 'TU_OFFER_ID' });
  elements.mount('#inline_checkout');
</script>
```

> [!IMPORTANT]
> Nunca montes un iframe de pago dentro de un contenedor con `display: none` (por ejemplo mientras el VSL bloquea la página). El iframe mide 0 px y se rompe. Por eso el checkout vive en su propia página.

**Fondo:** degradado claro en movimiento + orbes, igual que el hero, para que se sienta parte de la misma marca.

---

## 9. Responsive y legibilidad

- Breakpoints: 480, 640, 768, 1024, 1100/1140, 1200, 1440.
- Escritorio: ancho completo y tipografía grande (cuerpo 20 px, tarjetas 16–17 px).
- Móvil: cuerpo 16–16.5 px, nada por debajo de 12 px. En listas de pills, apílalas a ancho uniforme.
- Párrafos centrados largos en móvil: `text-align: justify; text-align-last: center;`.
- Revisa que la barra superior sticky no tape toasts ni anclas (`--topbar-h` dinámica).
- Iconos dentro de cajas: si el contenedor es un `<span>`, asegúrate de que ninguna regla genérica `span { display:block }` le gane al `display:grid; place-items:center`.

---

## 10. Checklist para una nueva landing

**Contenido**
- [ ] Nombre del producto (H1) y promesa en una frase
- [ ] VSL y su ID de video
- [ ] 4 pilares de confianza (1 diferencial destacado)
- [ ] 5 dolores / "para quién es" + qué NO es
- [ ] Lista de bonos con valor en $ y descripción corta
- [ ] Método en 3 pasos
- [ ] Temario por módulos
- [ ] 3 videos testimonio + 3–6 testimonios escritos con nombre y ciudad
- [ ] Métricas reales (años, alumnos, talleres)
- [ ] Texto de garantía y días
- [ ] 8–10 FAQ reales
- [ ] Legales: privacidad, términos, descargo

**Visuales**
- [ ] Un mockup `.webp` por bono
- [ ] 2 galardones SVG
- [ ] Sello de garantía, logos de tarjetas, logo claro/oscuro, imagen OG

**Configuración**
- [ ] `config.js`: precio, moneda, offer ID del checkout, WhatsApp, contador, cupos, toasts
- [ ] Pixel / GTM
- [ ] Paso de UTMs al checkout

**QA**
- [ ] Probar en 375 px, 768 px, 1440 px y 1920 px
- [ ] Contador, cupos y toasts funcionan y no tapan contenido
- [ ] Todos los CTAs llevan a la oferta o al checkout correcto
- [ ] El checkout carga y se ve completo en móvil
- [ ] `prefers-reduced-motion` desactiva animaciones
- [ ] Imágenes con `alt`, `loading="lazy"` y pesos optimizados
