# Refrigeracion-Leo-Landing-Page

# ❄️ Refrigeración Leo — Landing Page

Landing page responsive desarrollada para **Refrigeración Leo**, servicio técnico a domicilio de heladeras, freezers, lavarropas y pequeños electrodomésticos en GBA y CABA.

El objetivo del proyecto fue diseñar una web clara, confiable y orientada a la conversión rápida por WhatsApp, con detalles visuales inspirados en la refrigeración técnica.

## ✨ Características principales

* **Generador de mensajes para WhatsApp:** el usuario elige el equipo, opcionalmente agrega su zona y falla, ve una vista previa en vivo y abre WhatsApp con el mensaje ya redactado.
* **Diseño 100% responsive:** adaptado para celulares, tablets y escritorio, con menú móvil desplegable y secciones de altura ajustada al viewport.
* **Modo oscuro / claro:** con persistencia de preferencia mediante `localStorage`.
* **Identidad visual técnica:**
  * Manómetro SVG animado con aceleración por GPU y soporte para `prefers-reduced-motion`.
  * Efecto *escarcha* (`frost-card`) en hover solo para dispositivos con mouse.
  * Placa metálica remachada con los datos del servicio y badges de refrigerantes (`R-134a`, `R-600a`, `R-410A`).
  * Indicador interactivo de **24°C Modo Ahorro** con aviso emergente (toast).
* **Secciones incluidas:** Hero, Servicios, Cómo trabajamos, Garantía, Contacto interactivo y Preguntas frecuentes (acordeón nativo con `<details>`).

## 🛠️ Tecnologías utilizadas

* **HTML5** semántico
* **Tailwind CSS** (CDN con configuración personalizada de colores y tipografías)
* **CSS3** (animaciones, efectos visuales, responsive y media queries)
* **JavaScript** (interactividad del formulario de WhatsApp, menú móvil, dark mode y toast)
* **Google Fonts** (`Inter` y `JetBrains Mono`)

## 📁 Estructura del proyecto

```text
├── index.html   # Estructura y contenido de la landing
├── styles.css   # Efectos personalizados, animaciones y ajustes responsive
└── script.js    # Lógica de WhatsApp, modo oscuro, menú móvil y avisos
