const CACHE_NAME = "login-app-v2"; // 🔥 cambia versión cuando edites

self.addEventListener("install", event => {
  console.log("Service Worker instalado");
  self.skipWaiting(); // 🔥 fuerza actualización inmediata
});

self.addEventListener("activate", event => {
  console.log("Service Worker activado");

  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.map(key => {
          if (key !== CACHE_NAME) {
            console.log("Borrando caché vieja:", key);
            return caches.delete(key);
          }
        })
      )
    )
  );
});

// 🔥 SIEMPRE OBTIENE DATOS NUEVOS (modo desarrollo)
self.addEventListener("fetch", event => {
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});