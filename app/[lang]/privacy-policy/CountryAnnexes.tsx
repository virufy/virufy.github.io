import {
  countryAnnexes,
  type AnnexVersion,
  type CountryAnnex,
} from '@/app/i18n/privacyAnnexes';

const linkClass = 'text-blue-500 underline';

/** Renders text with inline [text](href) links. */
const RichText = ({ text }: { text: string }) => (
  <>
    {text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      return link ? (
        <a key={i} className={linkClass} href={link[2]}>
          {link[1]}
        </a>
      ) : (
        part
      );
    })}
  </>
);

const Paragraphs = ({ items = [] }: { items?: string[] }) => (
  <>
    {items.map((text) => (
      <p key={text} className="my-2">
        <RichText text={text} />
      </p>
    ))}
  </>
);

const letterOf = (annex: CountryAnnex) =>
  String.fromCharCode('C'.charCodeAt(0) + countryAnnexes.indexOf(annex));

const annexWord = { ja: '附属書', ar: 'الملحق ', en: 'ANNEX ' } as const;

const Version = ({
  annex,
  version,
}: {
  annex: CountryAnnex;
  version: AnnexVersion;
}) => (
  <div lang={version.lang} dir={version.dir} className="my-6">
    <h2 className="text-center font-bold">
      {annexWord[version.lang]}
      {letterOf(annex)}
      <br />
      {version.title}
    </h2>
    <p className="my-2">
      <i>{version.updated}</i>
    </p>
    <Paragraphs items={version.intro} />
    {version.sections.map((section) => (
      <div key={section.heading}>
        <h3 className="mt-4 font-bold">{section.heading}</h3>
        <Paragraphs items={section.paragraphs} />
        {section.list && (
          <ul className="mx-5 my-2 list-disc">
            {section.list.map((item) => (
              <li key={item} className="my-2">
                <RichText text={item} />
              </li>
            ))}
          </ul>
        )}
        <Paragraphs items={section.after} />
      </div>
    ))}
  </div>
);

/** Pointers near the top of the policy, in the local language and English. */
export const CountryAnnexNotes = () => (
  <>
    {countryAnnexes.map((annex) => {
      const [local] = annex.versions;
      return (
        <div key={annex.id}>
          <p lang={local.lang} dir={local.dir}>
            <span className="font-bold">{annex.note.local}</span>{' '}
            <a className={linkClass} href={`#${annex.id}`}>
              {annex.note.localLink}
            </a>
          </p>
          <p lang="en" dir="ltr">
            <span className="font-bold">{annex.note.en}</span>{' '}
            <a className={linkClass} href={`#${annex.id}`}>
              {annex.note.enLink}
            </a>
          </p>
        </div>
      );
    })}
  </>
);

/** Table of contents entries. */
export const CountryAnnexLinks = () => (
  <>
    {countryAnnexes.map((annex) => (
      <li key={annex.id}>
        <a className={linkClass} href={`#${annex.id}`}>
          {annex.note.enLink.toUpperCase()}
        </a>
      </li>
    ))}
  </>
);

/** The annexes themselves: local language first, then English. */
const CountryAnnexes = () => (
  <>
    {countryAnnexes.map((annex) => (
      <section key={annex.id} id={annex.id} className="scroll-mt-24">
        <p className="text-center">
          {annex.versions.map((version, i) => (
            <span key={version.lang}>
              {i > 0 && ' | '}
              <a
                className={linkClass}
                href={`#${annex.id}-${version.lang}`}
                lang={version.lang}
              >
                {version.label}
              </a>
            </span>
          ))}
        </p>
        {annex.versions.map((version) => (
          <div
            key={version.lang}
            id={`${annex.id}-${version.lang}`}
            className="scroll-mt-24"
          >
            <Version annex={annex} version={version} />
          </div>
        ))}
      </section>
    ))}
  </>
);

export default CountryAnnexes;
