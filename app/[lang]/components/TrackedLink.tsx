'use client';

import Link from 'next/link';
import type { ComponentProps } from 'react';
import { trackConversion } from '@/utils/trackConversion';
import type { ConversionKind } from '@/app/config/tracking';

type TrackedLinkProps = ComponentProps<typeof Link> & {
  conversion: ConversionKind;
  conversionParams?: Record<string, string | undefined>;
};

/** A next/link that records a conversion on click (consent permitting). */
const TrackedLink = ({
  conversion,
  conversionParams,
  onClick,
  ...props
}: TrackedLinkProps) => (
  <Link
    {...props}
    onClick={(event) => {
      trackConversion(conversion, conversionParams);
      onClick?.(event);
    }}
  />
);

export default TrackedLink;
