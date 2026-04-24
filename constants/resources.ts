export const APP_STRINGS = {
  chatTitle: 'Mensajitos Rapiditos',
  chatSubtitle: 'Conversa, reacciona y prueba eventos en tiempo real',
  profileButton: 'Abrir perfil',
  inputPlaceholder: 'Escribe un mensaje...',
  sendButton: 'Enviar',
  loadingMessages: 'Cargando mensajes de ejemplo...',
  retryButton: 'Reintentar',
  errorLoadingMessages: 'No se pudieron cargar los mensajes',
  emptyMessages: 'No hay mensajes todavía',
  longPressTitle: 'Opciones del mensaje',
  longPressMessage: 'Elige una acción para este mensaje',
  reactAction: 'Reaccionar',
  deleteAction: 'Eliminar',
  cancelAction: 'Cancelar',
  profileTitle: 'Perfil de Usuario',
  profileGreeting: 'Nombre recibido desde el chat',
  supportTitle: 'Soporte técnico',
  supportButton: 'Abrir web de soporte',
  darkModeLabel: 'Modo oscuro',
  notificationTitle: 'Nuevo mensaje simulado',
  notificationBody: 'Tienes un mensaje nuevo en el chat.',
  notificationPermissionError: 'No se pudieron habilitar las notificaciones',
  notifyButton: 'Simular mensaje entrante',
  profileNavTitle: 'Perfil',
  systemAuthor: 'Sistema',
} as const;

export const APP_CONFIG = {
  apiBaseUrl: 'https://jsonplaceholder.typicode.com',
  supportUrl: 'https://statuspage.io',
  demoUserName: 'Alex Usuario',
  messagesLimit: 12,
  themeStorageKey: 'app_dark_mode_enabled',
} as const;

export const APP_DIMENS = {
  screenPadding: 16,
  cardPadding: 12,
  radiusMd: 14,
  radiusSm: 10,
  gapSm: 8,
  gapMd: 12,
  bubbleMaxWidth: '78%',
} as const;

export const APP_COLORS = {
  white: '#FFFFFF',
  black: '#000000',
  shadow: '#000000',
  notificationLight: '#0A7EA4',
} as const;
