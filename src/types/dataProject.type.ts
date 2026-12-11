export interface IProjectStep {
  title: string;
  description: string;
}

export interface IProject {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  summary: string;
  role: string;
  url?: string;
  sourceUrl?: string;
  timeline?: string;
  stack?: string[];
  offers?: string;
  image?: string;
  /** Optional sections: they only render when filled in. */
  problem?: string[];
  steps?: IProjectStep[];
  services?: IProjectStep[];
  contactUrl?: string;
  screenshots?: string[];
  learned?: IProjectStep[];
}
