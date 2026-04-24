# GUÍA RÁPIDA: Abrir la App

## 🚀 INICIO RÁPIDO (SIN instalar nada más)

### Opción A: Usa el QR code que ves en la pantalla

```
El servidor está corriendo. En la terminal ves:
├─ QR code (grande)
└─ Dice: "Scan the QR code above..."
```

**En tu teléfono:**
1. Abre **Expo Go** (descarga gratis si no la tienes)
2. Toca el ícono de **cámara** (arriba a la derecha)
3. Escanea el **código QR** de la terminal
4. ¡Abre automáticamente en tu teléfono!

### Opción B: Escribir URL manualmente

Si el QR no funciona, en la terminal ves algo como:
```
exp+mensajitos-rapiditos://expo-development-client/?url=http%3A%2F%2F192.168.1.84%3A8082
```

En Expo Go:
1. Toca el **ícono de conexión** (izquierda arriba)
2. Pega la URL en "Enter URL manually"
3. Conecta

---

## 📲 Con teléfono físico Android

**Requisitos:**
- Teléfono Android en **la MISMA red WiFi** que tu PC
- **Expo Go** instalada (Play Store)
- Teléfono desbloqueado

**Pasos:**
1. Abre Expo Go
2. Toca cámara (🎥)
3. Escanea el QR de la terminal
4. ✅ Listo!

**Para probar Notificaciones:**
- Abre un chat
- Toca "Simular mensaje entrante" 
- Verás alerta + vibración (en Expo Go es así)

---

## ⚙️ Con Android Emulator (sin teléfono)

**Requisitos:**
- Android Studio instalado
- Emulador creado y ejecutándose

**Pasos:**
1. Abre emulador desde Android Studio
2. En terminal, presiona: **`a`** (open Android)
3. Expo instalará la app automáticamente
4. Prueba notificaciones

---

## 🎧 Para Notificaciones CON SONIDO Real

Necesitas Development Build (no Expo Go). 

Ejecuta en terminal:
```powershell
# Si no tienes Android SDK instalado:
.\Setup-Android-SDK.ps1

# Luego:
npx expo run:android
```

---

## ❓ Troubleshooting

**"No puedo conectarme al QR"**
- Verifica que PC y teléfono estén en **misma red WiFi**
- Intenta hacer ping: `ping 192.168.1.84` (usa tu IP)

**"Expo Go se cierra al abrir la app"**
- Presiona `r` en la terminal para reload
- Comprueba que no hay errores en la terminal

**"¿Cómo paro el servidor?"**
- Presiona `Ctrl+C` en la terminal

---

## 📝 URLs útiles

| Recurso | Link |
|---------|------|
| Descargar Expo Go | https://play.google.com/store/apps/details?id=host.exp.exponent |
| Android Studio | https://developer.android.com/studio |
| Documentación | https://docs.expo.dev |
| Tu app | http://localhost:8082 (web) |

---

¡Que disfrutes probando Mensajitos Rápiditos! 🎉
