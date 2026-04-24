import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { APP_DIMENS } from '@/constants/resources';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { ChatMessage } from '@/types/chat';

type MessageItemProps = {
  message: ChatMessage;
  onLongPress: (message: ChatMessage) => void;
  selected?: boolean;
};

export function MessageItem({ message, onLongPress, selected = false }: MessageItemProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const palette = Colors[colorScheme];

  return (
    <View style={[styles.row, message.isMine ? styles.rowMine : styles.rowIncoming]}>
      <Pressable
        onLongPress={() => onLongPress(message)}
        style={[
          styles.bubble,
          selected && styles.selectedBubble,
          {
            backgroundColor: message.isMine ? palette.tint : palette.background,
            borderColor: palette.icon,
          },
        ]}>
        <ThemedText
          style={{ color: message.isMine ? Colors.dark.text : palette.text }}
          type="defaultSemiBold">
          {message.author}
        </ThemedText>
        <ThemedText style={{ color: message.isMine ? Colors.dark.text : palette.text }}>
          {message.text}
        </ThemedText>
        {message.reaction ? (
          <ThemedText style={styles.reactionText}>{message.reaction}</ThemedText>
        ) : null}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    marginBottom: APP_DIMENS.gapSm,
  },
  rowMine: {
    alignItems: 'flex-end',
  },
  rowIncoming: {
    alignItems: 'flex-start',
  },
  bubble: {
    borderRadius: APP_DIMENS.radiusMd,
    borderWidth: 1,
    maxWidth: APP_DIMENS.bubbleMaxWidth,
    paddingHorizontal: APP_DIMENS.cardPadding,
    paddingVertical: APP_DIMENS.gapSm,
    gap: 4,
  },
  reactionText: {
    fontSize: 18,
  },
  selectedBubble: {
    borderWidth: 2,
    transform: [{ scale: 1.01 }],
  },
});
