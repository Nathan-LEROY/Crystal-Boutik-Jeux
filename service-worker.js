

/* =========================================================
   CRYSTAL BOUTIK
   SERVICE WORKER - PWA
========================================================= */

const CACHE_NAME = "crystal-boutik-jeux-v1";

const FICHIERS_A_CACHER = [
    "./",
    "./index.html",
    "./style.css",
    "./script.js"
];

/* INSTALLATION */
self.addEventListener("install", event => {

    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(FICHIERS_A_CACHER))
            .then(() => self.skipWaiting())
    );

});

/* ACTIVATION */
self.addEventListener("activate", event => {

    event.waitUntil(
        caches.keys()
            .then(nomsCaches => Promise.all(
                nomsCaches
                    .filter(nom => nom !== CACHE_NAME)
                    .map(nom => caches.delete(nom))
            ))
            .then(() => self.clients.claim())
    );

});

/* REQUÊTES */
self.addEventListener("fetch", event => {

    const requete = event.request;

    // Ne traiter que les requêtes GET du même domaine
    if (
        requete.method !== "GET" ||
        new URL(requete.url).origin !== self.location.origin
    ) {
        return;
    }

    event.respondWith(
        fetch(requete)
            .then(reponse => {

                if (reponse && reponse.status === 200) {

                    const copie = reponse.clone();

                    caches.open(CACHE_NAME)
                        .then(cache => cache.put(requete, copie));

                }

                return reponse;

            })
            .catch(() => caches.match(requete))
    );

});
