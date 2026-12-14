// All prices on the site and dashboard are in Ghana cedis.
export const formatGHS = (amount: number | undefined | null) =>
  `GHS ${(amount ?? 0).toLocaleString()}`;
