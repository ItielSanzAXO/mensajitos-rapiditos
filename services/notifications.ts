import Constants from 'expo-constants';
import { Platform } from 'react-native';

import { APP_COLORS } from '@/constants/resources';

let hasConfiguredHandler = false;

export type NotificationDeliveryStatus =
  | 'scheduled'
  | 'unsupported-environment'
  | 'module-unavailable';

async function getNotificationsModule() {
  if (Constants.appOwnership === 'expo') {
    // Expo Go does not support all notification features in SDK 53+.
    return null;
  }

  const module = await import('expo-notifications');

  if (!hasConfiguredHandler) {
    module.setNotificationHandler({
      handleNotification: async () => ({
        shouldPlaySound: true,
        shouldSetBadge: false,
        shouldShowBanner: true,
        shouldShowList: true,
      }),
    });
    hasConfiguredHandler = true;
  }

  return module;
}

export async function configureNotifications(): Promise<boolean> {
  const Notifications = await getNotificationsModule();
  if (!Notifications) {
    return false;
  }

  const settings = await Notifications.getPermissionsAsync();
  let granted = settings.granted;

  if (!granted) {
    const requested = await Notifications.requestPermissionsAsync();
    granted = requested.granted;
  }

  if (!granted) {
    return false;
  }

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('messages', {
      name: 'Mensajes',
      importance: Notifications.AndroidImportance.HIGH,
      vibrationPattern: [0, 250, 250, 250],
      sound: 'default',
      lightColor: APP_COLORS.notificationLight,
    });
  }

  return true;
}

export async function notifyIncomingMessage(title: string, body: string): Promise<boolean> {
  const Notifications = await getNotificationsModule();
  if (!Notifications) {
    return false;
  }

  await Notifications.scheduleNotificationAsync({
    content: {
      title,
      body,
      sound: 'default',
    },
    trigger: null,
  });

  return true;
}

export async function notifyIncomingMessageWithStatus(
  title: string,
  body: string
): Promise<NotificationDeliveryStatus> {
  if (Constants.appOwnership === 'expo') {
    return 'unsupported-environment';
  }

  const delivered = await notifyIncomingMessage(title, body);
  return delivered ? 'scheduled' : 'module-unavailable';
}
