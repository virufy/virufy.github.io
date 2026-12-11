export interface Donate {
  introSection: IntroSection;
  impactSection: ImpactSection;
  pillars: Pillar[];
  donateOptions: DonateOptions;
  banner: Banner;
  matching: Matching;
  legal: Legal;
}

interface IntroSection {
  tag: string;
  title: string[];
  text: string;
  buttonText: string;
}

interface ImpactSection {
  title: string;
  description: string;
}

interface Pillar {
  title: string;
  description: string;
  icon: string;
}

interface DonateOptions {
  title: string;
  subtitle: string;
  options: DonateOption[];
  alternative: Alternative;
}

interface Alternative {
  text: string;
  linkText: string;
  url: string;
}

interface DonateOption {
  name: string;
  description: string;
  buttonText: string;
  url: string;
  icon: string;
}

interface Banner {
  title: string;
  text: string[];
}

interface Matching {
  title: string;
  subtitle: string;
  steps: { title: string; description: string }[];
  programs: string;
  note: string;
}

interface Legal {
  title: string;
  legalName: string;
  einLabel: string;
  ein: string;
  sourceText: string;
  sourceUrl: string;
}
