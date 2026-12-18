'use client';

import React, { useEffect, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { AdMob, BannerAdPosition, BannerAdSize } from '@capacitor-community/admob';

interface AdBannerProps {
  className?: string;
  adUnitId?: string;
}

const DEFAULT_BANNER_ID = 'ca-app-pub-2099069564833513/6213006666';

export const AdBanner: React.FC<AdBannerProps> = ({
  className = '',
  adUnitId = process.env.NEXT_PUBLIC_ADMOB_BANNER_ID || DEFAULT_BANNER_ID,
}) => {
  const [isNative, setIsNative] = useState(false);

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) {
      return;
    }
    setIsNative(true);

    let active = true;

    const initAndShow = async () => {
      try {
        await AdMob.initialize({
          initializeForTesting: false,
        });
        if (!active) return;

        await AdMob.showBanner({
          adId: adUnitId,
          adSize: BannerAdSize.ADAPTIVE_BANNER,
          position: BannerAdPosition.BOTTOM_CENTER,
          margin: 0,
          isTesting: false,
        });
      } catch (err) {
        console.warn('AdMob banner init/show failed:', err);
      }
    };

    initAndShow();

    return () => {
      active = false;
      AdMob.removeBanner().catch(() => {});
    };
  }, [adUnitId]);

  if (!isNative) {
    return null;
  }

  return <div className={`h-16 w-full ${className}`} aria-hidden="true" />;
};
