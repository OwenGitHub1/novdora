[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · **Español** · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md)

# Novdora

**Una página de inicio privada, local-first y espacio de trabajo de nueva pestaña.**

Convierte cada nueva pestaña en una página de marcadores limpia y rápida que guarda tus datos en el dispositivo: importación y migración de marcadores, grupos anidados ilimitados, etiquetas, búsqueda instantánea sin conexión, guardado rápido con un clic, apertura masiva, herramientas locales y sincronización en la nube opcional con acceso multi-dispositivo.

![Espacio de trabajo de Novdora](https://novdora.uk/lp/media/novdora-app.webp)

> Este repositorio publica la descripción del producto, los paquetes de la extensión para cada versión y herramientas de desarrollador de código abierto (SDKs TypeScript/Python, CLI, MCP, ejemplos de integración y OpenAPI). El código fuente de la aplicación web y del servidor de sincronización de Novdora sigue siendo privado; consulta [Developer tools](README.md#open-source-developer-tools).

## Páginas en línea

| Entrada | Dirección |
|---|---|
| Aplicación web (nueva pestaña / navegación) | https://novdora.uk/ |
| Página de presentación | https://novdora.uk/lp/ |
| Ayuda | https://novdora.uk/help/ |
| Política de privacidad | https://novdora.uk/privacy/ |
| Política de reembolsos | https://novdora.uk/refund/ |
| Términos del servicio | https://novdora.uk/terms/ |
| Demo de 30 segundos | https://novdora.uk/lp/media/novdora-demo.mp4 |

## Descargas de la extensión

Última versión: **v1.2.15** · todas las versiones anteriores: [Releases](https://github.com/OwenGitHub1/novdora/releases)

| Navegador | Recomendado | Paquete sin conexión (v1.2.15) |
|---|---|---|
| Chrome | [Chrome Web Store](https://chromewebstore.google.com/detail/novdora-%E2%80%94-private-start-p/aahgafdbkfpkcmbgjfpmnlmaomfcapma) | [novdora-chrome-1.2.15.zip](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.15/novdora-chrome-1.2.15.zip) |
| Edge | [Descargar paquete Edge](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.15/novdora-edge-1.2.15.zip) | [novdora-edge-1.2.15.zip](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.15/novdora-edge-1.2.15.zip) |
| Firefox | [Descargar paquete Firefox](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.15/novdora-firefox-1.2.15.zip) | [novdora-firefox-1.2.15.zip](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.15/novdora-firefox-1.2.15.zip) |

> v1.2.9 es la actualización de marca Novdora (nav-man pasa a llamarse Novdora; el sitio se mudó a novdora.uk).
> Chrome Web Store ya está publicado (Novdora — Private Start Page). Si la revisión de la tienda va por detrás de GitHub Releases, usa el paquete sin conexión v1.2.15 o la página Releases.
> Firefox también está en AMO (listado existente, actualmente llamado “nav-man — Private Start Page”): https://addons.mozilla.org/en-US/firefox/addon/nav-man-private-start-page/. Edge Add-ons aún no está publicado; usa por ahora el paquete de GitHub Release.

### Instalar el paquete sin conexión

**Chrome / Edge**

1. Descarga y descomprime `novdora-chrome-<version>.zip` o `novdora-edge-<version>.zip`.
2. Abre `chrome://extensions` (o `edge://extensions`) y activa el modo desarrollador.
3. Pulsa «Cargar expansión descomprimida / Load unpacked» y elige la carpeta descomprimida.
4. Abre una nueva pestaña: Novdora la ocupa.

**Firefox (142 o superior)**

1. Descarga y descomprime `novdora-firefox-<version>.zip`.
2. Abre `about:debugging#/runtime/this-firefox`.
3. Pulsa «Cargar complemento temporal / Load Temporary Add-on» y elige `manifest.json` de la carpeta descomprimida.
4. Una nueva pestaña abre Novdora. Los complementos temporales se eliminan al reiniciar; para uso durable espera la versión firmada por AMO (o desactiva la firma en Developer Edition / Nightly).
5. El paquete de Firefox usa una página de eventos MV3 (`background.scripts`), versión mínima `142.0`; la declaración de recolección de datos está en «Privacidad y permisos».

### Historial de versiones

Los artefactos completos están en cada GitHub Release. Las versiones anteriores a v1.2.8 publicaban solo Chrome; desde v1.2.8 se publican las tres plataformas (Chrome / Edge / Firefox).

| Versión | Artefactos | Novedades |
|---|---|---|
| [v1.2.15](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.15) | Chrome / Edge / Firefox | **Correcciones de popup e inicio de sesión**: popup de acción fijo de 360px, selector de grupos en árbol y cierre automático al guardar; el inicio de sesión de la extensión reutiliza el formulario integrado con Google; el popup detecta automáticamente el idioma del navegador. |
| [v1.2.14](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.14) | Chrome / Edge / Firefox | **Aviso Pro de widgets corregido**: al añadir un widget sin ser miembro ahora se muestra un toast ligero sobre el diálogo de ajustes en lugar de una barra de error roja. |
| [v1.2.13](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.13) | Chrome / Edge / Firefox | **Más proveedores de IA** (15+ compatibles con OpenAI, con logos, BYOK). **La organización con IA y la limpieza de seguimiento son gratis** (sin Premium). Textos de landing/precios alineados con los derechos reales; capturas de tienda actualizadas. |
| [v1.2.10](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.10) | Chrome / Edge / Firefox + escritorio y móvil | **Página Explore**: colecciones curadas por profesión e interés (11 personas, 344 enlaces, guardado con un clic); **blog integrado** multilingüe; **clientes nativos de escritorio y móvil** (macOS / Windows / Linux / Android); **organizar y renombrar con IA** con tu propia API key; **widgets del espacio de trabajo y clima** (función de miembro); calculadora y herramientas locales ampliadas; animaciones de entrada escalonadas y transiciones de menú |
| [v1.2.9](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.9) | Chrome / Edge / Firefox | **Actualización de marca Novdora**: nav-man pasa a Novdora; la extensión y el sitio se mudan a novdora.uk; sistema de diseño Route en todo el sitio; rediseño editorial de la landing; interfaz en 13 idiomas, gestión de suscripciones y eliminación de cuenta; rediseño del login con corrección de Turnstile; mejoras de ajustes |
| [v1.2.8](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.8) | Chrome / Edge / Firefox | Paquetes e instalación para Edge / Firefox; asistente de migración Raindrop HTML/CSV, Pocket CSV y HTML estándar; sistema de etiquetas con búsqueda `#etiqueta` / `tag:` / frase exacta; `share_target` PWA móvil y panel de añadido rápido; comprobador de enlaces rotos con búsqueda en archive.org; capacidad de sincronización medida (10MB ≈ 171,800 marcadores); política de reembolsos, términos y capturas / demo reales de la landing |
| [v1.2.7](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.7) | Chrome | Frontend más reciente con membresía / sincronización; mantenimiento de cumplimiento para la tienda |
| [v1.2.6](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.6) | Chrome | Interfaz en japonés y coreano — 10 idiomas en total |
| [v1.2.5](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.5) | Chrome | Tres packs de temas de miembro (Dorado / Terciopelo / Porcelana) |
| [v1.2.4](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.4) | Chrome | Se elimina el permiso `tabs`; el popup usa `activeTab` para leer solo la pestaña activa; corrección de cumplimiento de permisos |
| [v1.2.3](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.3) | Chrome | Llamadas directas a la API de permisos y puerta de empaquetado con cumplimiento; última interfaz, mercado de herramientas, membresía y sincronización automática |
| [v1.2.2](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.2) | Chrome | La búsqueda usa el motor predeterminado del navegador (`chrome.search.query`) cuando falla en enlaces locales — sin motor fijado |
| [v1.2.1](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.1) | Chrome | La obtención de metadatos por sitio pasa a concesiones en tiempo de ejecución (`optional_host_permissions`); flujo de inicio de sesión mejorado |
| [v1.1.0](https://github.com/OwenGitHub1/novdora/releases/tag/v1.1.0) | Chrome | Guardado rápido desde el popup de la barra y gestión de grupos de pestañas |
| [v1.0.0](https://github.com/OwenGitHub1/novdora/releases/tag/v1.0.0) | Chrome | Primera versión pública: espacio de trabajo de nueva pestaña, grupos anidados, almacenamiento local y búsqueda básica |

## Apps de escritorio y móvil

Clientes nativos con runtime nsh que comparten almacenamiento, temas y sincronización con la web.

| Plataforma | Paquete |
|---|---|
| macOS (Apple silicon) | [Novdora-macos-1.2.10.zip](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.10/Novdora-macos-1.2.10.zip) |
| Windows | [Novdora-windows-1.2.10.zip](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.10/Novdora-windows-1.2.10.zip) |
| Linux | [Novdora-linux-1.2.10.tar.gz](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.10/Novdora-linux-1.2.10.tar.gz) |
| Android | [Novdora-android-1.2.10.apk](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.10/Novdora-android-1.2.10.apk) |

## Funciones

- **Espacio de trabajo de nueva pestaña**: una pestaña nueva abre Novdora directamente, sin conexión; búsqueda en el espacio, enlaces frecuentes, grupos y registros de uso reciente.
- **Migración de marcadores**: HTML de Chrome / Firefox / Edge, Raindrop HTML / CSV, Pocket CSV y HTML Netscape estándar; la fuente se detecta automáticamente, se conservan la jerarquía de carpetas y las etiquetas, y la importación puede fusionar o crear un grupo raíz aparte.
- **Grupos y etiquetas**: anidación ilimitada, organización arrastrando, favoritos, apertura masiva y modo masivo; cada enlace puede llevar etiquetas, las tarjetas muestran `#etiquetas` y el espacio filtra por etiqueta con un clic.
- **Búsqueda**: búsqueda sin conexión por título, URL, grupo y etiqueta; filtros exactos `#etiqueta`, `tag:etiqueta`, `tag:"etiqueta de varias palabras"` y frases entre comillas, combinados con AND.
- **Guardado rápido**: el icono de la barra abre un panel precargado con título, URL e icono de la pestaña activa; los marcadores existentes se pueden actualizar. Solo se lee la pestaña activa.
- **Guardado móvil**: `share_target` PWA acepta enlaces desde el menú compartir del sistema; panel inferior de añadido rápido y botón flotante con pegado del portapapeles, grupos y etiquetas.
- **Comprobador de enlaces rotos**: sondea por dominio y reporta vivo / muerto / desconocido; cada enlace muerto ofrece «Buscar en archive.org» en Wayback Machine.
- **Herramientas locales**: generador de códigos QR, codificación Base64 y más — los datos no salen del dispositivo.
- **Explore**: colecciones de enlaces curadas por profesión e interés — desarrollador, diseño, IA, videojuegos, investigación y estudio, producto y operaciones, escritura y creación, datos y finanzas, derecho, creadores de contenido, vida y entretenimiento; guarda los enlaces de cualquier colección con un clic.
- **Blog**: blog integrado y multilingüe — notas de producto y recopilaciones de enlaces (pódcasts recomendados, herramientas de bioinformática, resumen de papers de segmentación).
- **Apps nativas**: clientes de escritorio y móvil (macOS, Windows, Linux, Android) con runtime nsh; comparten almacenamiento, temas y sincronización con la web.
- **Organizar y renombrar con IA**: propone grupos y limpia títulos con tu propia API key (OpenAI, DeepSeek, Gemini o cualquier endpoint compatible con OpenAI); las peticiones van solo al proveedor configurado.
- **Temas e idiomas**: claro / oscuro / sistema, más packs de temas de miembro; la interfaz admite English, 简体中文, 繁體中文, Español, Français, Deutsch, Português, Русский, العربية, Tiếng Việt, Bahasa Indonesia, 日本語, 한국어.
- **Sincronización y copias**: exportar / restaurar JSON y WebDAV; inicia sesión para activar Novdora Cloud y las 10 últimas versiones en la nube.
  - Capacidad medida (50,000 marcadores mixtos, ~61 B/entrada gzip): **10MB ≈ 171,800 marcadores**; el nivel gratis 100KB ≈ 1,677. Los conteos reales varían según títulos, URL, descripciones y etiquetas.
- **Membresía opcional**: las funciones core son gratis para siempre; los miembros desbloquean sincronización e historial de 10MB, proxy de metadatos, comprobador de enlaces, herramientas ilimitadas y packs de temas (pago vía Creem, activación al pagar; reembolso de 14 días en la primera compra).

## Privacidad y permisos

- **Local-first**: los datos core (marcadores, grupos, etiquetas, ajustes) quedan en el almacenamiento local del navegador / extensión (IndexedDB); sin anuncios ni SDK de analítica de terceros.
- **Cuenta opcional**: los datos solo se envían a un servicio al iniciar sesión, activar la sincronización o configurar WebDAV; cierra sesión, desactiva la sincronización, exporta JSON o borra los datos locales cuando quieras.
- **Permisos mínimos de la extensión**:
  - `activeTab`: lee la pestaña activa solo al pulsar el icono, para el guardado rápido;
  - `clipboardRead` / `clipboardWrite`: solo al pulsar pegar / copiar;
  - `search`: solo cuando la búsqueda no encuentra enlaces locales — usa el motor predeterminado, nunca uno fijado;
  - `host_permissions` solo `https://auth.owenonline.uk/*` para inicio de sesión, sincronización y proxy de metadatos;
  - los detalles por sitio usan `optional_host_permissions`, solicitados por origen al hacer clic;
  - sin permisos amplios `tabs`, `history` ni `bookmarks`; sin scripts de contenido.
- **Declaración de datos de Firefox** (`data_collection_permissions.required`):
  - `authenticationInfo`: identificador de cuenta y token para el inicio OIDC y la verificación de token vía auth.owenonline.uk al iniciar sesión;
  - `bookmarksInfo`: marcadores, grupos, etiquetas y ajustes comprimidos que solo se suben con sesión iniciada y Novdora Cloud o WebDAV activados; si no, solo local.
  - Sin historial de navegación, otras pestañas, ubicación ni identificadores publicitarios.

## Comentarios y soporte

- Problemas: [Issues](https://github.com/OwenGitHub1/novdora/issues)
- Correo: support@owenonline.uk
- Licencia y distribución: las herramientas de desarrollador de este repositorio usan la licencia MIT (ver LICENSE); el código de la aplicación web y del servidor de sincronización Novdora se mantiene en privado. Descarga los paquetes de la extensión desde Releases o las tiendas oficiales.