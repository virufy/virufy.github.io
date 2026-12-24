/*
 * The study has closed. This replaces the old app's service worker: it removes the
 * app's cached files from returning visitors' browsers, removes itself, and reloads
 * open study tabs so they show the closed page. Other parts of the site are untouched.
 *
 * The cleanup runs on install, because the old app unregisters its worker as soon as
 * an update is installed, and "activate" may then never run.
 */
async function deleteStudyCaches() {
  const names = await caches.keys();
  await Promise.all(
    names
      .filter((name) => name.endsWith(self.registration.scope))
      .map((name) => caches.delete(name))
  );
}

self.addEventListener('install', (event) => {
  event.waitUntil(deleteStudyCaches().then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      await self.clients.claim();
      await deleteStudyCaches();
      const tabs = await self.clients.matchAll({ type: 'window' });
      await self.registration.unregister();
      await Promise.all(tabs.map((tab) => tab.navigate(tab.url).catch(() => null)));
    })()
  );
});
