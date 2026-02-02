export interface AdsService {
  showInterstitial(): Promise<boolean>;
  showRewarded(): Promise<boolean>;
}

export class WebAdsService implements AdsService {
  async showInterstitial(): Promise<boolean> {
    return true;
  }

  async showRewarded(): Promise<boolean> {
    return true;
  }
}

export class CapacitorAdsService implements AdsService {
  async showInterstitial(): Promise<boolean> {
    // TODO: integrate capacitor-community/admob
    return true;
  }

  async showRewarded(): Promise<boolean> {
    // TODO: integrate rewarded video
    return true;
  }
}
