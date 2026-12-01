# Practica 25

**1. Diferencia entre React Native y una pagina web dentro de una app**
En React Native el codigo JS corre en Hermes y al final los `<View>` o `<Text>` si son vistas nativas de Android, igual que una app hecha en Kotlin, por eso tambien puedes usar el GPS o la vibracion directo. En cambio cuando nomas metes una web dentro de una app sigue siendo HTML y CSS corriendo en un WebView, como abrir un navegador escondido.

**2. Archivos de React que se reusaron sin cambios y por que**
Quedaron igualitos `tipos.ts`, `servicios/gimnasio.ts` y `hooks/useClases.ts` porque no tienen nada de HTML ni del DOM, es pura logica de React, tipos y las peticiones con axios. El unico que cambio fue `api.ts` para agarrar la IP desde el `.env`.

**3. Por que en el celular no sirve `http://localhost:3000`**
Porque para el telefono `localhost` es el mismo telefono y ahi no esta el backend, esta en la compu. Si quieres que conecte ocupas poner la IP de tu PC en el `.env` y estar en el mismo Wi-Fi.

**4. Que agrego `expo prebuild` al `AndroidManifest.xml` y de donde salio**
Le puso `usesCleartextTraffic="true"` para que deje hacer peticiones por `http://` sin https, y eso lo saco del plugin `expo-build-properties` que viene en `app.json`. Tambien de ahi mismo, del plugin `expo-location`, metio `ACCESS_FINE_LOCATION` y `ACCESS_COARSE_LOCATION` para el GPS, aparte de `INTERNET` y `VIBRATE` que viene de `expo-haptics`.

**5. Que pasa si se niega el permiso de ubicacion y por que importa**
Nomas muestra "Sin permiso de ubicación" arriba y ya no intenta leer el GPS, las clases siguen saliendo normal. Importa porque cualquiera te puede dar que no al permiso por privacidad o sin querer y no tiene caso que truene toda la app si para ver el catalogo ni se ocupa la ubicacion.
