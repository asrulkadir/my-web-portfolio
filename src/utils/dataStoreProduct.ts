import { IStoreProduct } from "../types/dataStoreProduct.type";

export const STORE_URL = "https://store.asrulkadir.com";

const img = (name: string) => `${process.env.PUBLIC_URL}/images/${name}`;

/**
 * Products shown in the "From Asrul Store" section.
 * Add an entry here each time a new product goes on sale.
 * Prices are left out on purpose: discounts change often, the store shows the live price.
 */
export const dataStoreProducts: IStoreProduct[] = [
  {
    id: 1,
    name: "Kantongku",
    type: "Source code",
    description:
      "Money tracker app (NestJS, React Router, MongoDB) with a dashboard and optional Telegram bot. MIT license, Docker-ready.",
    href: `${STORE_URL}/produk/kantongku-source-code`,
    image: img("kantongku.png"),
  },
  {
    id: 2,
    name: "Edu Skeduler",
    type: "Source code",
    description:
      "School timetable app (NestJS, Next.js, PostgreSQL) with an automatic schedule generator. MIT license, Docker-ready.",
    href: `${STORE_URL}/produk/edu-skeduler-source-code`,
    image: img("edu-skeduler.png"),
  },
  {
    id: 3,
    name: "Dari Laptop ke Server",
    type: "E-book",
    description:
      "35-page Indonesian guide to deploying apps on a VPS with Docker, Nginx, HTTPS and GitHub Actions CI/CD.",
    href: `${STORE_URL}/produk/panduan-deploy-vps-docker-cicd`,
    image: img("ebook-deploy.png"),
  },
];
