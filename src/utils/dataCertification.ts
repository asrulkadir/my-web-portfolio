export interface ICertification {
  name: string;
  issuer: string;
  issued: string;
  url: string;
}

export const dataCertifications: ICertification[] = [
  {
    name: "Belajar Dasar-Dasar DevOps",
    issuer: "Dicoding Indonesia",
    issued: "Sep 2024",
    url: "https://dicoding.com/certificates/53XEOV4M9ZRN",
  },
  {
    name: "Complete NodeJS Developer (GraphQL, MongoDB, + more)",
    issuer: "Udemy",
    issued: "Jul 2023",
    url: "https://ude.my/UC-1cbd710e-4479-44d1-b173-f1e721d07d54",
  },
  {
    name: "JavaScript Algorithms and Data Structures",
    issuer: "freeCodeCamp",
    issued: "Jul 2021",
    url: "https://freecodecamp.org/certification/asrulkadir/javascript-algorithms-and-data-structures",
  },
];
