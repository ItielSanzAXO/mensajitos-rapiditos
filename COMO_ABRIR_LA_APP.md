# Cómo Abrir la App - Mensajitos Rápiditos

## ✅ El servidor ya está corriendo

El servidor de desarrollo está activo en **puerto 8082** y esperando por ti.

---

## **OPCIÓN 1: Usar Expo Go (La más fácil - ¡SIN instalar SDK!)**

### Requisitos:
- **Smartphone Android o iOS**
- **App Expo Go** instalada (descargar gratis desde Play Store o App Store)

### Pasos:
1. **Abre Expo Go** en tu teléfono
2. **Escanea el código QR** que aparece en la terminal
3. ¡Listo! La app se abrirá en tu teléfono

**Nota:** En Expo Go, las notificaciones mostrarán una alerta + vibración (fallback). Para notificaciones con sonido real, necesitas Development Build (ver Opción 2).

---

## **OPCIÓN 2: Crear Development Build (Para notificaciones con sonido real)**

### Requisitos:
- **Android Studio** instalado (gratis)
- **Android SDK** configurado
- **Emulador de Android** O **teléfono Android conectado por USB**

### Pasos:

#### Paso 1: Instalar Android Studio
1. Descarga desde: https://developer.android.com/studio
2. Ejecuta el instalador
3. Acepta instalar **Android SDK** cuando te lo pida
4. Anota la ruta de instalación (normalmente: `C:\Users\TuUsuario\AppData\Local\Android\Sdk`)

#### Paso 2: Configurar ANDROID_HOME
Abre PowerShell **como Administrador** y ejecuta:

```powershell
[Environment]::SetEnvironmentVariable("ANDROID_HOME", "C:\Users\TuUsuario\AppData\Local\Android\Sdk", "User")
```

Reemplaza `TuUsuario` con tu usuario de Windows.

#### Paso 3: Reinicia PowerShell
Cierra completamente PowerShell y ábrelo de nuevo.

#### Paso 4: Verifica que funcione
```powershell
adb --version
```

Deberías ver un número de versión. Si funciona, continúa.

#### Paso 5: Conecta tu dispositivo
**Opción A - Emulador Virtual:**
- Abre Android Studio → Device Manager → Crea emulador → Inicia

**Opción B - Teléfono físico:**
- Conecta por USB
- Habilita "Modo de desarrollador" en Configuración
- Ejecuta: `adb devices` (debe aparecer tu teléfono)

#### Paso 6: Compila la app
```powershell
cd E:\mensajitos-rapiditos
npx expo run:android
```

Esto instalará la app en tu dispositivo/emulador.

#### Paso 7: Prueba las notificaciones
- Abre la app
- Ve a tab **Chats**
- Selecciona un chat
- Toca el botón **"Simular mensaje entrante"**
- ✅ Deberías ver notificación del sistema CON SONIDO

---

## **OPCIÓN 3: Si no tienes dispositivo físico ni emulador**

Puedes crear un **APK precompilado** usando EAS (servicio en nube):

```powershell
npm install -g eas-cli
cd E:\mensajitos-rapiditos
eas build:configure
eas build --platform android --local
```

Esto crea un `.apk` que puedes compartir o instalar después.

---

## Resumen Rápido

| Opción | Requisitos | Notificaciones | Tiempo |
|--------|-----------|---|---|
| **Expo Go** | Solo app Expo Go en teléfono | Alerta + vibración | 2 min |
| **Development Build** | Android Studio + SDK | CON SONIDO real ✅ | 15-20 min |
| **EAS Build** | Cuenta Expo (gratis) | CON SONIDO real ✅ | 10 min |

---

## ¿Necesitas ayuda?

Si tienes errores, verifica:
1. El servidor está corriendo: `npx expo start --clear`
2. ANDROID_HOME configurado: `$env:ANDROID_HOME`
3. adb disponible: `adb devices`

¡Éxito! 🚀
