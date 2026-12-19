/* Service worker mínimo: torna a app instalável. Não guarda nada em cache,
   por isso as atualizações do site chegam sempre de imediato. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
