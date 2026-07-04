# PDF Modo Oscuro Pro - Extensión para Microsoft Edge

Esta es una extensión para el navegador Microsoft Edge (compatible también con Google Chrome y otros navegadores basados en Chromium) diseñada para leer archivos PDF en un hermoso y personalizable **Modo Oscuro** (colores invertidos).

## ✨ Características

*   **Modo Oscuro Inteligente:** Invierte los colores del PDF y ajusta la rotación de tono (`hue-rotate`) para mantener los colores de las imágenes e hipervínculos legibles.
*   **3 Modos Preestablecidos:**
    *   **Clásico:** Configuración estándar equilibrada y cómoda para la noche.
    *   **Alto Contraste:** Mayor contraste y menor brillo, excelente para textos pequeños.
    *   **Sepia Cálido:** Tono sepia suave para reducir la fatiga visual.
*   **Ajustes Finos (Personalizado):** Sliders interactivos para calibrar la inversión, brillo, contraste, sepia y tono a tu gusto.
*   **Diseño Premium:** Interfaz del popup moderna con diseño translúcido (glassmorphic), animaciones fluidas y controles visualmente atractivos.
*   **Doble Soporte:** Funciona tanto en PDFs de internet (URL `http`/`https`) como en archivos PDF locales (`file:///`).

---

## 🚀 Pasos para Instalar la Extensión en Microsoft Edge

Sigue estos sencillos pasos para cargar la extensión en tu navegador:

1.  **Abre Edge** y navega a la página de extensiones escribiendo esto en tu barra de direcciones:
    ```text
    edge://extensions
    ```
2.  **Activa el "Modo de desarrollador"** usando el interruptor en la esquina inferior izquierda.
3.  Haz clic en el botón **"Cargar desempaquetada"** (Load unpacked) que aparecerá en la parte superior.
4.  En la ventana de selección de archivos, busca y selecciona la carpeta donde descargaste o extrajiste los archivos de este proyecto (la carpeta que contiene el archivo `manifest.json`).
5.  ¡Listo! La extensión ya estará activa y verás el icono en tu barra de herramientas.

---

## 📄 ¿Cómo abrir archivos PDF locales? (Muy Importante)

Por defecto, los navegadores bloquean las extensiones en los archivos almacenados en tu disco duro por motivos de seguridad. Para permitir que funcione en tus PDFs locales, sigue estos pasos:

1.  Ve a `edge://extensions` en tu navegador.
2.  Busca la tarjeta de **PDF Modo Oscuro Pro** y haz clic en **Detalles**.
3.  Desplázate hacia abajo y **activa** el interruptor que dice **"Permitir acceso a las URL de archivo"** (Allow access to file URLs).
4.  ¡Eso es todo! Ahora simplemente arrastra cualquier archivo PDF desde tus carpetas hacia Microsoft Edge, y se abrirá directamente en modo oscuro.

---

## 🛠️ Estructura del Proyecto

El proyecto está compuesto por los siguientes archivos ubicados en la carpeta `darkMode`:
*   `manifest.json`: Configuración de la extensión (Manifiesto V3).
*   `content.js`: Script que se inyecta en los PDFs para aplicar los filtros de color y CSS.
*   `popup.html`: Interfaz de usuario del menú de control.
*   `popup.css`: Estilos visuales modernos (oscuros, glassmorphism, sliders personalizados).
*   `popup.js`: Lógica interactiva que guarda tus preferencias en almacenamiento local (`chrome.storage`).
*   `icons/`: Carpeta con los iconos de la extensión generados en diferentes resoluciones (16px, 32px, 48px, 128px).
