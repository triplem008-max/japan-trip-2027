const CACHE_NAME = "jp2027-v2";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./assets/icon.svg",
  "./assets/leaflet.css",
  "./assets/leaflet.js",
  "./images/akihabara.png",
  "./images/arakurayama.jpg",
  "./images/baiyun.jpg",
  "./images/bamboo.jpg",
  "./images/dotonbori.jpg",
  "./images/fushimi.jpg",
  "./images/ginza.jpg",
  "./images/hanamikoji.jpg",
  "./images/incheon.jpg",
  "./images/kansai.jpg",
  "./images/kasuga.jpg",
  "./images/kawaguchiko.jpg",
  "./images/kinkakuji.jpg",
  "./images/kiyomizu.jpg",
  "./images/kyotostation.jpg",
  "./images/meiji.jpg",
  "./images/narapark.jpg",
  "./images/narita.jpg",
  "./images/ninenzaka.jpg",
  "./images/nishiki.jpg",
  "./images/osakacastle.jpg",
  "./images/pontocho.jpg",
  "./images/sensoji.jpg",
  "./images/shibuya.jpg",
  "./images/tenjosan.jpg",
  "./images/tenryuji.jpg",
  "./images/todaiji.jpg",
  "./images/togetsukyo.jpg",
  "./images/tokyostation.jpg",
  "./images/tokyotower.jpg",
  "./images/usj.jpg",
  "./images/yasaka.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (url.origin === location.origin) {
    event.respondWith(
      caches.match(event.request).then((cached) =>
        cached || fetch(event.request).then((resp) => {
          const copy = resp.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
          return resp;
        })
      )
    );
  }
});
