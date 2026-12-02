/**
 * iOS 에서는 react-native-google-mobile-ads 를 자동링킹하지 않는다.
 *
 * PointClick 오퍼월(iOS)은 AdWhaleAdMobAdapter 를 반드시 포함해야 하고, 이 어댑터는 SPM 으로
 * GoogleMobileAds 13.11.0 을 고정 요구한다. RN-GMA 14.x 를 Pods 로 링크하면 GMA 11 이 함께 들어와
 * 같은 SDK 가 두 벌 링크된다. iOS 에서는 RN-GMA 를 쓰지 않으므로(src/services/admob.ts 의 Android 가드)
 * iOS 링크만 끈다. Android 는 그대로 유지(Pangle 보상형 광고).
 *
 * 참고: docs/POINTCLICK_IOS_SETUP.md · KB MH-1106
 */
module.exports = {
  dependencies: {
    'react-native-google-mobile-ads': {
      platforms: {
        ios: null,
      },
    },
  },
};
