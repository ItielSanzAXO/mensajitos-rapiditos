# 💬 Mensajitos Rápiditos

Una app de chat moderna y funcional desarrollada con **React Native + Expo** para demostrar prototipado rápido de aplicaciones móviles con características avanzadas.

---

## 🎯 Acerca del Proyecto

**Mensajitos Rápiditos** es un prototipo funcional de aplicación de mensajería que integra:

- ✅ **UI moderna** con diseño responsivo (ConstraintLayout-like con Flexbox)
- ✅ **Sistema de chats** con 2 conversations demostrativas
- ✅ **Perfil de usuario** con edición de nombre y tema oscuro
- ✅ **Notificaciones locales** con sonido y vibración
- ✅ **Persistencia de datos** con AsyncStorage
- ✅ **Interacciones avanzadas** como long-press para reacciones y eliminación
- ✅ **Navegación fluida** con Expo Router

---

## 🚀 Pasos Iniciales

### 1. Clonar o descargar el proyecto

```bash
git clone https://github.com/ItielSanzAXO/mensajitos-rapiditos.git
cd mensajitos-rapiditos
```

### 2. Instalar dependencias

```bash
npm install
```

O si prefieres usar yarn:

```bash
yarn install
```

### 3. Iniciar el servidor de desarrollo

```bash
npx expo start --clear
```

---

## 📱 Cómo Abrir la App

### **Opción A: Expo Go (La más fácil - ¡SIN instalar SDK!)**

1. **Descarga Expo Go** en tu teléfono:
   - [Android - Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - [iOS - App Store](https://apps.apple.com/app/expo-go/id982107779)

2. **Escanea el código QR** que aparece en la terminal

3. ¡La app se abre automáticamente en tu teléfono!

**Nota:** En Expo Go, las notificaciones mostrarán una alerta + vibración (fallback). Para notificaciones con sonido real, usa la Opción B.

### **Opción B: Development Build (Notificaciones con sonido real)**

Requiere Android Studio instalado:

```bash
# Configurar Android SDK (automático):
.\Setup-Android-SDK.ps1

# Compilar e instalar en dispositivo/emulador:
npx expo run:android
```

Luego presiona "Simular mensaje entrante" para probar notificaciones con sonido real.

### **Opción C: Web (Desarrollo rápido)**

```bash
# En la terminal cuando expo start esté corriendo, presiona:
w
```

La app se abre en http://localhost:8082

---

## 🛠️ Stack Tecnológico

| Tecnología | Versión | Descripción |
|-----------|---------|------------|
| **React Native** | 0.81.5 | Framework base para móvil |
| **Expo** | 54.0.33 | Managed development platform |
| **Expo Router** | Latest | Navegación file-based routing |
| **TypeScript** | Latest | Type-safe development |
| **AsyncStorage** | 2.2.0 | Persistencia local |
| **Expo Notifications** | 0.32.16 | Notificaciones locales |
| **React Compiler** | Enabled | Optimización automática |

---

## 📂 Estructura del Proyecto

```
mensajitos-rapiditos/
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx        # Tab navigation (Chats, Perfil)
│   │   ├── index.tsx           # Pantalla de Chats
│   │   └── profile.tsx         # Pantalla de Perfil
│   ├── chat/
│   │   └── [id].tsx            # Pantalla de conversación
│   ├── _layout.tsx             # Root layout + AppThemeProvider
│   └── modal.tsx
├── components/
│   ├── message-item.tsx        # Componente de mensaje
│   └── ui/
│       └── icon-symbol.tsx     # Mapeo de iconos
├── providers/
│   └── app-theme-provider.tsx  # Context global (tema, usuario)
├── services/
│   ├── api.ts                  # Fetch de chats y mensajes
│   └── notifications.ts        # Configuración de notificaciones
├── constants/
│   ├── theme.ts                # Colores y tema
│   └── resources.ts            # Strings, paleta, configuración
├── types/
│   └── chat.ts                 # Interfaces TypeScript
└── package.json
```

---

## ⚙️ Características Principales

### 📬 Pantalla de Chats
- Lista de 2 chats demostrativosicaos ("Mensajes rapioditos", "Punky")
- Vista previa de último mensaje
- Navegación a conversación completa

### 💬 Pantalla de Conversación
- Envío y recepción de mensajes
- **Long-press** en mensaje: panel de reacciones y eliminar
- Botón "Simular mensaje entrante" para pruebas
- Notificaciones locales configuradas

### 👤 Pantalla de Perfil
- Editar nombre de usuario (persiste)
- Toggle de **Dark Mode** (persiste)
- Enlace a soporte: https://www.iztapalapa.tecnm.mx

### 🎨 Tema y Colores
- Paleta personalizada: `#6ea5ca`, `#45bdd7`, `#2fd4cf`, `#abf38e`
- Dark mode automático y manual
- SafeArea para notches y navigation bars

---

## 🔧 Comandos Disponibles

```bash
# Iniciar desarrollo
npx expo start

# Compilar para Android
npx expo run:android

# Compilar para iOS (requiere Mac)
npx expo run:ios

# Lint del código
npm run lint

# Reset del proyecto (cuidado!)
npm run reset-project

# Configurar Android SDK (Windows)
.\Setup-Android-SDK.ps1
```

---

## 📖 Guías Incluidas

- **[GUIA_RAPIDA.md](./GUIA_RAPIDA.md)** - Resumen rápido y troubleshooting
- **[COMO_ABRIR_LA_APP.md](./COMO_ABRIR_LA_APP.md)** - Instrucciones detalladas
- **[Setup-Android-SDK.ps1](./Setup-Android-SDK.ps1)** - Script de configuración automática

---

## 🐛 Troubleshooting

**"No puedo conectarme al QR"**
- Verifica que PC y teléfono estén en la misma red WiFi
- Intenta: `ping 192.168.1.84` (usa tu IP local)

**"Las notificaciones no funcionan"**
- En Expo Go: Verás alerta + vibración (es lo esperado)
- Para sonido real: Usa Development Build

**"Metro bundler está lento"**
- Presiona `c` en la terminal para limpiar cache
- O ejecuta: `npx expo start --clear`

**"Errores de dependencias"**
```bash
npm install expo-notifications
npx expo install
```

---

## 📚 Recursos Útiles

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Docs](https://reactnative.dev/)
- [Expo Router Guide](https://docs.expo.dev/router/introduction/)
- [TypeScript in React Native](https://www.typescriptlang.org/)

---

## 📝 Licencia

Este proyecto es un prototipo educativo. Úsalo libremente con fines de aprendizaje y desarrollo.

---

**¿Necesitas ayuda?** Consulta [GUIA_RAPIDA.md](./GUIA_RAPIDA.md) o ejecuta: `npx expo start`
