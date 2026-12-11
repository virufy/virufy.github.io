export interface homepage {
  phoneAlt: string;
  heartAlt: string;

  introSection: {
    title: string;
    subtitle: string;
    text: string;
    missionbutton: string;
    supportbutton: string;
  };
  section2: {
    title: string;
    subtitle: string;
    text: string[];
  };
  section3: {
    title: string;
    subtitle: string;
    cardtitle: string[];
    cardtext: string[];
    disclaimer: string;
  };
  impactSection: {
    title: string;
    subtitle: string;
    cardtitle: string[];
    cardtext: string[];
    cardsubtext: string[];
  };
  validationSection: {
    title: string;
    subtitle: string;
    cardtitle: string[];
    cardtext: string[];
    link: string;
    note: string;
  };
  section4: {
    title: string;
    icons: string[];
    subtitle: string;
    cardtitle: string[];
    cardtext: string[];
  };
  section5: {
    title: string;
    text: string;
    button: string;
  };
}
