import { Stack, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
    Alert,
    FlatList,
    Modal,
    Pressable,
    StyleSheet,
    TextInput,
    Vibration,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MessageItem } from '@/components/message-item';
import { ThemedText } from '@/components/themed-text';
import {
    APP_COLORS,
    APP_DIMENS,
    APP_STRINGS,
    SIMULATED_SPANISH_MESSAGES,
} from '@/constants/resources';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useAppTheme } from '@/providers/app-theme-provider';
import { fetchInitialMessages } from '@/services/api';
import {
    configureNotifications,
    notifyIncomingMessageWithStatus,
} from '@/services/notifications';
import { ChatMessage } from '@/types/chat';

const REACTIONS = ['👍', '❤️', '😂', '👏', '🔥'];

export default function ConversationScreen() {
  const { id, title } = useLocalSearchParams<{ id?: string; title?: string }>();
  const { username } = useAppTheme();
  const colorScheme = useColorScheme() ?? 'light';
  const palette = Colors[colorScheme];

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedMessageId, setSelectedMessageId] = useState<string | null>(null);

  const conversationTitle = title ?? APP_STRINGS.conversationTitleFallback;

  const loadMessages = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const initialMessages = await fetchInitialMessages();
      const normalized = initialMessages.slice(0, 10).map((message, index) => ({
        ...message,
        id: `${id ?? 'chat'}-${message.id}`,
        isMine: index % 3 === 0,
      }));
      setMessages(normalized);
    } catch {
      setError(APP_STRINGS.errorLoadingMessages);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadMessages();
  }, [loadMessages]);

  useEffect(() => {
    configureNotifications().catch(() => {
      Alert.alert(APP_STRINGS.notificationPermissionError);
    });
  }, []);

  const selectedMessage = useMemo(
    () => messages.find((message) => message.id === selectedMessageId) ?? null,
    [messages, selectedMessageId]
  );

  const sendMessage = useCallback(() => {
    const text = draft.trim();
    if (!text) {
      return;
    }

    const newMessage: ChatMessage = {
      id: `mine-${Date.now()}`,
      author: username,
      text,
      isMine: true,
    };

    setMessages((prev) => [newMessage, ...prev]);
    setDraft('');
  }, [draft, username]);

  const deleteSelectedMessage = useCallback(() => {
    if (!selectedMessageId) {
      return;
    }

    setMessages((prev) => prev.filter((message) => message.id !== selectedMessageId));
    setSelectedMessageId(null);
  }, [selectedMessageId]);

  const addReactionToSelected = useCallback(
    (reaction: string) => {
      if (!selectedMessageId) {
        return;
      }

      setMessages((prev) =>
        prev.map((message) =>
          message.id === selectedMessageId ? { ...message, reaction } : message
        )
      );
      setSelectedMessageId(null);
    },
    [selectedMessageId]
  );

  const simulateIncomingMessage = useCallback(async () => {
    const randomText =
      SIMULATED_SPANISH_MESSAGES[
        Math.floor(Math.random() * SIMULATED_SPANISH_MESSAGES.length)
      ];

    const simulatedMessage: ChatMessage = {
      id: `simulated-${Date.now()}`,
      author: APP_STRINGS.systemAuthor,
      text: randomText,
      isMine: false,
    };

    setMessages((prev) => [simulatedMessage, ...prev]);

    const status = await notifyIncomingMessageWithStatus(
      APP_STRINGS.notificationTitle,
      randomText
    );

    if (status !== 'scheduled') {
      Vibration.vibrate(250);
      Alert.alert(
        APP_STRINGS.notificationTitle,
        status === 'unsupported-environment'
          ? `${randomText}\n\nEn Expo Go la notificacion local con sonido tiene limitaciones. Usa un Development Build para recibirla en la bandeja con sonido.`
          : randomText
      );
    }
  }, []);

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: palette.background }]} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: `${APP_STRINGS.conversationHeader} ${conversationTitle}` }} />

      {loading ? (
        <View style={styles.centerContent}>
          <ThemedText>{APP_STRINGS.loadingMessages}</ThemedText>
        </View>
      ) : error ? (
        <View style={styles.centerContent}>
          <ThemedText>{error}</ThemedText>
          <Pressable style={[styles.retryButton, { borderColor: palette.icon }]} onPress={loadMessages}>
            <ThemedText>{APP_STRINGS.retryButton}</ThemedText>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={messages}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          inverted
          renderItem={({ item }) => (
            <MessageItem
              message={item}
              selected={item.id === selectedMessageId}
              onLongPress={(message) => setSelectedMessageId(message.id)}
            />
          )}
        />
      )}

      <View style={[styles.inputCard, { borderColor: palette.icon, backgroundColor: APP_COLORS.paletteC }]}>
        <TextInput
          value={draft}
          onChangeText={setDraft}
          placeholder={APP_STRINGS.conversationPlaceholder}
          placeholderTextColor={palette.icon}
          style={[styles.input, { color: palette.text }]}
        />
        <Pressable style={[styles.sendButton, { backgroundColor: APP_COLORS.paletteB }]} onPress={sendMessage}>
          <ThemedText style={styles.sendButtonText}>{APP_STRINGS.sendButton}</ThemedText>
        </Pressable>
      </View>

      <Pressable
        style={[styles.simulationButton, { borderColor: palette.icon, backgroundColor: APP_COLORS.paletteD }]}
        onPress={simulateIncomingMessage}>
        <ThemedText>{APP_STRINGS.notifyButton}</ThemedText>
      </Pressable>

      <Modal visible={selectedMessage != null} transparent animationType="fade">
        <Pressable style={styles.overlay} onPress={() => setSelectedMessageId(null)}>
          <Pressable style={[styles.actionPanel, { backgroundColor: palette.background }]} onPress={() => {}}>
            <View style={styles.actionTopRow}>
              <Pressable style={styles.topAction} onPress={deleteSelectedMessage}>
                <ThemedText style={styles.deleteText}>{APP_STRINGS.deleteSelected}</ThemedText>
              </Pressable>
              <Pressable style={styles.topAction} onPress={() => setSelectedMessageId(null)}>
                <ThemedText>{APP_STRINGS.clearSelection}</ThemedText>
              </Pressable>
            </View>

            <ThemedText type="defaultSemiBold">{APP_STRINGS.longPressTitle}</ThemedText>
            <View style={styles.reactionsRow}>
              {REACTIONS.map((reaction) => (
                <Pressable
                  key={reaction}
                  onPress={() => addReactionToSelected(reaction)}
                  style={[styles.reactionButton, { borderColor: palette.icon }]}>
                  <ThemedText style={styles.reactionText}>{reaction}</ThemedText>
                </Pressable>
              ))}
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: APP_DIMENS.screenPadding,
    gap: APP_DIMENS.gapSm,
  },
  listContent: {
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
  inputCard: {
    borderWidth: 1,
    borderRadius: APP_DIMENS.radiusMd,
    padding: APP_DIMENS.cardPadding,
    flexDirection: 'row',
    alignItems: 'center',
    gap: APP_DIMENS.gapSm,
    shadowColor: APP_COLORS.shadow,
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 2,
  },
  input: {
    flex: 1,
    minHeight: 40,
  },
  sendButton: {
    borderRadius: APP_DIMENS.radiusSm,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  sendButtonText: {
    color: APP_COLORS.white,
  },
  simulationButton: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: APP_DIMENS.radiusSm,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    padding: APP_DIMENS.screenPadding,
  },
  actionPanel: {
    borderRadius: 16,
    padding: APP_DIMENS.cardPadding,
    gap: APP_DIMENS.gapSm,
  },
  actionTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  topAction: {
    paddingVertical: 6,
    paddingHorizontal: 8,
  },
  deleteText: {
    color: '#c92a2a',
    fontWeight: '700',
  },
  reactionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: APP_DIMENS.gapSm,
  },
  reactionButton: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  reactionText: {
    fontSize: 20,
  },
});
