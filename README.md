# Perfil Expo — Laboratorio 3.4 (Guía 8, SENA ADSO)

App en React Native + Expo que implementa el módulo de perfil con
actualización de fotografía (cámara y galería), permisos, estado y
visualización, tal como pide el punto 3.4 de la guía.

## Requisitos previos en tu computador
- Node.js instalado (versión 18 o superior).
- La app **Expo Go** instalada en tu teléfono (Play Store / App Store).
  Debe ser la versión que soporta **Expo SDK 54**.
- El teléfono y el computador conectados a la **misma red Wi-Fi**.

## Pasos para ejecutar

1. Descomprime el proyecto y abre una terminal dentro de la carpeta:
   ```bash
   cd PerfilExpo
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Inicia el servidor de desarrollo:
   ```bash
   npx expo start
   ```

4. Se abrirá una página en el navegador con un **código QR**.
   - Abre la app **Expo Go** en tu teléfono.
   - Android: toca "Scan QR code" dentro de Expo Go.
   - iPhone: escanea el QR directamente con la cámara del teléfono
     (te ofrecerá abrir en Expo Go).

5. La app se compilará y cargará en tu teléfono en unos segundos.

## Si el QR no conecta
- Confirma que el teléfono y el PC estén en la misma red Wi-Fi.
- Si tu red bloquea conexiones LAN (redes de universidad, por ejemplo),
  ejecuta en su lugar:
  ```bash
  npx expo start --tunnel
  ```
  (la primera vez te pedirá instalar el paquete `@expo/ngrok`, acepta).

## Estructura del proyecto
```
PerfilExpo/
├── App.js                     # Punto de entrada
├── app.json                   # Configuración de Expo y permisos
├── babel.config.js
├── package.json
└── screens/
    └── PantallaPerfil.js      # Toda la lógica del laboratorio 3.4
```

## Qué cubre PantallaPerfil.js
- Botón **"Actualizar foto"** que abre un menú con Cámara / Galería / Cancelar.
- Solicitud de permisos con `requestCameraPermissionsAsync` y
  `requestMediaLibraryPermissionsAsync`, con mensaje claro si se rechazan.
- Captura con `launchCameraAsync` y selección con `launchImageLibraryAsync`.
- Indicador de carga (`ActivityIndicator`) mientras se procesa.
- Modal de **confirmación** antes de reemplazar la foto de perfil
  (reto de profundización).
- Cancelar en cualquier punto sin modificar la fotografía actual.
- Manejo de errores con `try/catch` y `Alert`.
- Comentario de ejemplo (`subirFotoAlServidor`) mostrando cómo se
  enviaría el URI por `multipart/form-data` a una API REST — no se
  ejecuta porque no hay servidor real en este laboratorio.
