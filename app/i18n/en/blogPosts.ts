import type { I18nData } from '../types';

export const blogPageContent = {
  hero: {
    title: 'Our Blog',
    subtitle:
      'Stories, research insights, and updates on advancing AI-powered respiratory health.',
    bgImage: '/images/icons/icon-news-bg.png',
    tag: 'Insights & Updates',
    tagIcon: '/images/icons/Blog-Icon.png',
  },
  pillSelector: {
    options: [
      { id: 'news', label: 'News' },
      { id: 'publications', label: 'Publications' },
      { id: 'blogs', label: 'Blogs' },
    ],
    defaultOption: 'news',
  },

  filters: {
    filterByYearLabel: 'Filter:',
    allYearsOption: 'All Years',
    sortByLabel: 'Sort:',
    newestFirst: 'Newest to Oldest',
    oldestFirst: 'Oldest to Newest',
    searchPlaceholder: 'Search for a blog...',
    filterByCategoryLabel: 'Filter by category',
  },

  categories: {
    all: 'All',
    research: 'Research',
    technology: 'Technology',
    productUpdates: 'Product Updates',
    community: 'Community',
    partnerships: 'Partnerships',
    engineering: 'Engineering',
    design: 'Design',
    marketing: 'Marketing',
    operations: 'Operations',
  },

  section5: {
    title: 'Inspired by the work? Help shape what comes next.',
    text: 'Join researchers, designers, and engineers advancing global health.',
    button: 'Join Our Team',
  },

  emptyMessage: 'No blog articles match your filters.',
} satisfies I18nData['blogPosts']['blogPageContent'];

export const competitiveMedicalTechnologyBlogPost = {
  slug: 'how-to-stay-competitive-in-the-booming-era-of-medical-technology',
  title: 'How to Stay Competitive in the Booming Era of Medical Technology',
  description:
    'Why innovation, trust, and patient-centered design will define the next generation of healthcare leaders',
  date: 'October 2026',
  content: `
    <p>
      Medical technology has entered a transformative era. Artificial intelligence (AI), digital health platforms, connected devices, and data-driven tools are creating new opportunities to improve how healthcare is delivered, how clinicians make decisions, and how patients access care. But as innovation accelerates, one question becomes increasingly important: How can medical technology companies stay competitive in a market where technology alone is no longer enough?
    </p>
    <p>
      The answer lies in combining meaningful innovation with clinical relevance, responsible AI, strategic collaboration, and a relentless focus on the people healthcare is designed to serve.
    </p>

    <h2>1. Innovate Around Real Healthcare Challenges</h2>
    <p>In a crowded medical technology market, innovation is only as valuable as the problem it solves.</p>
    <p>
      Healthcare organizations face persistent challenges, including staffing shortages, rising operational costs, growing patient demand, and disparities in access to care. Technologies that help address these challenges have the potential to stand out—not simply because they are technologically advanced, but because they respond to practical healthcare needs.
    </p>
    <p>
      AI-powered solutions, for example, can analyze complex datasets, identify patterns, and support clinical decision-making. The U.S. Food and Drug Administration (FDA) recognizes the growing role of AI-enabled medical devices in supporting healthcare decisions and addressing public health needs.<sup>[2]</sup>
    </p>
    <p>However, companies must look beyond the novelty of AI. They should ask:</p>
    <ul>
      <li>Does the technology address a clearly defined clinical or operational problem?</li>
      <li>Can it integrate into existing healthcare workflows?</li>
      <li>Does it offer a meaningful advantage over current approaches?</li>
      <li>Can its value be demonstrated through appropriate evidence and real-world evaluation?</li>
    </ul>

    <h2>2. Make Accessibility and User Experience Strategic Priorities</h2>
    <p>Even the most sophisticated medical technology can fall short if people cannot easily access or use it.</p>
    <p>
      Healthcare solutions must serve diverse users, including physicians, nurses, administrators, patients, and communities with limited healthcare resources. A product's design, usability, affordability, and accessibility can be just as important as its underlying technical capabilities.
    </p>
    <p>
      The World Health Organization (WHO) emphasizes that digital health initiatives should respond to the needs of the populations they serve rather than assume that a technology will automatically be adopted simply because it exists.<sup>[1]</sup>
    </p>
    <p>
      The concept is straightforward but significant: explore how a familiar device, such as a smartphone, could become part of a more accessible approach to respiratory health screening.
    </p>

    <h2>3. Build Trust Through Evidence, Transparency, and Responsible AI</h2>
    <p>As AI becomes more prominent in healthcare, trust will increasingly determine which companies succeed.</p>
    <p>Competitive companies should prioritize:</p>
    <ul>
      <li><strong>Clinical validation:</strong> Evaluate performance in relevant populations and intended-use settings.</li>
      <li><strong>Responsible AI:</strong> Assess potential bias, limitations, and differences in performance across populations.</li>
      <li><strong>Privacy and security:</strong> Protect sensitive information and communicate clearly about data practices.</li>
      <li><strong>Regulatory readiness:</strong> Understand applicable requirements before making clinical claims or launching products.</li>
      <li><strong>Transparent communication:</strong> Explain what a technology can do, what remains uncertain, and when professional medical evaluation is necessary.</li>
    </ul>

    <h2>4. Turn Innovation Into a Clear, Compelling Value Proposition</h2>
    <p>
      Another major challenge in medical technology is commercialization. A technically impressive product does not automatically translate into market adoption.
    </p>
    <p>
      A hospital executive may prioritize operational efficiency and financial sustainability. A clinician may focus on clinical relevance, workflow integration, and patient safety. A patient may care most about accessibility, convenience, and understanding what the technology means for their health. Marketing must bridge these perspectives without overstating the evidence.
    </p>
    <p>Strong positioning should answer three questions:</p>
    <ol>
      <li><strong>Why does this problem matter?</strong> Establish the real healthcare need.</li>
      <li><strong>Why is this approach worth exploring?</strong> Explain the technology's potential differentiation.</li>
      <li><strong>What evidence is needed next?</strong> Identify the validation, partnerships, or implementation steps required to demonstrate value.</li>
    </ol>

    <h2>5. Collaborate to Accelerate Progress</h2>
    <p>No organization can solve the most complex healthcare challenges alone.</p>
    <p>
      Partnerships with hospitals, universities, clinicians, technology providers, and public health organizations can help innovators better understand clinical needs, test assumptions, and identify the requirements for responsible deployment.
    </p>
    <p>
      This is particularly relevant to emerging AI technologies, where technical performance must be evaluated alongside clinical relevance, usability, and the needs of the intended population.
    </p>

    <h2>The Future Belongs to Purpose-Driven Innovators</h2>
    <p>
      The medical technology landscape will continue to evolve as AI, digital platforms, and connected healthcare tools create new possibilities. But the companies that remain competitive will not necessarily be those that move fastest or adopt the most advanced technology first.
    </p>
    <p>They will be the organizations that combine innovation with purpose, accessibility with usability, and ambition with evidence.</p>
    <p>
      Virufy represents one example of this broader opportunity: exploring how AI and everyday digital devices could contribute to more accessible respiratory health screening, while recognizing the importance of validation, responsible development, and collaboration.
    </p>
    <p>
      For healthcare leaders, entrepreneurs, researchers, and investors, the opportunity is clear. The next era of medical technology will demand not only better products, but also better ways of connecting innovation to patient needs and healthcare realities.
    </p>
    <p>
      At Virufy, that means continuing to explore how AI can support a more accessible future for respiratory health, to make meaningful innovation serve people and communities around the world.
    </p>
    <p>
      Learn more about Virufy's mission and developing respiratory health technology at
      <a href="https://virufy.org/en/" target="_blank" rel="noopener noreferrer">virufy.org</a>.
    </p>

    <h2>References</h2>
    <ol>
      <li>
        World Health Organization. Digital Health.
        <a href="https://www.who.int/health-topics/digital-health" target="_blank" rel="noopener noreferrer">https://www.who.int/health-topics/digital-health</a>
      </li>
      <li>
        U.S. Food and Drug Administration. Artificial Intelligence-Enabled Medical Devices.
        <a href="https://www.fda.gov/medical-devices/digital-health-center-excellence/artificial-intelligence-enabled-medical-devices" target="_blank" rel="noopener noreferrer">https://www.fda.gov/medical-devices/digital-health-center-excellence/artificial-intelligence-enabled-medical-devices</a>
      </li>
      <li>
        World Health Organization. Harnessing Artificial Intelligence for Health.
        <a href="https://www.who.int/teams/digital-health-and-innovation/harnessing-artificial-intelligence-for-health" target="_blank" rel="noopener noreferrer">https://www.who.int/teams/digital-health-and-innovation/harnessing-artificial-intelligence-for-health</a>
      </li>
    </ol>
  `,
} satisfies I18nData['blogPosts']['blogPosts'][string];

