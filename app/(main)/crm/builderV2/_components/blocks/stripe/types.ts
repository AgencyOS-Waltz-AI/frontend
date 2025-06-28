export interface StripeKeys {
  test_publish_key?: string;
  test_private_key?: string;
  live_publish_key?: string;
  live_private_key?: string;
}

export interface StripeProduct {
  id: string;
  name?: string;
  description?: string;
  active?: boolean;
  paymentLink?: string;
  // Add any other product properties that might be needed
} 