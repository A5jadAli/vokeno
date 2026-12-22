export type PassProduct = {
  id: string;
  store: 'play_store' | 'app_store';
  kind: ProductKind;
  callSeconds: number;
};
/** The course itself, or a pack of call minutes for someone who has it. */
export type ProductKind = 'pass' | 'minutes';

/** What the server says this learner owns. Only this unlocks anything. */
export type PassAccess = {
  config: {
    enabled: boolean;
    salesEnabled: boolean;
    environment: 'PRODUCTION' | 'SANDBOX';
    products: PassProduct[];
  };
  owned: boolean;
  secondsLeft: number;
  freeCallUsed: boolean;
};

/** Something this learner can buy now, at the store's own price. */
export type PassOffer = { price: string; callMinutes: number };

export type PassState = PassAccess & {
  offers: Partial<Record<ProductKind, PassOffer>>;
  canRestore: boolean;
  /** The store reports the Pass but the server has not confirmed it yet. */
  storeOwned: boolean;
  storeError?: string;
};

export type PurchaseOutcome = 'active' | 'cancelled' | 'pending' | 'confirming' | 'not-found';
