/**
 * FanZone Live — Live Match Screen
 *
 * The primary screen where users watch a live match and chat with fans.
 * Integrates: video player, match header, chat, reactions, and ads.
 */

import React from 'react';
import { View, StyleSheet, Text, KeyboardAvoidingView, Platform } from 'react-native';
import { Screen } from '@/components/ui/Screen';
import { LoadingState } from '@/components/ui/LoadingState';
import { EmptyState } from '@/components/ui/EmptyState';
import { ErrorState } from '@/components/ui/ErrorState';
import { NativePlayer } from '@/components/match/NativePlayer';
import { MatchHeader } from '@/components/match/MatchHeader';
import { ChatContainer } from '@/components/chat/ChatContainer';
import { LiveBadge } from '@/components/match/LiveBadge';
import { OfflineBanner } from '@/components/ui/OfflineBanner';
import { AdBanner } from '@/services/ad.service';
import { useLiveMatch } from '@/hooks/useLiveMatch';
import { useChat } from '@/hooks/useChat';
import { useAnonymousFan } from '@/hooks/useAnonymousFan';
import { useNetworkStatus } from '@/hooks/useNetworkStatus';
import { AppColors, FontFamily, FontSize, Spacing } from '@/constants/theme';

export default function LiveScreen() {
  const { isOnline } = useNetworkStatus();
  const { match, isLoading: matchLoading, error: matchError, refetch } = useLiveMatch();
  const { fanId, fanName, isLoading: fanLoading, isMuted, isBanned } = useAnonymousFan();
  const {
    messages,
    isLoading: chatLoading,
    sendText,
    sendReaction,
    isSending,
    isRateLimited,
  } = useChat(match?.id ?? null, fanId, fanName);

  const isLoading = matchLoading || fanLoading;
  const chatDisabled = isMuted || isBanned || !match || !isOnline;

  // ─── Loading State ─────────────────────────────────────
  if (isLoading) {
    return (
      <Screen edges={['top']}>
        <OfflineBanner visible={!isOnline} />
        <Header />
        <LoadingState message="Finding live matches..." />
      </Screen>
    );
  }

  // ─── Error State ───────────────────────────────────────
  if (matchError) {
    return (
      <Screen edges={['top']}>
        <Header />
        <ErrorState
          title="Connection Error"
          message={matchError}
          onRetry={refetch}
        />
      </Screen>
    );
  }

  // ─── No Live Match ─────────────────────────────────────
  if (!match) {
    return (
      <Screen edges={['top']}>
        <Header />
        <EmptyState
          icon="📡"
          title="No live match right now"
          subtitle="Check upcoming fixtures or return later when a match is live."
          actionLabel="Refresh"
          onAction={refetch}
        />
      </Screen>
    );
  }

  // ─── Live Match Experience ─────────────────────────────
  return (
    <Screen edges={['top']}>
      <OfflineBanner visible={!isOnline} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={90}
      >
        <Header showLive />

        {/* Video Player */}
        <NativePlayer streamUrl={match.streamUrl} />

        {/* Match Info */}
        <MatchHeader match={match} />

        {/* Fan Chat */}
        <ChatContainer
          messages={messages}
          isLoading={chatLoading}
          fanId={fanId}
          onSendText={sendText}
          onSendReaction={sendReaction}
          isSending={isSending}
          isDisabled={chatDisabled}
          isRateLimited={isRateLimited}
        />

        {/* Banner Ad — below chat */}
        <AdBanner />
      </KeyboardAvoidingView>
    </Screen>
  );
}

// ─── App Header ────────────────────────────────────────────

function Header({ showLive = false }: { showLive?: boolean }) {
  return (
    <View style={styles.header}>
      <View style={styles.logoRow}>
        <Text style={styles.logo}>FanZone</Text>
        <Text style={styles.logoAccent}>LIVE</Text>
      </View>
      {showLive && <LiveBadge />}
    </View>
  );
}

// ─── Styles ────────────────────────────────────────────────

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  logo: {
    fontSize: FontSize.xxl,
    fontFamily: FontFamily.bold,
    color: AppColors.text,
  },
  logoAccent: {
    fontSize: FontSize.xxl,
    fontFamily: FontFamily.bold,
    color: AppColors.primary,
  },
});
