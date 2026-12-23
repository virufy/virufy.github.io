'use client';

import NewNavbar from './components/NewNavbar';
import MobileNavbar from './components/MobileNavbar';
import { type Locale } from '@/i18n-config';
import type { NavbarType } from '@/app/i18n/types/navbar';

export default function Navbar({
  lang,
  navbar,
}: {
  lang: Locale;
  navbar: NavbarType;
}) {
  /**
   * For "seven" pages:
   * Let CSS handle mobile vs desktop instead of JS window tracking.
   */
  return (
    <div className="navbar-font">
      <div className="block lg:hidden">
        <MobileNavbar lang={lang} navbar={navbar} />
      </div>

      <div className="hidden lg:block">
        <NewNavbar lang={lang} navbar={navbar} />
      </div>
    </div>
  );
}
