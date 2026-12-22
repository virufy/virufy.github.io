import { pageMetadata } from '@/app/i18n/metadata';

export async function generateMetadata(props: {
  params: Promise<{ lang: import('@/i18n-config').Locale }>;
}) {
  const params = await props.params;
  return pageMetadata(params.lang, 'covid19');
}

import { type Locale } from '@/i18n-config';
import { basePath } from '@/next.config.mjs';
import {
  BodyBackground,
  Covid19HeaderBackground,
} from '@/public/images/diseases';
import ExportedImage from 'next-image-export-optimizer';
import DiseasesNavbar from '../components/coughCheck/DiseasesNavbar';

const Covid19Page = async (props: { params: Promise<{ lang: Locale }> }) => {
  const { lang } = await props.params;
  return (
    <div className="relative">
      {/* Header/Hero Section */}
      <section className="-mt-24">
        <div className="relative bg-gradient-to-b from-black to-[#162b4c]">
          <ExportedImage
            className="absolute h-full w-full object-cover opacity-30"
            src={Covid19HeaderBackground}
            alt=""
            width={1512}
            height={798}
            priority
            basePath={basePath}
          />

          {/* Text Container */}
          <div className="relative flex h-[300px] flex-col items-center justify-center md:h-[650px]">
            {/* Sizing & Spacing Container */}
            <div className="max-w-xl px-8 text-center font-medium text-white md:max-w-4xl">
              <h1 className="font-large text-2xl leading-loose md:text-4xl md:leading-normal">
                COVID-19
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* Section with Body Background Image */}
      <section
        style={{
          backgroundImage: `url(${BodyBackground.src})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          minHeight: '2770px', // Set the minimum height to match the image dimensions
        }}
        className="relative min-h-screen"
      >
        {/* Gradient Overlay Container */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#162b4c] to-[#3468b2] opacity-70"></div>

        {/* Content Container */}
        <div className="relative z-10">
          <DiseasesNavbar lang={lang} />
          <div className="mt-8 px-10 text-left text-white">
            <p className="text-xl md:text-2xl">Information coming soon.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Covid19Page;
