/**
 * FanZone Live — Ad Types
 */

export type AdFormat = 'banner' | 'interstitial' | 'socialBar';

export interface AdPlacement {
  format: AdFormat;
  placementId: string;
  enabled: boolean;
}

export interface AdConfig {
  bannerEnabled: boolean;
  interstitialEnabled: boolean;
  socialBarEnabled: boolean;
  bannerPlacementId: string;
  interstitialPlacementId: string;
  socialBarPlacementId: string;
}
