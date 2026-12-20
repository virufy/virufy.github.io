import type { PressPageContent } from '../types/press';

const press: PressPageContent = {
  meta: {
    title: 'Press Kit | Virufy',
    description:
      'Logo, boilerplate text, key facts, publications and media contact for journalists covering Virufy.',
  },
  hero: {
    tag: 'Press Kit',
    title: 'Virufy Press Kit',
    subtitle:
      'Everything a journalist needs to cover Virufy: our logo, ready-to-use descriptions, key facts with their sources, publications and a media contact.',
  },
  logo: {
    title: 'Logo',
    text: 'Please use the official Virufy logo without changing its colors, proportions or spacing.',
    alt: 'Virufy logo',
    download: 'Download logo (SVG)',
    usage: 'Do not stretch, recolor or add effects to the logo.',
  },
  boilerplate: {
    title: 'About Virufy',
    shortLabel: 'Short description (about 50 words)',
    short:
      'Virufy is a nonprofit research organization developing AI acoustic screening: cough and breathing sounds, analyzed on any smartphone, as a scalable, noninvasive complement to standard respiratory diagnostics. Founded in 2020 by Stanford students, Virufy is at the research stage and is not a medical test.',
    longLabel: 'Long description (about 150 words)',
    long: "Virufy is a nonprofit research organization developing AI acoustic screening: cough and breathing sounds, analyzed on any smartphone, as a scalable, noninvasive complement to standard respiratory diagnostics. Our technology is at the research stage and is not a medical test. Virufy was founded in 2020, during the early days of the COVID-19 pandemic, by a group of Stanford students. What began as a student research effort grew into global volunteer recruitment and clinical studies. Our mission is to make early detection accessible, private, and affordable for all, especially in low-income and underserved regions. We work with universities, NGOs, and governments to advance research and maximize global impact. Virufy is building the world's largest open cough audio dataset to advance respiratory health research, with 256,600 PCR-tested patients in clinical studies, 5+ countries reached, 250+ active volunteers and 10+ research partners.",
  },
  facts: {
    title: 'Fact sheet',
    columns: { fact: 'Fact', value: 'Figure', source: 'Source' },
    rows: [
      {
        fact: 'Founded',
        value: '2020',
        source: 'Our story',
        sourcePath: '/story',
      },
      {
        fact: 'Organization type',
        value: 'Nonprofit research organization',
        source: 'Home page',
        sourcePath: '',
      },
      {
        fact: 'PCR-tested patients in clinical studies',
        value: '256,600',
        source: 'Home page, Our Impact at a Glance',
        sourcePath: '',
      },
      {
        fact: 'Countries reached',
        value: '5+',
        source: 'Home page, Our Impact at a Glance',
        sourcePath: '',
      },
      {
        fact: 'Active volunteers',
        value: '250+',
        source: 'Home page, Our Impact at a Glance',
        sourcePath: '',
      },
      {
        fact: 'Research partners',
        value: '10+',
        source: 'Home page, Our Impact at a Glance',
        sourcePath: '',
      },
    ],
  },
  papers: {
    title: 'Published papers',
    text: 'Peer-reviewed papers, preprints and reports by the Virufy team. Titles are shown in the language of publication.',
    allLink: 'All publications',
  },
  talks: {
    title: 'Talks and events',
    text: 'Selected events where Virufy has presented its work.',
    items: [
      {
        title:
          "Abu Dhabi Global Healthcare Week: Virufy's respiratory screening success",
        date: 'June 2025',
        path: '/news/uae-adghw-apr-2025',
      },
      {
        title:
          'One Young World: Virufy and the global youth leadership community',
        date: 'Ongoing',
        path: '/one-young-world',
      },
    ],
  },
  contact: {
    title: 'Media contact',
    text: 'For interviews, images or fact checks, please write to our team.',
    email: 'info@virufy.org',
  },
};

export default press;
