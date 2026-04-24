import { useRouter } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';

import { MessageItem } from '@/components/message-item';
import { ThemedText } from '@/components/themed-text';
import { APP_COLORS, APP_CONFIG, APP_DIMENS, APP_STRINGS } from '@/constants/resources';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { fetchInitialMessages } from '@/services/api';
import { configureNotifications, notifyIncomingMessage } from '@/services/notifications';
import { ChatMessage } from '@/types/chat';

const REACTIONS = ['👍', '❤️', '😂'];

export default function ChatScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'light';
  const palette = Colors[colorScheme];

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const reactionIndexRef = useRef(0);

  const currentUser = APP_CONFIG.demoUserName;

  const loadMessages = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const initialMessages = await fetchInitialMessages();
      setMessages(initialMessages);
    } catch {
      setError(APP_STRINGS.errorLoadingMessages);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMessages();
  }, [loadMessages]);

  useEffect(() => {
    configureNotifications().catch(() => {
      Alert.alert(APP_STRINGS.notificationPermissionError);
    });
  }, []);

  const sendMessage = useCallback(() => {
    const text = draft.trim();
    if (!text) {
      return;
    }

    const newMessage: ChatMessage = {
      id: `mine-${Date.now()}`,
      author: currentUser,
      text,
      isMine: true,
    };

    setMessages((prev) => [newMessage, ...prev]);
    setDraft('');
  }, [currentUser, draft]);

  const reactToMessage = useCallback((id: string) => {
    const nextReaction = REACTIONS[reactionIndexRef.current % REACTIONS.length];
    reactionIndexRef.current += 1;

    setMessages((prev) =>
      prev.map((msg) => (msg.id === id ? { ...msg, reaction: nextReaction } : msg))
    );
  }, []);

  const deleteMessage = useCallback((id: string) => {
    setMessages((prev) => prev.filter((msg) => msg.id !== id));
  }, []);

  const onLongPressMessage = useCallback(
    (message: ChatMessage) => {
      Alert.alert(APP_STRINGS.longPressTitle, APP_STRINGS.longPressMessage, [
        {
          text: APP_STRINGS.reactAction,
          onPress: () => reactToMessage(message.id),
        },
        {
          text: APP_STRINGS.deleteAction,
          style: 'destructive',
          onPress: () => deleteMessage(message.id),
        },
        {
          text: APP_STRINGS.cancelAction,
          style: 'cancel',
        },
      ]);
    },
    [deleteMessage, reactToMessage]
  );

  const simulateIncomingMessage = useCallback(async () => {
    const simulatedMessage: ChatMessage = {
      id: `simulated-${Date.now()}`,
      author: APP_STRINGS.systemAuthor,
      text: APP_STRINGS.notificationBody,
      isMine: false,
    };

    setMessages((prev) => [simulatedMessage, ...prev]);

    await notifyIncomingMessage(APP_STRINGS.notificationTitle, APP_STRINGS.notificationBody);
  }, []);

  const listHeader = useMemo(
    () => (
      <View style={styles.header}>
        <ThemedText type="title">{APP_STRINGS.chatTitle}</ThemedText>
        <ThemedText>{APP_STRINGS.chatSubtitle}</ThemedText>

        <Pressable
          style={[styles.profileButton, { borderColor: palette.icon }]}
          onPress={() =>
            router.push({
              pathname: '/profile',
              params: { username: currentUser },
            })
          }>
          <ThemedText type="link">{APP_STRINGS.profileButton}</ThemedText>
        </Pressable>
      </View>
    ),
    [currentUser, palette.icon, router]
  );

  return (
    <View style={[styles.screen, { backgroundColor: palette.background }]}>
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
          renderItem={({ item }) => (
            <MessageItem message={item} onLongPress={onLongPressMessage} />
          )}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={listHeader}
          ListEmptyComponent={<ThemedText>{APP_STRINGS.emptyMessages}</ThemedText>}
          inverted
        />
      )}

      <View
        style={[
          styles.inputCard,
          {
            backgroundColor: palette.background,
            borderColor: palette.icon,
          },
        ]}>
        <TextInput
          value={draft}
          onChangeText={setDraft}
          placeholder={APP_STRINGS.inputPlaceholder}
          placeholderTextColor={palette.icon}
          style={[styles.input, { color: palette.text }]}
        />
        <Pressable style={[styles.sendButton, { backgroundColor: palette.tint }]} onPress={sendMessage}>
          <ThemedText style={styles.sendButtonText}>{APP_STRINGS.sendButton}</ThemedText>
        </Pressable>
      </View>

      <Pressable
        style={[styles.simulationButton, { borderColor: palette.icon }]}
        onPress={simulateIncomingMessage}>
        <ThemedText>{APP_STRINGS.notifyButton}</ThemedText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: APP_DIMENS.screenPadding,
    gap: APP_DIMENS.gapSm,
  },
  header: {
    gap: APP_DIMENS.gapSm,
    marginBottom: APP_DIMENS.gapMd,
  },
  profileButton: {
    borderWidth: 1,
    borderRadius: APP_DIMENS.radiusSm,
    paddingVertical: 8,
    paddingHorizontal: 10,
    alignSelf: 'flex-start',
  },
  listContent: {
    paddingBottom: APP_DIMENS.gapMd,
  },
  inputCard: {
    borderWidth: 1,
    borderRadius: APP_DIMENS.radiusMd,
    padding: APP_DIMENS.cardPadding,
    flexDirection: 'row',
    alignItems: 'center',
    gap: APP_DIMENS.gapSm,
    elevation: 2,
    shadowColor: APP_COLORS.shadow,
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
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
  retryButton: {
    marginTop: APP_DIMENS.gapSm,
    borderWidth: 1,
    borderRadius: APP_DIMENS.radiusSm,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  centerContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  simulationButton: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: APP_DIMENS.radiusSm,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
});
