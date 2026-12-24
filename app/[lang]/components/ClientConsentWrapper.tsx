'use client';

import ModalCookie from './ModalCookie';
import type { CookieModal } from '@/app/i18n/types/cookiemodal';

export default function ClientConsentWrapper({
  cookieModal,
}: {
  cookieModal: CookieModal;
}) {
  return <ModalCookie cookieModal={cookieModal} />;
}
