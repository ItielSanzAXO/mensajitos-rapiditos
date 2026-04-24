import { useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { APP_COLORS, APP_DIMENS, APP_STRINGS } from '@/constants/resources';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { fetchChatThreads } from '@/services/api';
import { ChatThread } from '@/types/chat';

export default function ChatsListScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'light';
  const palette = Colors[colorScheme];

  const [threads, setThreads] = useState<ChatThread[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadThreads = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await fetchChatThreads();
      setThreads(data);
    } catch {
      setError(APP_STRINGS.errorLoadingMessages);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadThreads();
  }, [loadThreads]);

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: palette.background }]} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <IconSymbol size={28} name="message.fill" color={APP_COLORS.paletteB} />
          <ThemedText type="title">{APP_STRINGS.chatTitle}</ThemedText>
        </View>
        <ThemedText>{APP_STRINGS.chatSubtitle}</ThemedText>
      </View>

      {loading ? (
        <View style={styles.centerContent}>
          <ThemedText>{APP_STRINGS.listLoading}</ThemedText>
        </View>
      ) : error ? (
        <View style={styles.centerContent}>
          <ThemedText>{error}</ThemedText>
          <Pressable style={[styles.retryButton, { borderColor: palette.icon }]} onPress={loadThreads}>
            <ThemedText>{APP_STRINGS.retryButton}</ThemedText>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={threads}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={<ThemedText>{APP_STRINGS.chatsEmpty}</ThemedText>}
          renderItem={({ item }) => (
            <Pressable
              style={[styles.threadCard, { borderColor: palette.icon, backgroundColor: APP_COLORS.paletteA }]}
              onPress={() =>
                router.push({
                  pathname: '/chat/[id]',
                  params: { id: item.id, title: item.title },
                })
              }>
              <View style={styles.threadTopRow}>
                <View style={styles.threadNameRow}>
                  <IconSymbol size={18} name="person.fill" color="#0e2d3f" />
                  <ThemedText type="defaultSemiBold" style={styles.threadTitle}>
                    {item.title}
                  </ThemedText>
                </View>
                {item.unreadCount > 0 ? (
                  <View style={styles.unreadBadge}>
                    <ThemedText style={styles.unreadText}>{item.unreadCount}</ThemedText>
                  </View>
                ) : null}
              </View>

              <ThemedText numberOfLines={2} style={styles.previewText}>
                {item.preview}
              </ThemedText>
            </Pressable>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: APP_DIMENS.screenPadding,
  },
  header: {
    marginBottom: APP_DIMENS.gapMd,
    gap: 6,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  listContent: {
    gap: APP_DIMENS.gapSm,
    paddingBottom: APP_DIMENS.gapMd,
  },
  centerContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  retryButton: {
    marginTop: APP_DIMENS.gapSm,
    borderWidth: 1,
    borderRadius: APP_DIMENS.radiusSm,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  threadCard: {
    borderWidth: 1,
    borderRadius: 16,
    padding: APP_DIMENS.cardPadding,
    shadowColor: APP_COLORS.shadow,
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 2,
  },
  threadTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  threadNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 6,
  },
  threadTitle: {
    flex: 1,
    color: '#0e2d3f',
    paddingRight: 8,
  },
  previewText: {
    color: '#173042',
  },
  unreadBadge: {
    minWidth: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: APP_COLORS.paletteD,
    paddingHorizontal: 6,
  },
  unreadText: {
    color: '#24430e',
    fontWeight: '700',
  },
});
