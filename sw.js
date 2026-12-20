// Minimal service worker so Chrome treats Planit as an installable app.
// Always goes to the network, so updates show up straight away.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
