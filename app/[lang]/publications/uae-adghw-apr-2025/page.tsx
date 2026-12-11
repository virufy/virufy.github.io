import { pageMetadata } from '@/app/i18n/metadata';

export function generateMetadata({
  params,
}: {
  params: { lang: import('@/i18n-config').Locale };
}) {
  return pageMetadata(params.lang, 'publications/uae-adghw-apr-2025');
}

import { DubaiImage2025 } from '@/public/images/news';
import { basePath } from '@/next.config.mjs';
import ExportedImage from 'next-image-export-optimizer';
const AbuDhabiJune2025 = () => {
  return (
    <>
      <div className="relative flex justify-center bg-gradient-to-b from-black to-[#4064AD] pt-24 text-white">
        <div className="flex max-w-7xl flex-col space-y-6 px-8 py-20 sm:px-12 lg:px-40">
          <div>
            <h2 className="">
              <strong>Abu Dhabi, United Arab Emirates</strong> June 25th, 2025
            </h2>
            <h3 className="font-bold">
              Virufy Showcases AI Respiratory Screening Success at Abu Dhabi
              Global Health Week
            </h3>
            <div className="">
              <a
                className="underline"
                href="https://www.linkedin.com/posts/virufy_june-25th-2025-abu-dhabi-united-arab-emirates-activity-7343469195881299969-K7W1?utm_source=share&utm_medium=member_desktop&rcm=ACoAAB9RuBsBynpmHyj3jtUVOL8AdGX6paZKBw8"
              >
                Link to article (Linkedin)
              </a>
            </div>
            <a
              className="underline"
              href="https://x.com/VirufyOrg/status/1948456157896737113"
            >
              Link to post (X/Twitter)
            </a>
          </div>
          <div>
            <p>
              Virufy, the nonprofit behind the world’s first smartphone-based AI
              respiratory screening platform, has concluded a milestone
              appearance at Abu Dhabi Global Health Week, held April 15–17,
              2025, at ADNEC Centre Abu Dhabi. Selected for the U.S. Department
              of Commerce-certified trade mission organized by the
              U.S.–U.A.E.Business Council. Virufy presented its technology to
              government leaders and global innovators.
            </p>
          </div>
          <div>
            <p>
              More than 14,000 visitors, 1,295 delegates, 140 exhibitors, and
              271 speakers from 95 countries gathered to explore digital health
              innovation and precision longevity. @Virufy was one of 25 U.S.
              organizations selected as part of the trade mission, showcasing
              AI-driven diagnostics that lower barriers to healthcare by turning
              any smartphone into a rapid, privacy-preserving screening tool for
              upper respiratory threats.
            </p>
          </div>
          <div>
            <p>
              During a closed-door workshop with the Department of Health – Abu
              Dhabi, Chairman H.E. Mansoor Al Mansoori outlined his
              engineering-based mandate to “build, test, and scale” solutions
              that improve population health. Virufy demonstrated how its
              lightweight neural networks align with that vision, enabling
              high-accuracy triage while keeping data local and secure.
            </p>
          </div>
          <div>
            <p>
              The five-day itinerary across Abu Dhabi, Dubai, and Ras Al Khaimah
              gave delegates direct access to policymakers, regulators, and
              hospital leaders as the U.A.E. accelerates its new HELM life
              sciences cluster, projected to add more than $25 billion to GDP by
              2045.
            </p>
          </div>
          <div>
            <p>
              Virufy has ambitious goals for the applications and impact its
              technology can create globally, and has chosen the UAE as its hub
              for launch. The project is part of Dubai-based venture development
              programme Prototypes for Humanity, within which it is in
              collaboration with Mohammed Bin Rashid University of Medicine and
              Health Sciences (MBRU), the learning and discovery arm of Dubai
              Health.
            </p>
          </div>
          <div>
            <h1 className="font-bold">Key Moments</h1>
            <ul>
              <li>
                Closed-door workshop with DoH Abu Dhabi leadership on April 16.
              </li>
              <li>
                U.S. Embassy reception with U.S. Ambassador to the U.A.E.
                Martina Strong on April 14.
              </li>
              <li>
                Visit to RAK Hospital and RAKMHSU for clinical research talks on
                April 18.
              </li>
            </ul>
          </div>
          <div>
            <p>
              “ADGHW proved that responsible AI can, and must, scale across
              borders. The enthusiasm we saw for low-cost respiratory screening
              validates our open-access model,” said Komalpreet Singh, strategy
              consultant and U.S. delegate, Virufy
            </p>
          </div>
          <div>
            <p>
              “The potential for US-UAE bilateral partnerships in the MedTech
              sector is huge. We are grateful to the U.S.-U.A.E. Business
              Council for orchestrating such a meaningful mission; the
              experience was both professionally enriching and personally
              inspiring,” said Dr. Glenn Muschert, MENA public health advisor,
              Virufy.
            </p>
          </div>
          <ExportedImage
            className=""
            src={DubaiImage2025}
            alt=""
            priority
            basePath={basePath}
          />
        </div>
      </div>
    </>
  );
};
export default AbuDhabiJune2025;
