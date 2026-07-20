# Portal de Noticias - DigitalData

Este es un proyecto de un portal de noticias con renderizado según una categoría seleccionada, panel de administración, cotización del dólar en tiempo real y modo oscuro / modo claro.

---

## Cómo Ejecutar el Proyecto

### Opción 1: GitHub Pages

Accede directamente desde:
https://paulinaguers.github.io/TP_TallerdeInternet1_ind/

### Opción 2: Abrir directamente en el navegador

Para visualizar e interactuar con el portal de noticias localmente:

1. Descargue o clone la carpeta completa del proyecto.
2. Asegúrese de mantener la estructura de directorios intacta (css/, js/ y assets/).
3. Haga doble clic sobre el archivo **index.html** para abrir el portal en cualquier navegador web moderno (Chrome, Edge, Opera).
4. Ya puede realizar modificaciones locales al repositorio.

---

## Credenciales de Administrador

Este proyecto utiliza la API externa DummyJSON para la autenticación.
El link de la misma es el siguiente: https://dummyjson.com/docs/auth#auth-login

* Usuario: emilys
* Contraseña: emilyspass

### Cómo acceder al panel de admin

1. Abra el proyecto en su navegador
2. Haga clic en **"Loguearse"** en el menú superior
3. Ingrese las credenciales indicadas
4. Accederá al panel de administración

### Funciones del panel

* Agregar nuevas noticias
* Editar noticias existentes
* Eliminar noticias
* Volver a la pagina pricipal
* Cerrar sesión

---

## Cotización del dolar

*La API consultada fue la siguiente: https://bluelytics.com.ar/#!/api

---

## Estructura del Proyecto

El proyecto está organizado en diferentes carpetas para facilitar su mantenimiento:

* css/: contiene los estilos visuales del sitio (colores, tipografías y diseño).
* js/: incluye la lógica y funcionalidades dinámicas (interacción, botonera de categorías, autenticación y gestión de noticias).
* assets/: almacena recursos multimedia como imágenes e íconos.
* index.html: punto de entrada principal del sitio.
* admin.html: vista correspondiente al panel de administración.
