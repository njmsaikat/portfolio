// Published payment gateway fees in Bangladesh, from each provider's own pricing
// page only (read 3 December 2026). Providers that don't publish a gateway rate
// (bKash, Nagad, shurjoPay) are deliberately absent. Rates are percentages.
export interface GatewayPlan {
  id: string;
  gateway: string;
  plan: string;
  note?: string;
  mobile: number; // bKash, Nagad, Rocket etc.
  card: number; // Visa and Mastercard
  amex: number | null; // null = not published
  setup: string;
  source: string;
  post: string;
}

export const feesCheckedOn = "3 December 2026";

export const gatewayPlans: GatewayPlan[] = [
  {
    id: "sslcommerz",
    gateway: "SSLCommerz",
    plan: "Basic",
    mobile: 2.5,
    card: 2.5,
    amex: 3.5,
    setup: "৳25,500 one-time setup fee",
    source: "https://sslcommerz.com/pricing/",
    post: "/blog/sslcommerz-charges-setup",
  },
  {
    id: "aamarpay-growth",
    gateway: "aamarPay",
    plan: "aamarGrowth",
    mobile: 2.0,
    card: 2.55,
    amex: null,
    setup: "One-time fee quoted on request",
    source: "https://www.aamarpay.com/pricing",
    post: "/blog/aamarpay-charges-setup",
  },
  {
    id: "aamarpay-easy",
    gateway: "aamarPay",
    plan: "Easy Trx",
    mobile: 2.2,
    card: 2.75,
    amex: null,
    setup: "One-time fee quoted on request",
    source: "https://www.aamarpay.com/pricing",
    post: "/blog/aamarpay-charges-setup",
  },
  {
    id: "aamarpay-education",
    gateway: "aamarPay",
    plan: "aamarEducation",
    note: "Schools, colleges and universities only",
    mobile: 1.75,
    card: 1.85,
    amex: null,
    setup: "One-time fee quoted on request",
    source: "https://www.aamarpay.com/pricing",
    post: "/blog/aamarpay-charges-setup",
  },
];
