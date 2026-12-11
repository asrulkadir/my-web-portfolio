import { IStoreProduct } from "../types/dataStoreProduct.type";

export const STORE_URL = "https://store.asrulkadir.com";

/**
 * Products shown in the "From Asrul Store" section.
 * Add an entry here each time a new product goes on sale.
 */
export const dataStoreProducts: IStoreProduct[] = [
  {
    id: 1,
    name: "Expense Tracker",
    type: "Web app",
    href: STORE_URL,
    image:
      "https://res.cloudinary.com/dvqbaxtyr/image/upload/v1776071264/Screenshot_2026-04-13_at_18.06.02_befvqb.png",
  },
];
