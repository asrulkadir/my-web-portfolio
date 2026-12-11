import { IProject } from "../types/dataProject.type";

export const dataProjects: IProject[] = [
  {
    slug: "sindigi",
    image: `${process.env.PUBLIC_URL}/images/sindigi-cover.png`,
    name: "Sindigi",
    category: "Software house",
    tagline:
      "Software house building custom web apps, internal systems and integrations for businesses.",
    summary:
      "Software house building custom web apps, internal systems and integrations for businesses.",
    role: "Founder",
    url: "https://sindigi.id",
    offers: "Custom web apps, internal systems, integrations",
    contactUrl:
      "https://wa.me/6282238228544?text=Hi%20Asrul%2C%20I%27d%20like%20to%20talk%20about%20a%20project%20with%20Sindigi",
    services: [
      {
        title: "Custom web apps",
        description:
          "Web applications built around how your business works, from dashboards to customer portals.",
      },
      {
        title: "Internal systems",
        description:
          "Back offices, approval flows, reporting and monitoring tools your team uses every day.",
      },
      {
        title: "Integrations",
        description:
          "Connect your apps to payments, messaging and third-party APIs so data flows without manual work.",
      },
    ],
  },
  {
    slug: "asrul-store",
    image: `${process.env.PUBLIC_URL}/images/asrul-store-cover.png`,
    name: "Asrul Store",
    category: "Digital products store",
    tagline:
      "Source code apps and e-books: Kantongku, Edu Skeduler and a VPS deploy guide. Pay, then download instantly.",
    summary:
      "A no-account store for the digital products I make. Buyers pick a product, pay, and download the file right away.",
    role: "Founder · design, frontend, backend",
    url: "https://store.asrulkadir.com",
    offers: "Kantongku, Edu Skeduler, e-book Dari Laptop ke Server",
    steps: [
      {
        title: "Browse the catalog",
        description:
          "Search and filter by product type, then open a product to see what's inside.",
      },
      {
        title: "One-page checkout",
        description:
          "Name and email only. No cart, no account. The order stays pending until payment is verified.",
      },
      {
        title: "Instant download",
        description:
          "Once paid, the order page unlocks the file, and the buyer can return to it later.",
      },
    ],
  },
];
