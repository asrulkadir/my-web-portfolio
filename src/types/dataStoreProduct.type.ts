export interface IStoreProduct {
  id: number;
  name: string;
  /** e.g. "Source code", "E-book", "Template", "Design" */
  type: string;
  description?: string;
  href: string;
  image?: string;
  /** Display text, e.g. "Rp 49.000". Hidden when omitted. */
  price?: string;
}
