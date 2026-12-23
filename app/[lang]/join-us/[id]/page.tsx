import { roleMetadata } from '@/app/i18n/metadata';

export async function generateMetadata(props: {
  params: Promise<{ lang: import('@/i18n-config').Locale; id: string }>;
}) {
  const params = await props.params;
  return roleMetadata(params.lang, params.id);
}

import { i18n, type Locale } from '@/i18n-config';
import { usei18n } from '../../../i18n';
import Title from '../../components/Title';
import TrackedLink from '../../components/TrackedLink';
import englishJobDetails from '@/app/i18n/en/jobDetails';
import englishJobListing from '@/app/i18n/en/jobListing';
import jobPostingDates from '@/app/i18n/jobPostingDates.json';
import { jobPosting } from '@/scripts/jobs/job-posting.mjs';

// Regional Join Virufy application forms.
const UAE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSfuKhMOcFKcj0g_x4r3EsPd0d1lKNShRfri_xPbdKGfuieovg/viewform';
const JAPAN_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSd415hte3wAIjzlHcqZGBGkst5-v3-2CIzUryc7YmjokRg9ow/viewform';
const REGION_FORM_TEXT: Record<
  string,
  { uae: string; japan: string; link: string }
> = {
  en: {
    uae: 'Based in the UAE?',
    japan: 'Based in Japan?',
    link: 'Apply here',
  },
  ja: {
    uae: 'UAE在住の方:',
    japan: '日本在住の方:',
    link: 'こちらから応募',
  },
  es: {
    uae: '¿Vive en los EAU?',
    japan: '¿Vive en Japón?',
    link: 'Postúlese aquí',
  },
  ar: {
    uae: 'هل تقيم في الإمارات؟',
    japan: 'هل تقيم في اليابان؟',
    link: 'قدّم هنا',
  },
};

export function generateStaticParams() {
  const staticParams: { lang: Locale; id: string }[] = [];
  // loop locales
  i18n.locales.forEach((locale) => {
    Object.keys(englishJobDetails).forEach((id) => {
      staticParams.push({ lang: locale, id });
    });
  });

  return staticParams;
}

