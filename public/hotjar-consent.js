/*
 * Loads Hotjar on /demo and /study only after the visitor accepts cookies.
 * Shares the "CookieConsent" choice with the main site
 * (app/[lang]/components/ModalCookie.tsx), so keep the key and wording the same.
 */
(function () {
  const TEXT = {
    en: [
      'If you accept, we use Google Analytics 4 and Hotjar (heatmaps and visit recordings) to understand how visitors use this site. Google Signals and ad personalization are disabled. Decline and close prevents analytics cookies from being used.',
      'Accept and close',
      'Decline and close',
    ],
    ja: [
      '同意した場合に限り、サイトの利用状況の把握に Google Analytics 4 と Hotjar（ヒートマップと閲覧操作の記録）を使用します。Google Signals と広告のパーソナライズは無効です。「拒否して閉じる」を選ぶと、分析用 Cookie は使用されません。',
      '受け入れて閉じる',
      '拒否して閉じる',
    ],
    es: [
      'Si aceptas, usamos Google Analytics 4 y Hotjar (mapas de calor y grabaciones de visitas) para comprender cómo se utiliza este sitio. Google Signals y la personalización de anuncios están desactivados. Si eliges «Rechazar y cerrar», no se usan cookies analíticas.',
      'Aceptar y cerrar',
      'Rechazar y cerrar',
    ],
    ar: [
      'إذا وافقت، نستخدم Google Analytics 4 وHotjar (الخرائط الحرارية وتسجيلات الزيارات) لفهم كيفية استخدام الزوار لهذا الموقع. تم تعطيل Google Signals وتخصيص الإعلانات. عند اختيار «رفض وإغلاق»، لا تُستخدم ملفات تعريف الارتباط التحليلية.',
      'قبول وإغلاق',
      'رفض وإغلاق',
    ],
    fr: [
      'Si vous acceptez, nous utilisons Google Analytics 4 et Hotjar (cartes de chaleur et enregistrements de visites) pour comprendre comment ce site est utilisé. Google Signals et la personnalisation des annonces sont désactivés. Si vous choisissez « Refuser et fermer », aucun cookie d’analyse n’est utilisé.',
      'Accepter et fermer',
      'Refuser et fermer',
    ],
    pt: [
      'Se você aceitar, usamos o Google Analytics 4 e o Hotjar (mapas de calor e gravações de visitas) para entender como este site é usado. O Google Signals e a personalização de anúncios estão desativados. Se você escolher “Recusar e fechar”, nenhum cookie de análise será usado.',
      'Aceitar e fechar',
      'Recusar e fechar',
    ],
    tr: [
      'Kabul ederseniz, ziyaretçilerin bu siteyi nasıl kullandığını anlamak için Google Analytics 4 ve Hotjar (ısı haritaları ve ziyaret kayıtları) kullanırız. Google Signals ve reklam kişiselleştirme devre dışıdır. “Reddet ve kapat” seçeneğini seçerseniz analiz çerezleri kullanılmaz.',
      'Kabul et ve kapat',
      'Reddet ve kapat',
    ],
    ko: [
      '동의하시면 방문자의 사이트 이용 방식을 파악하기 위해 Google Analytics 4와 Hotjar(히트맵 및 방문 세션 녹화)를 사용합니다. Google Signals와 광고 개인 최적화는 비활성화되어 있습니다. ‘거부하고 닫기’를 선택하면 분석용 쿠키가 사용되지 않습니다.',
      '동의하고 닫기',
      '거부하고 닫기',
    ],
  };

  function loadHotjar() {
    window.hj =
      window.hj ||
      function () {
        (window.hj.q = window.hj.q || []).push(arguments);
      };
    window._hjSettings = { hjid: 1878866, hjsv: 6 };
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://static.hotjar.com/c/hotjar-1878866.js?sv=6';
    document.head.appendChild(script);
  }

  // Earlier visits set Hotjar cookies without asking.
  function clearHotjarCookies() {
    document.cookie.split('; ').forEach(function (cookie) {
      const name = cookie.split('=')[0];
      if (name.indexOf('_hj') !== 0) return;
      const expired = name + '=; Max-Age=0; path=/';
      document.cookie = expired;
      document.cookie = expired + '; domain=' + location.hostname;
    });
  }

  function showNotice() {
    const notice = document.createElement('section');
    const text = document.createElement('p');
    const accept = document.createElement('button');
    const decline = document.createElement('button');
    text.id = 'cookie-notice-text';
    notice.setAttribute('aria-labelledby', text.id);
    notice.style.cssText =
      'padding:12px 16px;background:#16223a;color:#fff;font-size:13px;line-height:1.4;text-align:center';
    text.style.cssText = 'max-width:720px;margin:0 auto 8px;text-align:center';
    [accept, decline].forEach(function (button) {
      button.type = 'button';
      button.style.cssText =
        'min-height:44px;margin:4px;padding:8px 16px;border:0;border-radius:8px;background:#fff;color:#16223a;font:inherit;font-weight:700;cursor:pointer';
    });

    // The app stores its language here and can change it at any time.
    let shown;
    function translate() {
      const stored = localStorage.getItem('i18nextLng') || navigator.language;
      const code = stored.split('-')[0].replace('kr', 'ko'); // /demo uses "kr"
      const lang = TEXT[code] ? code : 'en';
      if (lang === shown) return;
      shown = lang;
      notice.lang = lang;
      notice.dir = lang === 'ar' ? 'rtl' : 'ltr';
      text.textContent = TEXT[lang][0];
      accept.textContent = TEXT[lang][1];
      decline.textContent = TEXT[lang][2];
    }
    translate();
    const timer = setInterval(translate, 500);

    function choose(choice) {
      localStorage.setItem('CookieConsent', choice);
      clearInterval(timer);
      notice.remove();
      document.body.style.flexDirection = '';
      if (choice === 'accepted') loadHotjar();
    }
    accept.addEventListener('click', function () {
      choose('accepted');
    });
    decline.addEventListener('click', function () {
      choose('rejected');
    });

    // In the page flow above the app, so it never covers the app's buttons.
    // The apps lay out <body> as a flex row, so stack it while this is open.
    notice.append(text, accept, decline);
    document.body.style.flexDirection = 'column';
    document.body.prepend(notice);
  }

  if (navigator.globalPrivacyControl === true) {
    localStorage.setItem('CookieConsent', 'rejected');
  }
  const consent = localStorage.getItem('CookieConsent');
  if (consent === 'accepted') {
    loadHotjar();
    return;
  }
  clearHotjarCookies();
  if (!consent) showNotice();
})();
