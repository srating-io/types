/** The Google Maps billing units map_usage counts. */
export type Sku = 'dynamic_maps';

export type claimArguments = {
  sku: Sku;
};

export type Usage = {
  today: number;
  month: number;
  daily_limit: number;
  monthly_limit: number;
};

export type claimResults = { error: string } | (Usage & {
  /** False once today or this month is at its limit: show the free embed instead. */
  allowed: boolean;
});

export type Status = {[sku in Sku]?: Usage};

export type getStatusResults = { error: string } | Status;
