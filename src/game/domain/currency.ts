export type Currency = {
  gold: number;
  silver: number;
  copper: number;
};

export const addCurrency = (base: Currency, amount: Partial<Currency>) => ({
  gold: base.gold + (amount.gold ?? 0),
  silver: base.silver + (amount.silver ?? 0),
  copper: base.copper + (amount.copper ?? 0)
});
