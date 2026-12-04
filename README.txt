NEXO DIGITAL - Portafolio y tarjeta digital
============================================
Sitio estático (HTML, CSS y JavaScript vanilla). No necesita instalación.

CONTENIDO
  index.html        Página principal
  tarjeta.html      Tarjeta de presentación digital
  css/styles.css    Estilos (colores de marca al inicio, en :root)
  js/script.js      Menú, scroll, animaciones, formulario, tarjeta
  assets/nexo-logo.svg  Logo

1. ABRIR LOCALMENTE
  Descomprime el ZIP y haz doble clic en index.html (o tarjeta.html).
  Opcional, con servidor local:  python3 -m http.server 8000
  y abre http://localhost:8000

2. MODIFICAR TEXTOS Y DATOS DE CONTACTO
  Abre index.html y tarjeta.html con un editor (VS Code, Bloc de notas).
  Busca y reemplaza:
    573117141579                    -> número de WhatsApp (sin + ni espacios)
    +57 311 714 1579                -> número visible
    albarracindiego483@gmail.com    -> correo
    instagram.com/albaricoque.__amg -> tu Instagram
  El número también está en js/script.js (variable WA, formulario de contacto).
  Precios y planes: sección id="planes" en index.html.

3. CAMBIAR IMÁGENES Y LOGO
  Reemplaza assets/nexo-logo.svg por tu logo conservando el nombre,
  o cambia la ruta en el atributo src de las etiquetas <img> y <link rel="icon">.
  Colores: variables --violet, --cyan, --coral, --yellow, --bg en css/styles.css.

4. PUBLICAR EN GITHUB PAGES
  a) Crea una cuenta en https://github.com si no la tienes.
  b) Pulsa "New repository". Nómbralo, por ejemplo, nexo-digital. Déjalo en Public. Crea el repositorio.
  c) Pulsa "uploading an existing file" y arrastra el CONTENIDO de la carpeta
     nexo-digital (index.html, tarjeta.html, README.txt, assets, css, js).
     index.html debe quedar en la raíz del repositorio. Pulsa "Commit changes".

5. ACTIVAR GITHUB PAGES
  a) En el repositorio abre Settings > Pages.
  b) En "Build and deployment" elige Source: "Deploy from a branch".
  c) Branch: main, carpeta: / (root). Pulsa Save.
  d) Espera 1 o 2 minutos. Tu sitio quedará en:
     https://TU-USUARIO.github.io/nexo-digital/
     Tarjeta: https://TU-USUARIO.github.io/nexo-digital/tarjeta.html

NOTAS
  - Los precios son valores iniciales de referencia; dominios, hosting y servicios externos pueden tener costos aparte.
  - Critter Islands no tiene enlace público en el proyecto; añade uno en la tarjeta del proyecto cuando lo tengas.
  - La tipografía Space Grotesk se carga desde Google Fonts; sin conexión se usa una fuente del sistema.