export const earlyRespiratoryScreeningForSeniorsBlogPost = {
  slug: 'early-respiratory-screening-senior-citizens',
  title: 'Why Early Respiratory Screening Is Important for Senior Citizens',
  description:
    'How older adults and their care teams can recognize respiratory changes, understand appropriate testing, and act promptly when symptoms arise.',
  date: 'November 2026',
  image: '/images/blog/early-respiratory-screening-senior-citizens.png',
  content: `
    <p>
      Breathing changes can be easy to explain away as part of getting older. A cough that lingers, getting winded during familiar activities, or feeling unusually tired may seem minor at first. But new or worsening respiratory symptoms deserve attention at any age, and especially in later life, when some respiratory infections are more likely to become serious.
    </p>

    <p>
      Early attention does not mean every older adult needs the same test. It means noticing changes, discussing personal risks with a healthcare professional, and choosing an evaluation that fits the person.
    </p>

    <h2>Why respiratory health deserves attention with age</h2>
    <p>
      Age can affect how the body responds to illness, and many older adults also live with conditions such as heart disease, diabetes, or chronic lung disease. Together, these factors can raise the risk of severe illness from respiratory viruses. The U.S. Centers for Disease Control and Prevention (CDC) identifies adults 65 and older as being at higher risk of getting very sick from respiratory illnesses.
    </p>
    <p>
      This does not mean that breathlessness or a cough is simply “normal aging.” A change from someone's usual breathing, stamina, or cough pattern is useful information to share with a clinician.
    </p>

    <h2>Notice changes and bring them up</h2>
    <p>Consider contacting a healthcare professional about symptoms such as:</p>
    <ul>
      <li>A cough that persists, returns often, or produces more mucus than usual.</li>
      <li>New wheezing, chest tightness, or shortness of breath during everyday tasks.</li>
      <li>Repeated respiratory infections or a longer recovery than expected.</li>
      <li>Unusual fatigue or a noticeable decline in normal activity.</li>
    </ul>
    <p>
      Symptoms can have many causes, and a clinician can help determine whether they need evaluation. Seek urgent medical care for severe breathing difficulty, chest pain or pressure, sudden confusion, or rapidly worsening symptoms.
    </p>

    <h2>What “screening” can mean</h2>
    <p>
      Screening looks for a condition before symptoms are recognized; diagnostic testing investigates symptoms or a specific concern. A clinician may ask about symptoms, smoking history, environmental exposures, medications, and other health conditions before deciding what to do. Depending on the situation, evaluation might include a breathing test such as spirometry, an oxygen measurement, imaging, or testing for an infection. These tests answer different questions and are not interchangeable.
    </p>
    <p>
      More testing is not always better. For example, the U.S. Preventive Services Task Force recommends against screening adults who have no symptoms for chronic obstructive pulmonary disease (COPD). This recommendation does not apply to people with respiratory symptoms, who may need clinical evaluation. Lung cancer screening is a separate decision: the Task Force recommends annual low-dose CT for eligible adults ages 50 to 80 with at least a 20 pack-year smoking history who currently smoke or quit within the past 15 years. A healthcare professional can explain whether those criteria apply and discuss benefits and harms.
    </p>

    <h2>Make a check-in useful</h2>
    <p>Before an appointment, it may help to note:</p>
    <ul>
      <li>When the change began and whether it is getting better or worse.</li>
      <li>Which activities bring on symptoms and how they compare with your usual routine.</li>
      <li>Past or current tobacco use, workplace or household exposures, and recent infections.</li>
      <li>Any medicines, vaccinations, or chronic conditions you want to review.</li>
    </ul>
    <p>
      Ask what symptoms should prompt a call, which tests are appropriate for your situation, and whether you may qualify for any recommended screening. For adults at higher risk who become sick with a respiratory virus, prompt contact with a healthcare professional can help determine whether testing or time-sensitive treatment is appropriate.
    </p>

    <h2>Protecting respiratory health is an ongoing conversation</h2>
    <p>
      Staying up to date with recommended vaccines, avoiding tobacco smoke, reducing exposure to irritating pollutants when possible, and seeking advice when breathing changes are practical ways to support respiratory health. A personalized conversation can turn a vague concern into a clear next step—and help older adults and their care teams make informed decisions together.
    </p>
    <p>
      Virufy is a nonprofit exploring how AI and respiratory sounds could contribute to more accessible respiratory health screening. The technology is in development; it is not a diagnosis and does not replace evaluation by a healthcare professional.
    </p>

    <h2>References</h2>
    <ul>
      <li>
        <a href="https://www.cdc.gov/respiratory-viruses/about/" target="_blank" rel="noopener noreferrer">
          CDC: About Respiratory Illnesses
        </a>
      </li>
      <li>
        <a href="https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/chronic-obstructive-pulmonary-disease-screening" target="_blank" rel="noopener noreferrer">
          U.S. Preventive Services Task Force: COPD Screening
        </a>
      </li>
      <li>
        <a href="https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/lung-cancer-screening" target="_blank" rel="noopener noreferrer">
          U.S. Preventive Services Task Force: Lung Cancer Screening
        </a>
      </li>
      <li>
        <a href="https://www.cdc.gov/respiratory-viruses/treatment/" target="_blank" rel="noopener noreferrer">
          CDC: Treatment of Respiratory Viruses
        </a>
      </li>
    </ul>
  `,
} satisfies I18nData['blogPosts']['blogPosts'][string];

