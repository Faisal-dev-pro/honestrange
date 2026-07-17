// Month → representative ambient temperature for the journey twin.
//
// SPEC §2 names Open-Meteo as the eventual source of per-location journey
// temperature. For the M3 "simple" journey twin we use a deterministic table of
// UK monthly mean temperatures — no network dependency, fully testable. Swapping
// in live per-location Open-Meteo data is a planned refinement (see /methodology).
//
// Source: Met Office UK 1991–2020 climate averages (approximate mean of daily
// mean temperature, °C). PROVISIONAL nationwide figures — a regional/postcode
// refinement lands with the postcode features in v2.

export interface Month {
  key: string;
  label: string;
  mean_c: number;
}

export const MONTHS: Month[] = [
  { key: "jan", label: "January", mean_c: 3.9 },
  { key: "feb", label: "February", mean_c: 4.0 },
  { key: "mar", label: "March", mean_c: 5.9 },
  { key: "apr", label: "April", mean_c: 7.6 },
  { key: "may", label: "May", mean_c: 10.7 },
  { key: "jun", label: "June", mean_c: 13.5 },
  { key: "jul", label: "July", mean_c: 15.5 },
  { key: "aug", label: "August", mean_c: 15.3 },
  { key: "sep", label: "September", mean_c: 13.0 },
  { key: "oct", label: "October", mean_c: 9.9 },
  { key: "nov", label: "November", mean_c: 6.4 },
  { key: "dec", label: "December", mean_c: 4.2 },
];

export function monthByKey(key: string): Month {
  return MONTHS.find((m) => m.key === key) ?? MONTHS[0];
}
