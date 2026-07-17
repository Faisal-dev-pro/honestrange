// Display formatting helpers. Presentation only — never used to compute figures.

export const miles = (n: number): string =>
  `${Math.round(n).toLocaleString("en-GB")} mi`;

export const gbp = (n: number): string =>
  n.toLocaleString("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 0,
  });

export const gbp2 = (n: number): string =>
  n.toLocaleString("en-GB", {
    style: "currency",
    currency: "GBP",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

export const pct = (frac: number): string => `${Math.round(frac * 100)}%`;
