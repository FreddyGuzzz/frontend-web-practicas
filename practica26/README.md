# Practica 26

**1. Que hace Ionic y que hace Capacitor y por que se necesitan los dos**
Ionic nomas se encarga de la vista, te da componentes como `<ion-header>`, `<ion-card>` o `<ion-button>` para que la app de Angular tenga pinta de aplicacion movil y no de pagina normal. Capacitor es el que envuelve toda la web dentro de un proyecto de Android usando un WebView para poder sacar el APK, y aparte trae los plugins para usar cosas del telefono como la camara o guardar datos. Se ocupan los dos porque con puro Ionic no puedes compilar el APK ni acceder a funciones nativas, y con puro Capacitor tendrias que estilizar todo a mano.

**2. Que hace `Preferences.set` en el navegador y que hace en Android**
En el navegador guarda el JSON en `localStorage` con el prefijo de Capacitor, en DevTools dentro de Application > Local Storage aparece justo como `CapacitorStorage.credencial`. En Android ya no usa el navegador para guardar eso, sino `SharedPreferences` del sistema, y por eso al cerrar la app y volverla a abrir sigue saliendo la credencial.

**3. Diferencia con la app de React Native (Practica 25)**
En la practica 25 React Native convierte los componentes a vistas nativas reales de Android, ahi no existe HTML ni CSS. Aca con Ionic y Capacitor la app es hibrida, sigue siendo el mismo Angular con HTML y CSS corriendo adentro de un WebView en el APK.

**4. Que hay en `android/app/src/main/assets/public/` y de donde salio**
Esta toda la app web ya compilada: el `index.html`, el archivo `main-*.js`, los `chunk-*.js`, los estilos CSS, el `favicon.ico` y `avatar.svg`. Eso salio de la carpeta `dist/credencial/browser` que genera `ng build`, y Capacitor lo copio automaticamente ahi cuando corri `npx cap add android`.

**5. Por que hay que correr `npx cap sync` despues de cambiar el codigo**
Porque Gradle arma el APK usando los archivos que estan copiados en `android/app/src/main/assets/public/`, no los de `src/` ni `dist/`. Si editas el codigo y corres `ng build` pero no corres `npx cap sync`, el proyecto de Android se queda con la version vieja y el APK no trae tus cambios. Aparte tambien actualiza los plugins nativos si agregas alguno.
