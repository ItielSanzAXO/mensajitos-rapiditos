import { useLocalSearchParams } from 'expo-router';
import * as Linking from 'expo-linking';
import { Pressable, StyleSheet, Switch, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { APP_COLORS, APP_CONFIG, APP_DIMENS, APP_STRINGS } from '@/constants/resources';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useAppTheme } from '@/providers/app-theme-provider';

export default function ProfileScreen() {
  const { username } = useLocalSearchParams<{ username?: string }>();
  const { darkModeEnabled, setDarkModeEnabled } = useAppTheme();
  const colorScheme = useColorScheme() ?? 'light';
  const palette = Colors[colorScheme];

  const displayName = username ?? APP_CONFIG.demoUserName;

  return (
    <View style={[styles.screen, { backgroundColor: palette.background }]}>
      <ThemedText type="title">{APP_STRINGS.profileTitle}</ThemedText>
      <View style={[styles.card, { borderColor: palette.icon, backgroundColor: palette.background }]}>
        <ThemedText type="defaultSemiBold">{APP_STRINGS.profileGreeting}</ThemedText>
        <ThemedText>{displayName}</ThemedText>
      </View>

      <View style={[styles.card, { borderColor: palette.icon, backgroundColor: palette.background }]}>
        <ThemedText type="subtitle">{APP_STRINGS.supportTitle}</ThemedText>
        <Pressable
          style={[styles.supportButton, { borderColor: palette.icon }]}
          onPress={() => Linking.openURL(APP_CONFIG.supportUrl)}>
          <ThemedText type="link">{APP_STRINGS.supportButton}</ThemedText>
        </Pressable>
      </View>

      <View style={[styles.card, { borderColor: palette.icon, backgroundColor: palette.background }]}>
        <View style={styles.switchRow}>
          <ThemedText>{APP_STRINGS.darkModeLabel}</ThemedText>
          <Switch value={darkModeEnabled} onValueChange={setDarkModeEnabled} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: APP_DIMENS.screenPadding,
    gap: APP_DIMENS.gapMd,
  },
  card: {
    borderWidth: 1,
    borderRadius: APP_DIMENS.radiusMd,
    padding: APP_DIMENS.cardPadding,
    gap: APP_DIMENS.gapSm,
    elevation: 2,
    shadowColor: APP_COLORS.shadow,
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
  },
  supportButton: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: APP_DIMENS.radiusSm,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
