import * as Linking from 'expo-linking';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Switch, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { APP_COLORS, APP_CONFIG, APP_DIMENS, APP_STRINGS } from '@/constants/resources';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useAppTheme } from '@/providers/app-theme-provider';

export default function ProfileTabScreen() {
  const { darkModeEnabled, setDarkModeEnabled, username, setUsername } = useAppTheme();
  const colorScheme = useColorScheme() ?? 'light';
  const palette = Colors[colorScheme];
  const [draftName, setDraftName] = useState(username);

  useEffect(() => {
    setDraftName(username);
  }, [username]);

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: palette.background }]} edges={['top', 'left', 'right']}>
      <View style={styles.headerRow}>
        <IconSymbol size={28} name="person.fill" color={APP_COLORS.paletteB} />
        <ThemedText type="title">{APP_STRINGS.profileTitle}</ThemedText>
      </View>

      <View style={[styles.card, { borderColor: palette.icon, backgroundColor: APP_COLORS.paletteA }]}> 
        <ThemedText type="defaultSemiBold">{APP_STRINGS.profileGreeting}</ThemedText>
        <TextInput
          value={draftName}
          onChangeText={setDraftName}
          placeholder={APP_STRINGS.profileEditPlaceholder}
          placeholderTextColor={palette.icon}
          style={[styles.nameInput, { borderColor: palette.icon, color: palette.text }]}
        />
        <Pressable
          style={[styles.saveButton, { borderColor: palette.icon, backgroundColor: APP_COLORS.paletteD }]}
          onPress={() => {
            const finalName = draftName.trim() || APP_CONFIG.demoUserName;
            setUsername(finalName);
            setDraftName(finalName);
          }}>
          <ThemedText type="defaultSemiBold">{APP_STRINGS.saveNameButton}</ThemedText>
        </Pressable>
      </View>

      <View style={[styles.card, { borderColor: palette.icon, backgroundColor: APP_COLORS.paletteC }]}> 
        <ThemedText type="subtitle">{APP_STRINGS.supportTitle}</ThemedText>
        <Pressable
          style={[styles.supportButton, { borderColor: palette.icon, backgroundColor: APP_COLORS.paletteD }]}
          onPress={() => Linking.openURL(APP_CONFIG.supportUrl)}>
          <ThemedText type="link">{APP_STRINGS.supportButton}</ThemedText>
        </Pressable>
      </View>

      <View style={[styles.card, { borderColor: palette.icon, backgroundColor: APP_COLORS.paletteB }]}> 
        <View style={styles.switchRow}>
          <ThemedText>{APP_STRINGS.darkModeLabel}</ThemedText>
          <Switch value={darkModeEnabled} onValueChange={setDarkModeEnabled} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: APP_DIMENS.screenPadding,
    gap: APP_DIMENS.gapMd,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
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
  nameInput: {
    borderWidth: 1,
    borderRadius: APP_DIMENS.radiusSm,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  saveButton: {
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