const JobDetailPage = async (props: {
  params: Promise<{ lang: Locale; id: string }>;
}) => {
  const { lang, id } = await props.params;
  const {
    jobDetails,
    jobListing: { jobDetailSectionTitles, regions, jobList },
  } = usei18n(lang);
  const {
    title,
    region,
    description,
    responsibilities,
    minQualifications,
    desiredSkills,
    hours,
    questions,
  } = jobDetails[id] ?? {};
  const position = jobList
    .flatMap((group) => group.positions)
    .find((item) => String(item.id) === id);
  // Google for Jobs: JobPosting JSON-LD built from the same synced role data the page shows.
  const postingSchema = jobPosting({
    id,
    lang,
    detail: jobDetails[id],
    englishDetail: englishJobDetails[id],
    location: position?.remote,
    englishLocation: englishJobListing.jobList
      .flatMap((group) => group.positions)
      .find((item) => String(item.id) === id)?.remote,
    regionLabel: region ? regions[region] : '',
    sectionTitles: jobDetailSectionTitles,
    datePosted: (jobPostingDates as Record<string, string>)[id],
  });

  const renderQuestions = (questions: string[]) => {
    return questions.map((element, index) => {
      const emailRegex = /\S+@\S+\.\S+/;
      const emailMatch = element.match(emailRegex);

      if (emailMatch) {
        const parts = element.split(emailRegex);
        return (
          <li
            key={index}
            style={{
              color: 'white',
              listStylePosition: 'inside',
              paddingLeft: '1.2em',
              textIndent: '-1.2em',
            }}
          >
            {parts[0]}
            <a
              href={`mailto:${emailMatch[0]}`}
              style={{
                color: '#00000',
                textDecoration: 'underline',
              }}
            >
              {emailMatch[0]}
            </a>
            {parts[1]}
          </li>
        );
      }
      return (
        <li
          key={index}
          style={{
            listStylePosition: 'inside',
            paddingLeft: '1.2em',
            textIndent: '-1.2em',
          }}
        >
          {element}
        </li>
      );
    });
  };

  return (
    <div
      className="min-h-screen px-4 py-6 md:px-8 md:py-8"
      style={{
        background: 'linear-gradient(180deg, #FBFEFF 0%, #EEF8FD 100%)',
        color: '#16223A',
      }}
    >
      {!jobDetails.hasOwnProperty(id) ? (
        <div className="flex w-full flex-col gap-5 px-10 text-start lg:items-start">
          <Title
            Text="NOT FOUND"
            H={'h4'}
            TitleClassProps={'w-[97%] lg:mb-3 text-center mt-24 '}
          />
        </div>
      ) : (
        <div className="mx-auto flex max-w-[1440px] justify-center pt-10 md:pt-16">
          {postingSchema && (
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify(postingSchema).replace(/</g, '\\u003c'),
              }}
            />
          )}
          <div className="flex w-full max-w-[1100px] flex-col items-center lg:ml-[10rem]">
            <div className="mt-10 flex w-full flex-1 items-center px-2 lg:mt-20">
              <div className="flex w-full flex-col gap-5 px-10 text-start lg:items-start">
                <Title
                  Text={title}
                  H={'h4'}
                  TitleClassProps={'w-[97%] lg:mb-3 text-start '}
                />
              </div>
            </div>
            <div className="m-0 mb-[30px] mt-[30px] flex w-full flex-col px-12 text-start">
              <p>
                {position?.remote}
                {region && ` · ${regions[region]}`}
              </p>
              <p>{description}</p>
            </div>
            {responsibilities && responsibilities.length > 0 && (
              <>
                <div className="mt-10 flex w-full flex-1 items-center px-2 lg:mt-10">
                  <div className="flex w-full flex-col gap-5 px-10 text-start lg:items-start">
                    <Title
                      Text={jobDetailSectionTitles.responsibilities}
                      H={'h4'}
                      TitleClassProps={'w-[97%] lg:mb-3 text-start '}
                      as="h2"
                    />
                  </div>
                </div>
                <ul className="m-0 mb-[30px] mt-[30px] flex w-full flex-col px-12 text-start list-disc">
                  {responsibilities.map((element, index) => (
                    <li
                      key={index}
                      style={{
                        listStylePosition: 'inside',
                        paddingLeft: '1.8em',
                        textIndent: '-1.2em',
                      }}
                    >
                      {element}
                    </li>
                  ))}
                </ul>
              </>
            )}
            {minQualifications && minQualifications.length > 0 && (
              <>
                <div className="mt-10 flex w-full flex-1 items-center px-2 lg:mt-10">
                  <div className="flex w-full flex-col gap-5 px-10 text-start lg:items-start">
                    <Title
                      Text={jobDetailSectionTitles.minQualifications}
                      H={'h4'}
                      TitleClassProps={'w-[97%] lg:mb-3 text-start '}
                      as="h2"
                    />
                  </div>
                </div>
                <ul className="m-0 mb-[30px] mt-[30px] flex w-full flex-col px-12 text-start list-disc">
                  {minQualifications.map((element, index) => (
                    <li
                      key={index}
                      style={{
                        listStylePosition: 'inside',
                        paddingLeft: '1.2em',
                        textIndent: '-1.2em',
                      }}
                    >
                      {element}
                    </li>
                  ))}
                </ul>
              </>
            )}
            {desiredSkills && desiredSkills.length > 0 && (
              <>
                <div className="mt-10 flex w-full flex-1 items-center px-2 lg:mt-10">
                  <div className="flex w-full flex-col gap-5 px-10 text-start lg:items-start">
                    <Title
                      Text={jobDetailSectionTitles.desiredSkills}
                      H={'h4'}
                      TitleClassProps={'w-[97%] lg:mb-3 text-start '}
                      as="h2"
                    />
                  </div>
                </div>
                <ul className="m-0 mb-[30px] mt-[30px] flex w-full flex-col px-12 text-start list-disc">
                  {desiredSkills.map((element, index) => (
                    <li
                      key={index}
                      style={{
                        listStylePosition: 'inside',
                        paddingLeft: '1.2em',
                        textIndent: '-1.2em',
                      }}
                    >
                      {element}
                    </li>
                  ))}
                </ul>
              </>
            )}
            {hours && hours.length > 0 && (
              <>
                <div className="mt-10 flex w-full flex-1 items-center px-2 lg:mt-10">
                  <div className="flex w-full flex-col gap-5 px-10 text-start lg:items-start">
                    <Title
                      Text={jobDetailSectionTitles.hours}
                      H={'h4'}
                      TitleClassProps={'w-[97%] lg:mb-3 text-start '}
                      as="h2"
                    />
                  </div>
                </div>
                <ul className="m-0 mb-[30px] mt-[30px] flex w-full flex-col px-12 text-start list-disc">
                  {hours.map((element, index) => (
                    <li
                      key={index}
                      style={{
                        listStylePosition: 'inside',
                        paddingLeft: '1.2em',
                        textIndent: '-1.2em',
                      }}
                    >
                      {element}
                    </li>
                  ))}
                </ul>
              </>
            )}
            {questions && questions.length > 0 && (
              <>
                <div className="mt-10 flex w-full flex-1 items-center px-2 lg:mt-10">
                  <div className="flex w-full flex-col gap-5 px-10 text-start lg:items-start">
                    <Title
                      Text={jobDetailSectionTitles.questions}
                      H={'h4'}
                      TitleClassProps={'w-[97%] lg:mb-3 text-start '}
                      as="h2"
                    />
                  </div>
                </div>
                <div className="m-0 mb-[30px] mt-[30px] flex w-full flex-col px-12 text-start">
                  {renderQuestions(questions)}
                </div>
              </>
            )}
            <div className="mb-4 flex w-full px-12">
              <TrackedLink
                conversion="apply"
                conversionParams={{ role: id, region, lang }}
                className="rounded-full px-10 py-4 text-white transition hover:bg-[#0f1b2e] sm:px-14"
                style={{
                  background: '#16223A',
                  border: '1px solid rgba(22,34,58,0.2)',
                }}
                target="_blank"
                href={
                  region === 'UAE'
                    ? UAE_FORM_URL
                    : region === 'JP'
                      ? JAPAN_FORM_URL
                      : 'https://docs.google.com/forms/d/e/1FAIpQLSdmlecMmXr3FqO1HajJFBmfpji8Blyjfs9U5jK3WT6BrSmDAA/viewform'
                }
              >
                {jobDetailSectionTitles.applyButtonText}
              </TrackedLink>
            </div>
            {region === 'US' && (
              <p className="mb-16 w-full px-12 text-start text-sm text-[#16223A]">
                {REGION_FORM_TEXT[lang]?.uae ?? REGION_FORM_TEXT.en.uae}{' '}
                <TrackedLink
                  conversion="apply"
                  conversionParams={{ role: id, region: 'UAE', lang }}
                  className="underline"
                  target="_blank"
                  href={UAE_FORM_URL}
                >
                  {REGION_FORM_TEXT[lang]?.link ?? REGION_FORM_TEXT.en.link}
                </TrackedLink>
                {' · '}
                {REGION_FORM_TEXT[lang]?.japan ??
                  REGION_FORM_TEXT.en.japan}{' '}
                <TrackedLink
                  conversion="apply"
                  conversionParams={{ role: id, region: 'JP', lang }}
                  className="underline"
                  target="_blank"
                  href={JAPAN_FORM_URL}
                >
                  {REGION_FORM_TEXT[lang]?.link ?? REGION_FORM_TEXT.en.link}
                </TrackedLink>
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default JobDetailPage;
