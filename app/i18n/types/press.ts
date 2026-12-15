export interface PressPageContent {
  meta: { title: string; description: string };
  hero: { tag: string; title: string; subtitle: string };
  logo: {
    title: string;
    text: string;
    alt: string;

    download: string;
    usage: string;
  };
  boilerplate: {
    title: string;
    shortLabel: string;
    short: string;
    longLabel: string;
    long: string;
  };
  facts: {
    title: string;
    columns: { fact: string; value: string; source: string };
    rows: {
      fact: string;
      value: string;
      source: string;
      sourcePath: string;
    }[];
  };
  papers: { title: string; text: string; allLink: string };
  talks: {
    title: string;
    text: string;
    items: { title: string; date: string; path: string }[];
  };
  contact: {
    title: string;
    text: string;
    email: string;
  };
}
