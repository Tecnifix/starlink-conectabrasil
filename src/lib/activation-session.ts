export type ActivatedCustomer = {
  name: string;
  email: string;
  maskedCpf: string;
  planName: string;
  planPrice: number | null;
};

const ACTIVATED_CUSTOMER_KEY = "starlink-activated-customer";

export function isChipCustomer(customer: ActivatedCustomer | null): boolean {
  return /\bchip\b/i.test(customer?.planName ?? "");
}

export function saveActivatedCustomer(customer: ActivatedCustomer) {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(ACTIVATED_CUSTOMER_KEY, JSON.stringify(customer));
}

export function getActivatedCustomer(): ActivatedCustomer | null {
  if (typeof window === "undefined") return null;

  try {
    const stored = window.sessionStorage.getItem(ACTIVATED_CUSTOMER_KEY);
    if (!stored) return null;

    const customer = JSON.parse(stored) as Partial<ActivatedCustomer>;
    if (
      typeof customer.name !== "string" ||
      typeof customer.email !== "string" ||
      typeof customer.maskedCpf !== "string" ||
      typeof customer.planName !== "string" ||
      (typeof customer.planPrice !== "number" && customer.planPrice !== null)
    ) {
      return null;
    }

    return customer as ActivatedCustomer;
  } catch {
    return null;
  }
}