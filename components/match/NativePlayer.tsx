import React, { useRef, useEffect } from 'react';
import { View, StyleSheet, Text, Pressable } from 'react-native';
import { useVideoPlayer, VideoView } from 'expo-video';
import { AppColors, Spacing, FontSize, FontFamily, Radius } from '@/constants/theme';
import { ErrorState } from '@/components/ui/ErrorState';
import { LoadingState } from '@/components/ui/LoadingState';

interface NativePlayerProps {
  streamUrl: string | null;
}

export function NativePlayer({ streamUrl }: NativePlayerProps) {
  const player = useVideoPlayer(streamUrl ?? '', (p) => {
    p.loop = false;
    p.play();
  });

  if (!streamUrl) {
    return (
      <View style={styles.container}>
        <View style={styles.placeholder}>
          <Text style={styles.placeholderIcon}>📺</Text>
          <Text style={styles.placeholderText}>Stream not available</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <VideoView
        style={styles.video}
        player={player}
        allowsFullscreen
        allowsPictureInPicture
        contentFit="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: '#000',
    borderRadius: Radius.md,
    overflow: 'hidden',
    marginHorizontal: Spacing.xl,
    alignSelf: 'center',
  },
  video: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  placeholderIcon: {
    fontSize: 40,
  },
  placeholderText: {
    color: AppColors.textSecondary,
    fontSize: FontSize.md,
    fontFamily: FontFamily.medium,
  },
});
