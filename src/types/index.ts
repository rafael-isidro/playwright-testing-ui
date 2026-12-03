export type SauceUser = {
  username: string;
  password: string;
};

export type CheckoutInfo = {
  firstName: string;
  lastName: string;
  postalCode: string;
};

export type SortOption = "az" | "za" | "lohi" | "hilo";

export type OrderPrices = {
  subtotal: number;
  tax: number;
  total: number;
};
