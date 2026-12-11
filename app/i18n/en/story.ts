import type { Story } from '../types/story';

const story: Story = {
  awardAlt: 'Amil Khanzada shaking hands while receiving a medal',
  labAlt: 'Amil Khanzada in a laboratory',

  introSection: {
    title: ['Redefining', 'Early Detection', 'Through AI and Sound'],
    text: 'Our AI technology listens for subtle patterns in the sound of your cough — helping screen for potential respiratory illnesses early and non-invasively.',
    tag: 'About Virufy',
  },
  section2: {
    title: 'From Inception to Global Movement',
    text: [
      'Virufy was founded in 2020 during the early days of the COVID-19 pandemic, when limited testing access and overwhelmed healthcare systems left millions without timely answers. A group of Stanford students recognized the growing gap between the need for early detection and the tools available to most people around the world.',

      'At the same time, emerging research in artificial intelligence suggested that respiratory sounds, such as coughs and breathing patterns, could reveal signs of disease. Knowing that COVID-19 directly affects the nose, throat, and lungs, the team explored whether machine learning could analyze these signals using something nearly everyone already had, a smartphone.',

      'What began as a student research effort quickly grew into global volunteer recruitment and clinical studies, laying the foundation for Virufy’s work today. The project evolved into a nonprofit focused on advancing fast, accessible, and scalable respiratory health screening for communities worldwide.',
    ],
  },
  section3: {
    title: 'Our Values',
    subtitle:
      'These are the principles that guide our work and define our commitment to the world.',
    StoryCard: [
      {
        title: 'Global Equity',
        text: 'We believe health screening should be accessible to everyone, regardless of geography or economic status.',
        icon: './images/icons/Icon-story-globe.png',
        style: '',
      },
      {
        title: 'Scientific Rigor',
        text: 'Every algorithm, dataset, and partnership is grounded in peer-reviewed research and clinical validation.',
        icon: './images/icons/Icon-story-globe.png',
        style: '',
      },
      {
        title: 'Privacy First',
        text: 'User data is anonymized, encrypted, and handled with the highest standards of ethical data stewardship.',
        icon: './images/icons/Icon-story-globe.png',
        style: '',
      },
      {
        title: 'Open Collaboration',
        text: 'We partner with universities, NGOs, and governments to advance research and maximize global impact.',
        icon: './images/icons/Icon-story-globe.png',
        style: '',
      },
    ],
  },
  section4: {
    title: 'Our Impact at a Glance',
    subtitle:
      'Building a large, diverse respiratory sound dataset to advance respiratory health research globally.',
    cardtitle: [
      '200,000+',
      '1,300+',
      '9+',
      '50+',
    ],
    cardtext: [
      'Patients in Our Training Data',
      'Volunteers Since 2020',
      'Countries Where Volunteers Are Based',
      'Universities Represented',
    ],
    cardsubtext: [
      'Clinical studies, phone-based campaigns and public datasets',
      'Engineering, research and operations',
      'Volunteers on 4 continents',
      'Among our volunteers',
    ],
  },
  banner: {
    title: 'Ready to Make a Difference?',
    buttontext: 'Message Us',
    text: [
      'Whether you want to volunteer, partner with us, or support our mission, we’d love to hear from you and explore how we can work together to make a meaningful impact.',
    ],
    link: 'https://www.linkedin.com/company/virufy/posts/?feedView=all',
  },
};
export default story;
