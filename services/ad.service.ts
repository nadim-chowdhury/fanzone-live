/**
 * FanZone Live — Adsterra Ad Service
 *
 * Renders Adsterra ads via WebView since there's no native RN SDK.
 * All ad formats (banner, interstitial, social bar) use WebView-based rendering.
 * Ads fail silently — the app works perfectly if Adsterra is unreachable.
 */

import React, { useState, useCallback } from 'react';
import { View, StyleSheet, type ViewStyle, type StyleProp } from 'react-native';
import { WebView } from 'react-native-webview';
import { AppColors, Radius, Spacing } from '@/constants/theme';
import { AppConfig } from '@/constants/config';

// ─── Banner Ad Component ───────────────────────────────────

interface AdBannerProps {
  placementId?: string;
  style?: StyleProp<ViewStyle>;
}

export function AdBanner({ placementId, style }: AdBannerProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const effectivePlacementId = placementId || AppConfig.ads.bannerPlacementId;

  // Don't render if ads are disabled or no placement ID
  if (!AppConfig.ads.enabled || !effectivePlacementId || hasError) {
    return null;
  }

  const bannerHtml = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body {
            background: transparent;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 50px;
            overflow: hidden;
          }
        </style>
      </head>
      <body>
        <script type="text/javascript">
          atOptions = {
            'key' : '${effectivePlacementId}',
            'format' : 'iframe',
            'height' : 50,
            'width' : 320,
            'params' : {}
          };
        </script>
        <script type="text/javascript" src="//www.highperformanceformat.com/${effectivePlacementId}/invoke.js"></script>
      </body>
    </html>
  `;

  return (
    <View style={[styles.bannerContainer, style]}>
      <WebView
        source={{ html: bannerHtml }}
        style={styles.bannerWebView}
        scrollEnabled={false}
        bounces={false}
        javaScriptEnabled
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        onHttpError={() => setHasError(true)}
      />
    </View>
  );
}

// ─── Interstitial Ad Logic ─────────────────────────────────

let lastInterstitialTime = 0;

/**
 * Checks if enough time has passed to show another interstitial.
 */
export function canShowInterstitial(): boolean {
  if (!AppConfig.ads.enabled || !AppConfig.ads.interstitialPlacementId) {
    return false;
  }

  const now = Date.now();
  return now - lastInterstitialTime >= AppConfig.ads.interstitialCooldownMs;
}

/**
 * Marks an interstitial as shown (for cooldown tracking).
 */
export function markInterstitialShown(): void {
  lastInterstitialTime = Date.now();
}

/**
 * Generates interstitial HTML for rendering in a full-screen WebView modal.
 */
export function getInterstitialHtml(): string | null {
  if (!canShowInterstitial()) return null;

  const placementId = AppConfig.ads.interstitialPlacementId;
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          * { margin: 0; padding: 0; }
          body {
            background: #0B0F17;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
          }
        </style>
      </head>
      <body>
        <script type="text/javascript">
          atOptions = {
            'key' : '${placementId}',
            'format' : 'iframe',
            'height' : 250,
            'width' : 300,
            'params' : {}
          };
        </script>
        <script type="text/javascript" src="//www.highperformanceformat.com/${placementId}/invoke.js"></script>
      </body>
    </html>
  `;
}

// ─── Styles ────────────────────────────────────────────────

const styles = StyleSheet.create({
  bannerContainer: {
    height: 60,
    marginHorizontal: Spacing.xl,
    marginVertical: Spacing.sm,
    borderRadius: Radius.sm,
    overflow: 'hidden',
    backgroundColor: AppColors.surface,
  },
  bannerWebView: {
    flex: 1,
    backgroundColor: 'transparent',
  },
});
