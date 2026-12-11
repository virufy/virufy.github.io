import { pageMetadata } from '@/app/i18n/metadata';

export function generateMetadata({
  params,
}: {
  params: { lang: import('@/i18n-config').Locale };
}) {
  return pageMetadata(params.lang, 'publications/gitex-global-2025-dubai');
}

const GitexGlobal2025Dubai = () => {
  return (
    <>
      <div className="relative flex justify-center bg-gradient-to-b from-black to-[#4064AD] pt-24 text-white">
        <div className="flex max-w-7xl flex-col space-y-6 px-8 py-20 sm:px-12 lg:px-40">
          <div>
            <h2>
              <strong>Dubai, UAE, October 20th, 2025</strong>
            </h2>
          </div>
          <div>
            <p>
              During the GITEX Global 2025 conference, Dubai Health highlighted
              its strategic collaboration with Virufy, a pioneering AI-powered
              smartphone application for the rapid prescreening of infectious
              respiratory diseases through cough-sound analysis. The project was
              showcased as a key part of Dubai Health’s commitment to adopting
              novel, data-driven tools that promote more accessible and
              intelligent healthcare.
            </p>
          </div>
          <div>
            <p>
              Developed in partnership with Dubai Future Solutions, the Virufy
              app is currently undergoing a clinical research study to validate
              its AI algorithm’s accuracy and reliability within the local UAE
              context.
            </p>
          </div>
          <div>
            <h2>
              <strong>Why the Virufy Partnership Matters:</strong>
            </h2>
            <ul>
              <li>
                It marks a significant step in adopting cough-sound analysis for
                population-scale health screening, enabling the potential for
                early identification of respiratory infections via a common
                smartphone.
              </li>
              <li>
                The dedicated clinical validation study demonstrates Dubai
                Health’s rigorous and safety-first approach to digital health
                innovation.
              </li>
              <li>
                The tool could become part of a scalable, first-line screening
                ecosystem that complements traditional diagnostics and broadens
                public access to care.
              </li>
            </ul>
          </div>
          <div>
            <p>
              For the official announcement, please see the post on the Dubai
              Health website:
            </p>
            <a
              className="underline"
              href="https://dubaihealth.ae/w/dubai-health-to-showcase-latest-digital-initiatives-at-gitex-global-2025"
            >
              https://dubaihealth.ae/w/dubai-health-to-showcase-latest-digital-initiatives-at-gitex-global-2025
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default GitexGlobal2025Dubai;
