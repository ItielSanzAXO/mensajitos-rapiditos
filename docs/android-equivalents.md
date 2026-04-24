# Equivalencias Android nativo en este prototipo Expo

Este repositorio usa React Native con Expo, por lo tanto no existen archivos XML de layout ni resources Android.

Para cubrir los mismos objetivos funcionales:

- ConstraintLayout -> composicion con Flexbox y StyleSheet en la pantalla principal.
- RecyclerView -> FlatList para renderizar la lista de mensajes.
- CardView -> View estilizada con borde, radius, elevation y sombra para el area de entrada.
- colors.xml, dimens.xml, strings.xml -> centralizacion en constants/resources.ts y constants/theme.ts.
- Explicit Intent (putExtra) -> router.push con params en expo-router.
- Implicit Intent (ACTION_VIEW) -> Linking.openURL para abrir navegador del dispositivo.

Con esto se mantiene el comportamiento solicitado usando el stack real del proyecto.
