import { pageMetadata } from '@/app/i18n/metadata';

export function generateMetadata({
  params,
}: {
  params: { lang: import('@/i18n-config').Locale };
}) {
  return pageMetadata(params.lang, 'halfmydaf');
}

const HalfmyDAF2025Letter = () => {
  return (
    <div className="relative space-y-6 bg-[#3468b2] py-[20px] text-white lg:py-[200px]">
      <div className="mx-auto items-center justify-center text-center font-medium">
        <h1 className="text-4xl font-bold text-green-500 sm:text-5xl">
          <strong>Virufy: Participation in #HalfMyDAF 2025 Initiative</strong>
        </h1>
      </div>

      <div className="flex flex-wrap items-stretch justify-evenly gap-x-6 gap-y-2 bg-[#255292] p-2 font-bold">
        <a href="https://www.halfmydaf.com/">Website </a>
        <a href="https://www.halfmydaf.com/frequently-asked-questions">
          FAQ Page
        </a>
        <a href="https://www.halfmydaf.com/for-donors">
          Instructions for Donors
        </a>
        <a href="https://www.halfmydaf.com/instructions">
          Instructions for Nonprofits
        </a>
      </div>

      <div className="grid grid-cols-1 gap-5 px-4 py-10 sm:px-10">
        <h2 className="p-2 text-2xl font-bold">Overview</h2>
        <section className="block rounded-xl bg-[#255292] p-5">
          <h3 className="py-2 font-bold">What is #HalfMyDAF?</h3>
          <p className="mx-3 py-2 sm:mx-10">
            #HalfMyDAF is an initiative aimed at encouraging donors who have
            existing Donor Advised Funds (DAF) to distribute their charitable
            funds proactively. In the U.S., over $251 billion remain unused in
            DAF accounts. Donors are incentivized to set up and deposit into
            these accounts as it allows them to receive tax breaks;
            unfortunately, instead of these funds going to nonprofits, they
            often remain in the DAF accounts for years on end. This has led to
            the gap between the amount of funds going into DAF accounts and the
            amount of funds being disbursed to nonprofits to continuously grow.
            The #HalfMyDAF initiative aims to address this issue by offering
            $2.25 million in matching funds through a lottery drawing to
            encourage donors to actively use their DAF account. Grants for the
            chosen nonprofits will be matched dollar-for-dollar up to $5,000,
            with four nonprofits receiving matching of up to $25,000.
          </p>
        </section>

        <section className="block rounded-xl bg-[#255292] p-5">
          <h3 className="py-2 font-bold">
            What is a Donor Advised Fund (DAF)?
          </h3>
          <p className="mx-3 sm:mx-10">
            A Donor Advised Fund (DAF) is a charitable giving account created by
            an individual or organization at a sponsoring institution (e.g.,
            Fidelity, Schwab, Vanguard, or Amalgamated Foundation). When donors
            contribute money into their DAF, they receive an immediate tax
            deduction. Also, once money is deposited into the account, it can
            only be used to make charitable contributions to nonprofit
            organizations. Essentially, a DAF operates like a charitable
            checking account—funds, once contributed, cannot return to donors,
            but donors retain the right to recommend grants to their preferred
            nonprofits.
          </p>
        </section>
        <section className="block rounded-xl bg-[#255292] p-5">
          <h3 className="py-2 font-bold">Eligibility</h3>
          <ul className="mx-3 py-2 sm:mx-10">
            <li>
              Nonprofits: Must be U.S.-based 501(c)(3) organizations (
              <strong>Virufy</strong> meets this criterion).
            </li>
            <li>
              Donors: Must hold an active DAF account and commit to spending at
              least half of their DAF account balance (as of January 1, 2025) by
              September 26, 2025.
            </li>
            <li>
              Grants must be submitted by{' '}
              <strong className="text-[#ff9900] underline">
                June 27, 2025
              </strong>{' '}
              to be eligible for the first drawing; submissions by{' '}
              <strong className="text-[#ff9900] underline">
                September 26, 2025
              </strong>{' '}
              will be considered for the second drawing.
            </li>
          </ul>
        </section>
        <section className="block rounded-xl bg-[#255292] p-5">
          <h3 className="py-2 font-bold">Why We Should Participate</h3>
          <ul className="mx-3 sm:mx-10">
            <li>#HalfMyDAF is offering $2.25 million in matching funds</li>
            <li>
              $1 million of that amount is a general matching fund for all
              nonprofits (if chosen, the money granted to Virufy would come from
              this pool); the remaining amount is reserved for organizations
              working in gender equity, reproductive justice, and education in
              underserved communities.
            </li>
            <li className="underline">
              Opportunity for donations to be matched dollar-for-dollar up to
              $5,000 (with four lucky nonprofits eligible to receive matching of
              up to $25,000)
            </li>
            <li>
              Every donation from a different donor increases chances of
              matching
            </li>
          </ul>
        </section>

        <section className="block rounded-xl bg-[#255292] p-5">
          <h3 className="py-2 font-bold">
            What Our Donors Should Do to Participate
          </h3>
          <p className="py-2 font-bold">Virufy donors must:</p>
          <ol className="mx-3 my-2 sm:mx-10">
            <li>
              <strong>Identify themselves as DAF holders:</strong> They must
              have existing active DAF accounts with sponsors like Fidelity,
              Schwab, Vanguard, or Amalgamated Foundation.
            </li>
            <li>
              <strong>Initiate the Donation:</strong>

              <ul className="mx-3 sm:mx-10">
                <li>
                  Make a grant recommendation from their DAF sponsor’s platform
                  to <strong>Virufy</strong> (minimum grant amount $250)
                </li>
              </ul>
            </li>
            <li>
              Complete the{' '}
              <a
                className="font-bold underline"
                href="https://docs.google.com/forms/d/e/1FAIpQLSfqTZQLzcXSfIesehFV1UXUPwHEgg_fc7oIUt7kb-27EEc7Xw/viewform"
              >
                Commitment Form
              </a>
              :
              <ul className="mx-3 sm:mx-10">
                <li>
                  Fill out this simple commitment form pledging to spend at
                  least half of their DAF account balance by{' '}
                  <strong className="text-[#ff9900] underline">
                    September 26, 2025
                  </strong>
                </li>
                <li>
                  Confirm their DAF grant to <strong>Virufy</strong>
                </li>
              </ul>
            </li>
          </ol>
          <p>
            More information for donors at{' '}
            <a
              className="font-bold underline"
              href="https://www.halfmydaf.com/for-donors"
            >
              this link
            </a>
          </p>
        </section>
        <section className="block rounded-xl bg-[#255292] p-5">
          <h3 className="py-2 font-bold">
            What Virufy Should Do to Participate
          </h3>
          <p>
            Virufy’s role in #HalfMyDAF 2025 is proactive outreach.
            Specifically, Virufy must:
          </p>
          <ol className="mx-3 my-2 sm:mx-10">
            <li>
              <strong>Identify and Reach Potential DAF Donors:</strong>

              <ul className="mx-3 sm:mx-10">
                <li>
                  Board members and stakeholders may use their networks to find
                  individuals or organizations with existing DAF accounts.
                </li>
                <li>
                  Direct donors to complete the commitment form on the
                  #HalfMyDAF website.
                </li>
              </ul>
            </li>
            <li>
              <strong>Facilitate Efficient Fund Transfers:</strong>

              <ul className="mx-3 sm:mx-10">
                <li>
                  Register for electronic ACH payments through Amalgamated
                  Foundation’s GranteeView Portal to ensure we receive the money
                  in a timely manner (funds are issued the month following each
                  drawing).
                </li>
              </ul>
            </li>
          </ol>
        </section>
        <section className="block rounded-xl bg-[#255292] px-5 py-5">
          <p>
            More information for <strong>Virufy</strong> at{' '}
            <a
              className="font-bold underline"
              href="https://www.halfmydaf.com/instructions"
            >
              this link
            </a>
          </p>

          <div>
            <p>
              <strong>Contact for General Questions: </strong>
              <a href="mailto:grants@amalgamatedfoundation.org">
                grants@amalgamatedfoundation.org
              </a>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default HalfmyDAF2025Letter;
