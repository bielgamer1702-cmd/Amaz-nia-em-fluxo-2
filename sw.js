const scope = self.registration.scope;
const prefix = 'amazonia-fluxo:' + scope + ':';
const cacheName = prefix + '20261127-padrao-visual-7';
const shell = [
  "icon-192.png",
  "icon-512.png",
  "index.html",
  "ui/vivencias.js",
  "ui/vivencias.css",
  "manifest.webmanifest",
  "ui/af-correcoes-cliques.css",
  "ui/af-correcoes-cliques.js",
  "ui/ajustes-20261121.css",
  "ui/ajustes-20261121.js",
  "ui/approved-art.css",
  "ui/approved-art.js",
  "ui/campo.css",
  "ui/campo.js",
  "ui/esc-fullscreen-final.css",
  "ui/esc-fullscreen-final.js",
  "ui/etapa-final-pendente.css",
  "ui/etapa-final-pendente.js",
  "ui/expedition-new.js",
  "ui/extra-fixes-20261122.js",
  "ui/final-ui.css",
  "ui/final-ui.js",
  "ui/hud-rodape.js",
  "ui/institutional-release.css",
  "ui/institutional-release.js",
  "ui/menu-modos-nitido-20261122.css",
  "ui/menu-modos-nitido-20261122.js",
  "ui/mode-no-blur-20261122.css",
  "ui/qualidade-visual-20261122.css",
  "ui/qualidade-visual-20261122.js",
  "ui/referencias-rigidas-20261122.css",
  "ui/referencias-rigidas-20261122.js",
  "ui/revisao-final-2026.css",
  "ui/revisao-final-2026.js",
  "ui/revisao-final-modo-4197.css",
  "ui/revisao-final-modo-4197.js",
  "ui/revisao-fluidez-como-jogar-20261122.css",
  "ui/revisao-fluidez-como-jogar-20261122.js",
  "ui/rigor-final.css",
  "ui/rigor-final.js",
  "ui/roster-premium.css",
  "ui/sem-fotos-flutuantes.css",
  "ui/stability-final.css",
  "ui/stability-final.js",
  "ui/sunset-roster-interactions.css",
  "ui/sunset-roster-interactions.js",
  "ui/user-patch-20261122.css",
  "ui/user-patch-20261122.js",
  "ui/world-revision.js",
  "ui/padrao-visual-20261125.css",
  "ui/padrao/hud-clima.png",
  "ui/padrao/hud-agua.png",
  "ui/padrao/msg-prompt.png",
  "ui/padrao/msg-radio.png",
  "ui/padrao/loja-dona-rosa.png",
  "ui/padrao/loja-botao.png",
  "ui/padrao/icone-sol.png",
  "ui/padrao/painel-morador.png",
  "ui/padrao-visual-20261125.js"
];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(shell.map(path => new Request(new URL(path,scope),{cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith(prefix) && name !== cacheName) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(scope) || request.headers.has('Range')) return;
  const path = new URL(request.url).pathname;
  if (/\.(mp4|webm)$/i.test(path)) return;
  const immutable = /\/(arte-original|assets3d)\/(?:[a-f0-9]{24}\.|(?:clip|tex|model)-[a-f0-9]{20}\.)/.test(path);
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    if (immutable) {
      const stored = await cache.match(request);
      if (stored) return stored;
    }
    try {
      const response = await fetch(request,{cache:immutable?'default':'no-cache'});
      if (response.status === 200 && response.type === 'basic') {
        const copy = response.clone();
        event.waitUntil(cache.put(request,copy).catch(()=>{}));
      }
      return response;
    } catch {
      return await cache.match(request) || (request.mode==='navigate' && await cache.match(new URL('index.html',scope))) || Response.error();
    }
  })());
});
