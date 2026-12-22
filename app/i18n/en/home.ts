import type { homepage } from '../types/home';
const HomePage: homepage = {
  phoneAlt: 'Phone displaying the Virufy respiratory health app',
  heartAlt: 'Hands holding a heart',

  introSection: {
    title: 'AI-Powered Respiratory Health Screening',
    subtitle: 'Turning the Sound of a Cough into Respiratory Health Insights',
    text: "Virufy is a nonprofit research organization developing AI acoustic screening: cough and breathing sounds, analyzed on any smartphone, as a scalable, noninvasive complement to standard respiratory diagnostics. Our technology is at the research stage and is not a medical test.",
    missionbutton: 'Our Mission',
    supportbutton: 'Support Us',
  },
  section2: {
    title: 'Our Mission to Redefine Early Detection',
    subtitle:
      'Uniting science, empathy, and innovation to advance early detection for all.',
    text: [
      'We are a nonprofit dedicated to transforming how the world detects and understands respiratory illness, through advanced audio analysis and machine learning.',
      'Our mission is to make early detection accessible, private, and affordable for all. By delivering AI-driven screening tools that work on any smartphone, or web browser we empower patients, clinicians, and health systems—especially in low-income and underserved regions—to take action sooner and improve health outcomes worldwide.',
      'Virufy bridges the gap between technology and humanity, turning everyday moments into opportunities for health insights, clinical research, global partnerships, and scientific integrity.',
    ],
  },
  section3: {
    title: 'Your Health, Our Priority',
    subtitle:
      'At Virufy, your well-being is at the heart of everything we do. We prioritize privacy, ensuring that your data remains secure and confidential.',
    cardtitle: [
      'Acoustic Analysis',
      'At-home Anonymity',
      'User-Friendly Interface',
    ],
    cardtext: [
      'Your cough recording is converted into acoustic features for research analysis. Virufy is research-stage and does not provide a diagnosis.',
      'Your recording is handled with privacy in mind, and your data remains secure and confidential.',
      'User-Friendly Interface Intuitive design for easy navigation and seamless user experience',
    ],
    disclaimer:
      '*Virufy is not a substitute for professional medical advice, diagnosis, or treatment. Users are advised to consult a licensed healthcare provider for any medical concerns or decisions.*',
  },
  impactSection: {
    title: 'Our Impact at a Glance',
    subtitle:
      "Building the world's largest open cough audio dataset to advance respiratory health research globally.",
    cardtitle: ['256,600', '5+', '250+', '10+'],
    cardtext: [
      'PCR-Tested Patients in Clinical Studies',
      'Countries Reached',
      'Active Volunteers',
      'Research Partners',
    ],
    cardsubtext: [
      'Khanzada et al., 2025, Journal of Behavioral Economics for Policy',
      'Building a truly global dataset',
      'Student and researchers',
      'Universities and institutions',
    ],
  },
  validationSection: {
    title: 'Scientific Validation and Clinical Development',
    subtitle:
      'Virufy\'s technology is at the research stage. This is what is under way and what has to happen before any screening result can be shared with the public.',
    cardtitle: [
      'Data collection: under way',
      'Clinical validation: next',
      'Regulatory requirements',
      'Published work',
    ],
    cardtext: [
      'Our models are trained on data from 256,600 PCR-tested patients in clinical studies conducted in Colombia, Japan, Pakistan, and India (Khanzada et al., 2025, Journal of Behavioral Economics for Policy).',
      'Clinical studies are needed to validate the AI in local conditions before any predictive result is released.',
      'Clinical availability will depend on the applicable regulatory requirements and supporting evidence in each jurisdiction.',
      'Our research is described in peer-reviewed papers and preprints, and a U.S. patent has been granted.',
    ],
    link: 'See our publications',
    note: 'Virufy has not been cleared or approved by any regulator and is not a medical test.',
  },
  section4: {
    title: 'Advancing Global Health, Together.',
    subtitle:
      'Virufy unites experts and volunteers worldwide to make respiratory screening accessible to everyone.',
    icons: [
      '../../images/sevenhome/globe.png',
      '../../images/sevenhome/hand.png',
      '../../images/sevenhome/gear.png',
    ],
    cardtitle: [
      'Cross-Border Collaboration',
      'Community Empowerment',
      'Open Innovation',
    ],
    cardtext: [
      'Working alongside universities, hospitals, and nonprofits to advance collaborative research.',
      'Every cough sample helps improve AI accuracy and supports equitable health outcomes.',
      'Our mission is driven by transparency and global cooperation with a people-first mindset.',
    ],
  },
  section5: {
    title: 'Discover the Science Behind Virufy.',
    text: 'Learn how AI and acoustic analysis come together to detect respiratory patterns and advance global health research.',
    button: 'Explore Our Technology',
  },
};
export default HomePage;