export const blogPosts: I18nData['blogPosts']['blogPosts'] = {
  'silent-smog-hidden-impact': {
    slug: 'silent-smog-hidden-impact',
    title: 'Silent Smog: The Hidden Impact on Your Lungs',
    description:
      'How everyday air pollution silently damages lung health and why standard AQI apps fall short.',
    date: 'April 2026',
    content: `
      <p>
        City air quality apps offer broad AQI (Air Quality Index) and PM2.5 (tiny airborne particles 2.5 micrometers or smaller)
        averages but overlook personalized lung impacts from daily smog exposure. This "silent smog" conceals airway inflammation,
        chronic coughs, and escalating disease risks that develop quietly.
      </p>

      <h2>Limitations of Standard Apps</h2>
      <p>
        AQI metrics represent city-wide snapshots, ignoring your specific encounters with traffic fumes, indoor contaminants,
        or individual vulnerabilities. Fine PM2.5 particles invade deep lung tissue, triggering oxidative stress on even
        moderate pollution days. Global smog-pollen interactions or NO2 (nitrogen dioxide) emissions intensify threats for
        asthma and COPD patients.
      </p>

      <h2>Progressive Lung Effects</h2>
      <p>
        Pollutants inflame respiratory passages, causing wheezing, excess phlegm, and steady lung capacity erosion without
        immediate alerts. Prolonged contact heightens COPD, lung cancer, and cardiovascular dangers, with symptoms lagging exposures.
        Non-smokers and youth endure disproportionate chronic bronchitis burdens from these stealthy assaults.
      </p>

      <h2>Everyday Invisible Culprits</h2>
      <ul>
        <li>Exhaust particles (NO2, black carbon) incite coughs via genetic predispositions.</li>
        <li>Haze infiltrating homes prolongs undetected irritation.</li>
        <li>Pollution reductions directly lessen cough incidence.</li>
      </ul>

      <p>
        Virufy is pioneering an AI screening tool crowdsourcing cough data worldwide to refine models for early detection and outbreak insights.
        They're building a user-friendly app with instant, anonymous feedback while prioritizing data privacy and advancing global respiratory health.
      </p>

      <h2>References</h2>
      <ul>
        <li>
          <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9066887/" target="_blank" rel="noopener noreferrer">
            National Center for Biotechnology Information (2022)
          </a>
        </li>
        <li>
          <a href="https://www.asthmaandlung.org.uk/living-with/air-pollution/your-lungs" target="_blank" rel="noopener noreferrer">
            Asthma + Lung UK (Your lungs and air pollution)
          </a>
        </li>
      </ul>
    `,
  },
  'screen-early-live-better': {
    slug: 'screen-early-live-better',
    title: 'Screen Early, Live Better',
    description:
      'Why catching respiratory disease early matters, and why making screening more accessible is one of the most important problems in global health right now.',
    date: 'April 2026',
    content: `
    <p>
      Respiratory disease is one of the leading causes of preventable death worldwide. Yet most people don't think about their lung health until something has already gone wrong. A persistent cough gets dismissed. Shortness of breath gets blamed on aging. By the time symptoms are impossible to ignore, significant damage is often already done.
    </p>

    <h2>Why Respiratory Disease Goes Undetected</h2>
    <p>
      The lungs are remarkably adaptive. They compensate quietly as function declines, meaning early-stage disease rarely announces itself. Conditions like COPD, asthma, and early pulmonary infections can progress for months, sometimes years, without obvious symptoms.
    </p>
    <p>
      Standard clinical screening exists, but access is uneven. In many parts of the world, a spirometry test or chest X-ray requires a doctor referral, specialist availability, and a working health system. These layers of friction mean most people never seek screening until a health crisis forces the issue.
    </p>
    <p>
      Research consistently shows that respiratory conditions identified before they become severe respond better to treatment and lifestyle intervention. The challenge is that the window when action is most useful is also the window when most people feel well enough to ignore the issue.
    </p>

    <h2>What Early Detection Actually Changes</h2>
    <p>
      The case for early screening isn't abstract. It's grounded in a consistent pattern across respiratory conditions: outcomes are meaningfully better when disease is identified before it becomes symptomatic or severe.
    </p>
    <ul>
      <li>
        <strong>COPD caught early.</strong> Lifestyle changes and management started before significant airflow obstruction can slow progression substantially, while late-stage COPD is largely irreversible.
      </li>
      <li>
        <strong>Respiratory infections identified sooner.</strong> Early intervention reduces the risk of complications like pneumonia and hospitalization, and limits community spread of contagious illness.
      </li>
      <li>
        <strong>Asthma managed proactively.</strong> People who understand their triggers and baseline function earlier tend to experience fewer acute episodes and better long-term quality of life.
      </li>
    </ul>

    <h2>Taking Control of Your Own Health</h2>
    <p>
      For most of medical history, health monitoring happened reactively. You showed up when something was wrong, a professional assessed you, and you received a verdict. The shift happening now is different: individuals can access more information about their own bodies, earlier, without waiting for a system to initiate it.
    </p>
    <p>
      This isn't about replacing clinical care. It's about closing the gap between how people actually behave (they avoid appointments, they rationalize symptoms, they wait) and the moment when actionable information would be most useful to them.
    </p>
    <p>
      The simplest version of taking control looks like this: knowing your baseline, noticing when something changes, and having a path to act on that information quickly before the change becomes a crisis.
    </p>

    <h2>The Sounds Your Body Is Already Making</h2>
    <p>
      Cough patterns, breathing rhythm, and vocal characteristics change measurably when respiratory health is compromised. Clinicians have used auscultation for over a century. What has changed is the ability to analyze these signals at scale, without specialized equipment, using the microphone already in your pocket.
    </p>
    <p>
      Research from institutions including MIT, Cambridge, and Carnegie Mellon has shown that AI models trained on cough and breathing data can detect patterns associated with specific respiratory conditions. The science is still being validated and refined, and Virufy is contributing to that process by building one of the largest crowdsourced respiratory datasets in the world.
    </p>

    <h2>How Virufy Is Working on This</h2>
    <p>
      256,600 PCR-tested patients in clinical studies conducted in Colombia, Japan, Pakistan, and India (<a href="https://sabeconomics.org/ojs/index.php/jbep/article/view/232" target="_blank" rel="noopener noreferrer">Khanzada et al., 2025, Journal of Behavioral Economics for Policy</a>).
    </p>
    <p>
      Virufy is a nonprofit developing AI-powered respiratory screening technology. The team is currently in the data collection phase, gathering cough recordings from contributors worldwide to train and validate detection models across a diverse global population. Clinical and government approvals are required before a screening tool can be deployed.
    </p>
    <p>
      The goal is a free, accessible tool that works in low-income countries as readily as it works in well-resourced healthcare systems. Getting there requires building a dataset that reflects the full range of the people it will serve.
    </p>

    <h2>What You Can Do Now</h2>
    <p> The most important shift is attitudinal: treat your respiratory health as something worth monitoring, not just something to address when it breaks. A few practical starting points: </p>
    <ul>
      <li>
        <strong>Know your baseline.</strong> Notice how you breathe at rest, after exertion, first thing in the morning. Changes are only meaningful when you have a reference point.
      </li>
      <li>
        <strong>Don't rationalize persistent symptoms.</strong> A cough lasting more than three weeks, unexplained breathlessness, or recurring chest tightness deserves a conversation with a clinician.
      </li>
      <li>
        <strong>Contribute to early screening research.</strong> Tools like Virufy's data collection app get better when more people from more places participate. Early contributors are helping build the screening capability that future users will rely on.
      </li>
    </ul>

    <p>
      Screening early doesn't guarantee a clean result. But it gives you information while it's still useful, while there's still time to act, to adjust, to get ahead of something that would otherwise get ahead of you.
    </p>

    <h2>References</h2>
    <ul>
      <li>
        <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9655248/" target="_blank" rel="noopener noreferrer">
          National Center for Biotechnology Information — "Severe Air Pollution Exposure and Long-Term Health Outcomes" (2022)
        </a>
      </li>
      <li>
        <a href="https://www.asthmaandlung.org.uk/living-with/air-pollution/your-lungs" target="_blank" rel="noopener noreferrer">
          Asthma + Lung UK — "Air pollution effects on your lungs"
        </a>
      </li>
      <li>
        <a href="https://www.who.int/news-room/questions-and-answers/item/who-global-air-quality-guidelines" target="_blank" rel="noopener noreferrer">
          World Health Organization — "Global Air Quality Guidelines" (2021)
        </a>
      </li>
    </ul>
  `,
  },
  'world-no-tobacco-day': {
    slug: 'world-no-tobacco-day',
    title: 'World No Tobacco Day',
    description:
      'A global health awareness initiative highlighting the dangers of tobacco use and the importance of lung health and prevention.',
    date: 'May 2026',
    content: `
      <p>
        Every year on May 31st, the global community recognizes World Health Organization’s World No Tobacco Day — a global initiative created to raise awareness about the harmful effects of tobacco use and advocate for policies that protect public health. Established in 1987, this day serves as a reminder that tobacco remains one of the leading preventable causes of death worldwide, contributing to millions of deaths each year through cancer, chronic respiratory disease, cardiovascular disease, and other serious health conditions.
      </p>

      <h2>Why World No Tobacco Day Matters</h2>
      <p>
        Tobacco use impacts people of all ages, backgrounds, and communities. Cigarette smoking, vaping, and smokeless tobacco products expose users to harmful chemicals that damage the lungs, heart, and immune system. Secondhand smoke also poses serious health risks, especially for children, older adults, and individuals with pre-existing respiratory conditions.
      </p>
      <p>
        According to global health organizations, tobacco use is strongly linked to diseases such as chronic obstructive pulmonary disease (COPD), lung cancer, emphysema, and chronic bronchitis. Over time, tobacco smoke damages lung tissue, reduces lung function, and increases inflammation in the respiratory system, making it harder for the body to breathe and fight infection.
      </p>

      <h2>The Growing Concern Around Youth Tobacco Use</h2>
      <p>
        One of today’s greatest public health concerns is the tobacco industry’s continued targeting of younger generations. Flavored tobacco and vaping products — including fruit, candy, mint, and dessert-inspired flavors — are often designed to appear more appealing to teens and young adults. Bright packaging, influencer marketing, and social media campaigns have contributed to increased experimentation among youth populations worldwide.
      </p>

      <h2>The Impact of Tobacco on Lung Health</h2>
      <p>
        The lungs are among the organs most affected by tobacco use. Harmful chemicals inhaled through smoking or vaping can scar lung tissue, narrow airways, and reduce oxygen exchange. Over time, this damage may lead to chronic coughing, shortness of breath, wheezing, and severe respiratory disease.
      </p>
      <p>
        Early detection and prevention are essential. Many lung diseases develop gradually, and symptoms are often ignored until significant damage has already occurred. Increasing access to respiratory screening and digital health innovation may help identify at-risk individuals sooner and support better long-term outcomes.
      </p>

      <h2>Resources to Help Quit Tobacco</h2>
      <p>
        Quitting tobacco can significantly improve overall health and reduce the risk of serious disease. While quitting is challenging, support and resources are available:
      </p>
      <ul>
        <li>National quitlines 1-800-QUIT-NOW</li>
        <li>          <a href="https://www.cancer.org/cancer/risk-prevention/tobacco/guide-quitting-smoking/nicotine-replacement-therapy.html" target="_blank" rel="noopener noreferrer">Nicotine replacement therapies</a></li>
        <li>
            <a href="https://nicotine-anonymous.org/" target="_blank" rel="noopener noreferrer">Nicotine Anonymous</a>
                </li>
        <li>
          <a href="https://smokefree.gov/tools-tips/quitstart" target="_blank" rel="noopener noreferrer">
            https://smokefree.gov/tools-tips/quitstart
          </a>
        </li>
        <li><a href="https://chwtraining.org/blog-10-free-apps-tobacco-cessation/" target="_blank" rel="noopener noreferrer">10 Free Apps for Tobacco Cessation</a></li>
      </ul>

      <h2>Virufy’s Commitment to Respiratory Health Innovation</h2>
      <p>
  At
  <a
    href="https://virufy.org"
    target="_blank"
    rel="noopener noreferrer"
    className="text-blue-600 underline hover:text-blue-800"
  >
    Virufy
  </a>
  , we believe technology can play a powerful role in improving respiratory health access and early detection. Virufy is developing AI-powered tools designed to analyze cough and respiratory acoustic sounds to help screen for potential lung disease risks in a fast, scalable, and accessible way.
</p>
      <p>
        By leveraging artificial intelligence and digital health innovation, Virufy aims to support earlier identification of respiratory conditions and improve access to preventative care — particularly in underserved communities where access to traditional screening tools may be limited.
      </p>

      <p>
        This World No Tobacco Day, we encourage individuals, families, healthcare leaders, and communities to prioritize lung health, support tobacco prevention efforts, and advocate for healthier futures for the next generation.
      </p>

      <h2>References</h2>
      <ul>
        <li><a href="https://www.who.int/campaigns/world-no-tobacco-day" target="_blank" rel="noopener noreferrer">World Health Organization – World No Tobacco Day</a></li>
        <li><a href="https://www.cdc.gov/tobacco/e-cigarettes/about.html" target="_blank" rel="noopener noreferrer">Centers for Disease Control and Prevention – Health Effects of Smoking</a></li>
        <li><a href="https://www.lung.org/quit-smoking/smoking-facts/health-effects" target="_blank" rel="noopener noreferrer">American Lung Association – Tobacco and Lung Health</a></li>
      </ul>
    `,
  },
  'the-next-step-in-respiratory-public-health': {
    slug: 'the-next-step-in-respiratory-public-health',
    title: 'The Next Step in Respiratory Public Health',
    description:
      'How community-centered screening initiatives are expanding what early detection looks like, and where AI fits into that work.',
    date: 'June 15th, 2026',
    content: `
    <p>
      In communities across the United Kingdom, adults aged 55 to 74 with a history of smoking are now being invited to free lung health checks through the NHS Lung Cancer Screening Programme. In the United States, the Preventive Services Task Force has expanded its lung cancer screening eligibility to reach millions more people than previous guidelines covered. Across Asia, national tuberculosis control programs have incorporated respiratory assessment as a routine part of community health visits.
    </p>

    <p>
      These are not small developments. They represent years of clinical research, public health investment, and policy work, and the communities they reach benefit from them in measurable ways. Early-stage detection rates through the NHS programme have reached levels far above the national average for cancers diagnosed outside of screening. The case for bringing respiratory screening closer to communities has been made, and governments are acting on it.
    </p>

    <p>
      The next question is how to extend that momentum further.
    </p>

    <h2>What Cough Analysis Adds to This Picture</h2>
    <p>
      Research published across institutions including MIT, Cambridge, and in peer-reviewed journals including the Journal of Medical Internet Research has demonstrated that AI models trained on cough and breathing recordings can identify patterns associated with respiratory conditions including COPD, asthma, and respiratory infections. The acoustic characteristics of a cough change measurably when airways are inflamed, narrowed, or compromised. Those changes are detectable in the audio signal itself, even when symptoms feel mild to the person producing them.
    </p>

    <p>
      The significance of this for community health is practical. A spirometry machine requires a clinical setting, trained technicians, and consistent maintenance. A chest CT requires radiology infrastructure. A cough recorded on a smartphone requires none of these things. The device is already present in the communities that national screening programs are working hardest to reach.
    </p>

    <p>
      A validated acoustic screening tool would not replace spirometry or clinical assessment. It would function as a first layer: extending the reach of existing programs into populations that fixed infrastructure cannot serve on its own, and flagging individuals who warrant follow-up before their condition reaches a stage where the options narrow.
    </p>

    <h2>Where Virufy Is in This Work</h2>
    <p>
      Virufy is a nonprofit developing AI-powered respiratory screening technology grounded in this science. The organization is currently in the data collection phase, building one of the largest crowdsourced respiratory datasets in the world by gathering cough and breathing recordings from contributors across diverse geographies, ages, and health profiles. 256,600 PCR-tested patients in clinical studies conducted in Colombia, Japan, Pakistan, and India have been enrolled (<a href="https://sabeconomics.org/ojs/index.php/jbep/article/view/232" target="_blank" rel="noopener noreferrer">Khanzada et al., 2025, Journal of Behavioral Economics for Policy</a>).
    </p>

    <p>
      The goal is a free screening tool that can sit alongside the community health infrastructure that national programs have already built, extending their reach without requiring new clinical equipment or specialist staffing. Clinical and regulatory approvals are required before any tool can be deployed, and that process is underway in parallel with the science.
    </p>

    <h2>Why the Data Has to Come from Communities</h2>
    <p>
      For acoustic screening to work reliably across the populations national programs are trying to serve, the models powering it need to be trained on data that reflects those populations. Accent, age, environmental exposure, and the specific respiratory disease profiles common in different regions all affect how a model performs. A model trained without adequate representation from the communities it will eventually serve will not perform well for them.
    </p>

    <p>
      This is why participation in data collection is itself a form of public health contribution. Research using datasets including Cambridge and Virufy has shown that AI models trained on narrow data perform significantly worse when tested across different populations and conditions, reinforcing that broad, diverse contribution is not optional. It is the foundation the science has to be built on.
    </p>

    <p>
      Contributing a recording means helping to ensure that the tools being developed will work for people who share your background, your environment, and your health context. That connection between individual participation and community-level outcomes is what makes this phase of the work matter.
    </p>

    <h2>References</h2>
    <ul>
      <li>
        <a href="https://www.nhs.uk/conditions/lung-health-checks/" target="_blank" rel="noopener noreferrer">
          NHS - Lung Health Checks
        </a>
      </li>
      <li>
        <a href="https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/lung-cancer-screening" target="_blank" rel="noopener noreferrer">
          United States Preventive Services Task Force - Lung Cancer Screening Recommendation
        </a>
      </li>
      <li>
        <a href="https://www.jmir.org/2024/1/e51640" target="_blank" rel="noopener noreferrer">
          Journal of Medical Internet Research - Limitations of Cough Sound-Based COVID-19 Diagnosis AI Models (2024)
        </a>
      </li>
      <li>
        <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8545201/" target="_blank" rel="noopener noreferrer">
          National Center for Biotechnology Information - Cough Sound Detection and Diagnosis Using Artificial Intelligence
        </a>
      </li>
    </ul>
  `,
  },
  'the-future-of-digital-solutions': {
    slug: 'the-future-of-digital-solutions',
    title: 'The Future of Digital Solutions',
    description:
      'How digital technology is making early health detection accessible to more people, and where AI-powered respiratory screening fits into that shift.',
    date: 'June 2026',
    content: `
    <p>
      Healthcare has always been defined by access. Access to doctors, to equipment, to information, and to the moment when that information is still useful enough to act on. For most of history, that access has been unevenly distributed, shaped by geography, income, and the availability of physical infrastructure. A hospital in a major city and a clinic in a rural village are not the same resource, and the gap between them has real consequences for the people on either side of it.
    </p>

    <p>
      Digital health is changing the terms of that equation. Not by replacing what hospitals do, but by extending what is possible before someone needs a hospital at all.
    </p>

    <h2>What Digital Health Actually Means</h2>
    <p>
      Digital health solutions cover a wide range of tools: wearable devices that track heart rate and sleep, apps that help people manage chronic conditions, telemedicine platforms that connect patients with clinicians remotely, and AI systems that analyze medical images or patient data to support diagnosis. What these tools share is the ability to bring health information closer to the person who needs it, at lower cost and with fewer logistical barriers than traditional clinical infrastructure requires.
    </p>

    <p>
      The shift this represents is not simply technological. It is a change in who gets to participate in their own healthcare, and when. A person who can monitor their blood glucose at home, or flag an irregular heartbeat before it becomes a crisis, is in a meaningfully different position than one who only receives that information during a clinical visit that may happen weeks or months later.
    </p>

    <p>
      The most consequential digital health tools are not necessarily the most sophisticated. They are the ones that travel furthest into the spaces conventional healthcare cannot reach.
    </p>

    <h2>Where Virufy Fits Into the Broader Digital Health Story</h2>
    <p>
      Virufy is a nonprofit developing AI-powered respiratory screening technology that sits at the intersection of everything digital health promises: accessible, low-cost, and designed from the ground up to reach the communities that need it most.
    </p>

    <p>
      The organization is currently in the data collection phase, gathering cough and breathing recordings from contributors across diverse geographies, ages, and health profiles. 256,600 PCR-tested patients in clinical studies conducted in Colombia, Japan, Pakistan, and India have been enrolled (<a href="https://sabeconomics.org/ojs/index.php/jbep/article/view/232" target="_blank" rel="noopener noreferrer">Khanzada et al., 2025, Journal of Behavioral Economics for Policy</a>). The goal is a free screening tool that performs as reliably for a patient in a rural community as it does in a well-resourced urban clinic. Clinical and regulatory approvals are required before any tool can be deployed, and that process is underway.
    </p>

    <p>
      What makes Virufy's approach relevant to the broader digital health conversation is not just the technology. It is the model. A nonprofit building a free tool, trained on crowdsourced global data, with the explicit aim of serving populations that commercial health technology rarely prioritizes, represents a different set of values about what digital health should be for.
    </p>

    <h2>What the Future of Digital Health Requires</h2>
    <p>
      The most optimistic version of digital health's future is one where the tools available to a person in a high-income country are equally available to someone in a low-income one. Where a smartphone is genuinely sufficient infrastructure for a meaningful layer of health monitoring. Where the data that trains AI systems reflects the full diversity of the people those systems will eventually serve.
    </p>

    <p>
      Getting there requires more than good technology. It requires broad participation in the research and data collection that makes the technology trustworthy. It requires regulatory frameworks that can evaluate and approve tools designed for global use. And it requires the public, not just researchers and clinicians, to treat their own health data as something worth contributing to a shared scientific effort.
    </p>

    <p>
      Contributing a cough recording to
      <a
        href="https://virufy.org"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 underline hover:text-blue-800"
      >
        Virufy
      </a>
      's dataset is one small, concrete version of that participation. Individually it is a minor action. At scale, across thousands of contributors from dozens of countries, it is the foundation on which a genuinely accessible respiratory screening tool gets built.
    </p>

    <p>
      The future of digital health is not waiting for a single breakthrough. It is being assembled, incrementally, from exactly this kind of collective effort.
    </p>

    <h2>References</h2>
    <ul>
      <li>
        <a href="https://www.who.int/health-topics/digital-health" target="_blank" rel="noopener noreferrer">
          World Health Organization - Digital Health
        </a>
      </li>
      <li>
        <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8545201/" target="_blank" rel="noopener noreferrer">
          National Center for Biotechnology Information - Cough Sound Detection and Diagnosis Using Artificial Intelligence
        </a>
      </li>
      <li>
        <a href="https://www.media.mit.edu/publications/detecting-covid-19-from-cough-sounds/" target="_blank" rel="noopener noreferrer">
          MIT Media Lab - Detecting COVID-19 via Cough Sounds Using Artificial Intelligence (2020)
        </a>
      </li>
      <li>
        <a href="https://www.thelancet.com/journals/landig/home" target="_blank" rel="noopener noreferrer">
          The Lancet Digital Health - Digital Health Technologies and the Future of Healthcare
        </a>
      </li>
    </ul>
  `,
  },
  'bringing-respiratory-screening-to-the-communities-that-need-it-most': {
    slug: 'bringing-respiratory-screening-to-the-communities-that-need-it-most',
    title:
      'Bringing Respiratory Screening to the Communities That Need It Most',
    description:
      'How AI-powered cough analysis could change what early detection looks like for low-income communities worldwide.',
    date: 'July 2026',
    content: `
    <p>
      Respiratory disease does not distribute itself evenly. The communities carrying the highest burden of conditions like COPD, tuberculosis, and chronic respiratory infection are also, consistently, the ones with the least access to the tools that catch those conditions early. That overlap is not coincidental. It is the predictable result of a health system built around infrastructure that low-income communities have rarely had reliable access to.
    </p>

    <h2>The Access Problem in Respiratory Health</h2>

    <p>
      Diagnosing respiratory disease in a clinical setting requires equipment, trained personnel, and a functioning referral pathway. Spirometry machines need calibration and maintenance. Chest imaging requires radiology infrastructure. Specialist consultations require specialists. In low-income communities, whether in rural sub-Saharan Africa, underserved urban neighborhoods in the United States, or remote regions across South and Southeast Asia, one or more of these requirements is frequently absent.
    </p>

    <p>
      The consequence is not that respiratory disease is rarer in these communities. It goes undetected longer, progresses further before anyone intervenes, and is treated at the stage when outcomes are worst and costs are highest. A condition that is manageable when caught early becomes debilitating when caught late. That difference in timing is largely a difference in access.
    </p>

    <h2>What Changes When the Tool Is a Phone</h2>

    <p>
      Research from institutions including MIT and Cambridge has demonstrated that AI models trained on cough and breathing recordings can detect patterns associated with respiratory conditions with meaningful accuracy. The acoustic characteristics of a cough change measurably when airways are inflamed or obstructed, and those changes are present in the audio signal even when symptoms feel mild.
    </p>

    <p>
      The device required to capture that audio is a smartphone. Smartphone penetration in low-income countries has grown substantially over the past decade and continues to rise. This matters because it means the distribution network for a cough-based screening tool already exists in the communities that need it most, without requiring new clinical equipment, trained technicians, or a referral system to activate it.
    </p>

    <p>
      A community health worker conducting home visits does not need a spirometry machine if a validated screening tool on their phone can flag which patients warrant follow-up. A person in a rural area without nearby clinical access does not need to travel to a hospital for an initial assessment if that assessment can happen where they are. These are not marginal improvements. They represent a fundamentally different model of what early detection can look like for communities that have been outside the reach of conventional screening.
    </p>

    <h2>How Virufy Is Working Toward This</h2>

    <p>
      Virufy is a nonprofit developing AI-powered respiratory screening technology with the explicit goal of making it free and accessible to everyone, including the communities that commercial health technology rarely prioritizes. The organization is currently in the data collection phase, gathering cough and breathing recordings from contributors across diverse geographies, ages, and health profiles. 256,600 PCR-tested patients in clinical studies conducted in Colombia, Japan, Pakistan, and India have been enrolled (<a href="https://sabeconomics.org/ojs/index.php/jbep/article/view/232" target="_blank" rel="noopener noreferrer">Khanzada et al., 2025, Journal of Behavioral Economics for Policy</a>).
    </p>

    <p>
      Clinical and regulatory approvals are required before any screening tool can be deployed, and that process is underway. The foundation being built now, a globally representative dataset that reflects the full diversity of the people the tool will eventually serve, is what determines whether the technology works equitably when it arrives.
    </p>

    <p>
      A model trained without adequate data from low-income populations will not perform reliably for them. This is why participation in the data collection effort from contributors in these communities is not a secondary concern. It is central to whether the tool delivers on its promise.
    </p>

    <h2>What This Means for People Right Now</h2>

    <p>
      The tool is not yet available. But the work being done today is directly connected to whether low-income communities benefit from it when it is. Contributing a cough recording to Virufy's dataset is a concrete way to be part of that process, ensuring that the science being built reflects the communities that have the most to gain from it.
    </p>

    <p>
      Respiratory disease has long been a condition where your outcome depends heavily on where you were born and how much money you have. The goal of this work is to make early detection something that is true regardless of either.
    </p>

    <h2>References</h2>

    <ul>
      <li>
        World Health Organization —
        <a
          href="https://www.who.int/health-topics/chronic-respiratory-diseases"
          target="_blank"
          rel="noopener noreferrer"
        >
          "Chronic Respiratory Diseases"
        </a>
      </li>

      <li>
        MIT Media Lab —
        <a
          href="https://www.media.mit.edu/publications/detecting-covid-19-from-cough-sounds/"
          target="_blank"
          rel="noopener noreferrer"
        >
          "Detecting COVID-19 via Cough Sounds Using Artificial Intelligence" (2020)
        </a>
      </li>

      <li>
        National Center for Biotechnology Information —
        <a
          href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8545201/"
          target="_blank"
          rel="noopener noreferrer"
        >
          "Cough Sound Detection and Diagnosis Using AI"
        </a>
      </li>

      <li>
        The Lancet —
        <a
          href="https://www.thelancet.com/journals/lancet/home"
          target="_blank"
          rel="noopener noreferrer"
        >
          "Health Equity and Access in Low Income Settings"
        </a>
      </li>
    </ul>
  `,
  },
  'building-ai-for-healthcare-what-makes-medtech-different': {
    slug: 'building-ai-for-healthcare-what-makes-medtech-different',
    title: 'Building AI for Healthcare: What Makes MedTech Different?',
    description:
      'Why developing AI for healthcare is not like developing AI for anything else, and why that distinction matters for everyone and how it will eventually serve.',
    date: 'August 2026',
    content: `
      <p>
        When an AI system gets something wrong in most industries, the consequences are recoverable. A bad recommendation is ignored. A miscalculated route gets corrected. In healthcare, the consequences can be irreversible. That difference in stakes shapes everything about how medical AI is built, validated, and deployed.
      </p>

      <h2>The Data Problem Is Not the Same Problem</h2>

      <p>
        Healthcare data is deeply personal, legally protected, and extraordinarily difficult to collect at scale across diverse populations. For respiratory AI specifically, cough and breathing sounds vary across age groups, languages, environmental exposures, and geographic regions. A model trained on recordings from one population will not perform reliably for another. This is not a minor calibration issue. It is a fundamental question of whether the tool works for the people who need it most.
      </p>

      <p>
        Virufy is addressing this directly, having enrolled 256,600 PCR-tested patients in clinical studies conducted in Colombia, Japan, Pakistan, and India (<a href="https://sabeconomics.org/ojs/index.php/jbep/article/view/232" target="_blank" rel="noopener noreferrer">Khanzada et al., 2025, Journal of Behavioral Economics for Policy</a>), to ensure the dataset reflects the full range of people the tool will eventually serve.
      </p>

      <h2>Regulation Exists for a Reason</h2>

      <p>
        Consumer technology moves fast. Healthcare AI moves deliberately. A tool used to inform clinical decisions needs to demonstrate safety and efficacy before it reaches patients, not after. In the United States, AI-based medical devices are regulated by the FDA. The European Union applies the Medical Device Regulation with additional guidance specifically addressing AI systems.
      </p>

      <p>
        For Virufy, clinical and regulatory approvals are required before any screening tool can be deployed. This is the process by which a promising research signal becomes something a clinician or patient can trust.
      </p>

      <h2>The Validation Standard Is Higher</h2>

      <p>
        In most AI applications, strong test dataset performance means a model is ready to ship. In healthcare it is the beginning of the validation process, not the end. A medical AI tool must demonstrate consistent performance across populations, settings, and hardware that were not part of the original training data, and must be robust to the conditions of real-world use including noisy environments and variable recording quality.
      </p>

      <h2>The Human Stakes Change the Design Philosophy</h2>

      <p>
        Most consumer AI is designed to be maximally engaging. Healthcare AI is designed to be maximally trustworthy. A respiratory screening tool that generates false negatives causes direct harm in proportion to how widely it is deployed. One that generates too many false positives creates alert fatigue and erodes trust. Getting that balance right requires clinical expertise alongside engineering expertise, and ongoing monitoring after deployment.
      </p>

      <p>
        This is why credible healthcare AI moves more slowly than headlines suggest it should. The pace is a reflection of what the work actually requires.
      </p>

      <h2>What This Means for People Who Contribute</h2>

      <p>
        Every cough recording contributed to Virufy's dataset is a piece of the foundation on which a clinically validated, globally representative screening tool gets built. In healthcare AI, who participates in building the science directly determines who benefits from it when it arrives.
      </p>

      <h2>References</h2>

      <ul>
        <li>
          U.S. Food and Drug Administration —
          <a
            href="https://www.fda.gov/medical-devices"
            target="_blank"
            rel="noopener noreferrer"
          >
            "FDA Medical Devices"
          </a>
        </li>

        <li>
          European Commission —
          <a
            href="https://ec.europa.eu/health/medical-devices-sector/new-regulations_en"
            target="_blank"
            rel="noopener noreferrer"
          >
            "Medical Device Regulation (MDR) and AI"
          </a>
        </li>

        <li>
          Journal of Medical Internet Research —
          <a
            href="https://www.jmir.org/2024/1/e51640"
            target="_blank"
            rel="noopener noreferrer"
          >
            "Limitations of Cough Sound-Based COVID-19 Diagnosis AI Models" (2024)
          </a>
        </li>

        <li>
          National Center for Biotechnology Information —
          <a
            href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8545201/"
            target="_blank"
            rel="noopener noreferrer"
          >
            "Cough Sound Detection and Diagnosis Using Artificial Intelligence"
          </a>
        </li>
      </ul>
    `,
  },
  'the-science-of-sound-and-health': {
    slug: 'the-science-of-sound-and-health',
    title: 'The Science of Sound and Health',
    description:
      'What cough acoustics reveal about respiratory function, and how AI is learning to read those signals at scale.',
    date: 'July 2026',
    content: `
    <p>
      Cough acoustics represent a clinically underutilized diagnostic signal. The acoustic output of a cough is shaped by the physical state of the airways, vocal cords, bronchial walls, and lung tissue. Inflammation, airway narrowing, mucus load, and alveolar damage each alter cough biomechanics in ways that produce measurable differences in the resulting sound. These differences manifest across frequency distribution, the ratio of voiced to unvoiced components, and the temporal envelope of the expulsive phase. Taken together, they constitute a disease-specific acoustic profile that AI systems are increasingly capable of classifying.
    </p>

    <h2>Signal Extraction and Model Architecture</h2>

    <p>
      Most published approaches convert raw audio into mel-frequency cepstral coefficients or log-mel spectrograms before classification. Convolutional neural networks have shown strong baseline performance on these representations. Transformer-based architectures are showing comparable or superior results on larger datasets, particularly where temporal dependencies in the cough signal are diagnostically relevant.
    </p>

    <p>
      Studies from MIT, Cambridge, and published in the Journal of Medical Internet Research have demonstrated that models trained on sufficiently large datasets can distinguish cough patterns associated with COVID-19, COPD, asthma, and pertussis from healthy baselines with clinically meaningful sensitivity and specificity under controlled conditions. Reported performance figures vary considerably across studies, largely as a function of dataset composition and recording conditions.
    </p>

    <h2>The Generalizability Problem</h2>

    <p>
      Performance degradation across populations is the central unresolved challenge in this field. Models trained on homogeneous datasets show significant accuracy drops when tested across different age groups, disease severities, recording environments, device types, and linguistic backgrounds. This is well-documented and directly limits the clinical applicability of models trained on the datasets currently available in the literature.
    </p>

    <p>
      Addressing this requires training data that reflects the acoustic and epidemiological diversity of the populations the tool will serve: variation in age, sex, comorbidity profile, environmental exposure, regional disease prevalence, and language. No existing publicly available cough dataset achieves this at the scale needed for robust generalization.
    </p>

    <h2>Where Virufy Is in This Work</h2>

    <p>
      Virufy is a nonprofit currently building a globally representative respiratory sound dataset to address exactly this gap. 256,600 PCR-tested patients in clinical studies conducted in Colombia, Japan, Pakistan, and India have been enrolled (<a href="https://sabeconomics.org/ojs/index.php/jbep/article/view/232" target="_blank" rel="noopener noreferrer">Khanzada et al., 2025, Journal of Behavioral Economics for Policy</a>). The focus is on geographic and demographic diversity as the prerequisite for a generalizable model. Clinical and regulatory validation is required before deployment and is underway in parallel with data collection.
    </p>

    <h2>Near-Term Research Directions</h2>

    <p>
      Multimodal approaches combining cough acoustics with breathing sounds, voice characteristics, and structured symptom data are showing improved classification accuracy over single-modality models. Federated learning is gaining traction as a method for training across distributed datasets while managing privacy constraints and the logistical barriers of international data collection.
    </p>

    <p>
      The evidence that cough acoustics contain diagnostically useful information is now substantial. The open problem is building the validation infrastructure and representative datasets needed to make that signal clinically trustworthy at scale.
    </p>

    <h2>References</h2>

    <ul>
      <li>
        <a
          href="https://www.jmir.org/2024/1/e51640"
          target="_blank"
          rel="noopener noreferrer"
        >
          Journal of Medical Internet Research - "Limitations of Cough Sound-Based COVID-19 Diagnosis AI Models" (2024)
        </a>
      </li>
      <li>
        <a
          href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8545201/"
          target="_blank"
          rel="noopener noreferrer"
        >
          National Center for Biotechnology Information - "Cough Sound Detection and Diagnosis Using Artificial Intelligence"
        </a>
      </li>
      <li>
        <a
          href="https://www.media.mit.edu/publications/detecting-covid-19-from-cough-sounds/"
          target="_blank"
          rel="noopener noreferrer"
        >
          MIT Media Lab - "Detecting COVID-19 via Cough Sounds Using Artificial Intelligence" (2020)
        </a>
      </li>
      <li>
        <a
          href="https://www.covid-19-sounds.org/"
          target="_blank"
          rel="noopener noreferrer"
        >
          University of Cambridge - COVID-19 Sounds App Study
        </a>
      </li>
    </ul>
  `,
  },
    'world-lung-day': {
    slug: 'world-lung-day',
    title: 'World Lung Day: Making Every Breath Count',
    description:
      'September 25 is World Lung Day—a global reminder that healthy lungs are fundamental to a healthy life.',
    date: 'September 2026',
    content: `
      <p>
        <strong>September 25 is World Lung Day—a global reminder that healthy lungs are fundamental to a healthy life.</strong>
      </p>

      <p>
        Every breath we take is something we rarely think about—until breathing becomes difficult.
      </p>

      <p>
        Our lungs work continuously, delivering oxygen to the body and removing carbon dioxide with every breath. Lung health affects far more than our ability to breathe; it influences our ability to stay active, work, study, care for others, and maintain our overall quality of life. [1]
      </p>

      <p>
        Yet respiratory health is often overlooked until symptoms become disruptive or a condition has already progressed.
      </p>

      <h2>Lung Health Is Everyone's Health</h2>

      <p>
        Respiratory diseases affect people across every age group and community. Asthma, chronic obstructive pulmonary disease (COPD), pneumonia, tuberculosis, lung cancer, and respiratory infections can have a significant impact on individuals, families, and healthcare systems.
      </p>

      <p>
        According to the World Health Organization, chronic respiratory diseases such as asthma and COPD affect more than half a billion people worldwide and are a leading cause of disability and premature death. Key risk factors include tobacco smoke, air pollution, occupational exposures, and respiratory infections. [3]
      </p>

      <p>
        But lung health isn't only about treating disease. It is also about <strong>prevention, awareness, screening, early identification, and access to appropriate care.</strong>
      </p>

      <p>
        For many people, respiratory problems can begin with symptoms that are easy to dismiss—a persistent cough, changes in breathing, fatigue, or shortness of breath. Limited access to healthcare can make it even more difficult for people to identify potential problems early.
      </p>

      <p>
        That creates an important opportunity for technology to help expand access to respiratory health tools.
      </p>

      <h2>The Opportunity for AI in Respiratory Health</h2>

      <p>
        Healthcare is increasingly exploring how digital technologies and artificial intelligence can make health information and screening more accessible.
      </p>

      <p>
        Virufy is developing AI-powered respiratory health technology that analyzes cough and breathing sounds to identify patterns associated with respiratory conditions. Our approach uses deep learning and audio signal processing to analyze characteristics of respiratory sounds. [4]
      </p>

      <p>
        The vision is straightforward: <strong>what if a simple respiratory sound could become another source of information that helps people take action about their health?</strong>
      </p>

      <p>
        Virufy's technology is being developed with accessibility in mind. Because the approach can use devices with a microphone, such as smartphones and computers, it has the potential to support screening approaches in settings where traditional healthcare infrastructure may be limited. [5]
      </p>

      <p>
        This is particularly important for underserved communities, where access to specialized equipment, trained healthcare professionals, and diagnostic infrastructure can be challenging.
      </p>

      <p>
        Virufy is currently continuing development and data collection, with clinical validation and appropriate regulatory and public-health approvals remaining important steps before broader deployment. [5]
      </p>

      <h2>From Awareness to Action</h2>

      <p>
        World Lung Day is an opportunity to turn awareness into action.
      </p>

      <p>Protecting lung health can begin with everyday choices:</p>

      <ul>
        <li>Avoid tobacco smoke and secondhand smoke.</li>
        <li>Reduce exposure to air pollution when possible.</li>
        <li>Pay attention to persistent or changing respiratory symptoms.</li>
        <li>Stay current with recommended vaccinations and preventive care.</li>
        <li>Maintain an active lifestyle appropriate for your health.</li>
        <li>Understand your personal and environmental respiratory risk factors.</li>
        <li>Talk with a healthcare professional when breathing concerns arise.</li>
      </ul>

      <p>
        The World Health Organization emphasizes that prevention, early diagnosis, and appropriate management are essential components of improving lung health. [1]
      </p>

      <p>
        And technology can be part of that broader effort.
      </p>

      <h2>Building a Future Where Lung Health Is More Accessible</h2>

      <p>
        Technology alone cannot solve the world's respiratory health challenges. Progress requires collaboration among researchers, clinicians, healthcare organizations, policymakers, technology companies, and communities.
      </p>

      <p>
        But innovation can help expand what is possible.
      </p>

      <p>
        At Virufy, we are passionate about the intersection of <strong>artificial intelligence, respiratory health, and health equity</strong>. Our mission is to explore how AI-powered respiratory screening can contribute to a future where health technology is more accessible—particularly for communities that may have limited access to traditional screening resources. [5]
      </p>

      <p>
        World Lung Day gives us an opportunity to pause and think about something we often take for granted:
      </p>

      <h2>References</h2>

      <ul>
        <li>
          <strong>[1] World Health Organization (WHO).</strong>
          <a
            href="https://www.who.int/health-topics/lung-health"
            target="_blank"
            rel="noopener noreferrer"
          >
            Lung Health
          </a>
        </li>

        <li>
          <strong>[2] Forum of International Respiratory Societies (FIRS).</strong>
          <a
            href="https://firsnet.org/campaigns/"
            target="_blank"
            rel="noopener noreferrer"
          >
            World Lung Day 2026
          </a>
        </li>

        <li>
          <strong>[3] World Health Organization (WHO).</strong>
          <a
            href="https://www.who.int/health-topics/chronic-respiratory-diseases"
            target="_blank"
            rel="noopener noreferrer"
          >
            Chronic Respiratory Diseases
          </a>
        </li>

        <li>
          <strong>[4] Virufy.</strong>
          <a
            href="https://virufy.org/en/ai/"
            target="_blank"
            rel="noopener noreferrer"
          >
            The Science Behind AI Disease Detection
          </a>
        </li>

        <li>
          <strong>[5] Virufy.</strong>
          <a
            href="https://virufy.org/en/story/"
            target="_blank"
            rel="noopener noreferrer"
          >
            About Virufy / Our Mission
          </a>
        </li>

        <li>
          <strong>[6] Virufy.</strong>
          <a
            href="https://virufy.org/en/publications/data-efficient-cough-ai/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Data-Efficient Cough Analysis Through Active Learning and Segmentation
          </a>
        </li>
      </ul>
    `,
  },
  [competitiveMedicalTechnologyBlogPost.slug]:
    competitiveMedicalTechnologyBlogPost,
  [earlyRespiratoryScreeningForSeniorsBlogPost.slug]:
    earlyRespiratoryScreeningForSeniorsBlogPost,
};
export default blogPosts;

