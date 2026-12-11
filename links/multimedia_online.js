// multimedia_online
const multimedia_online = {
  label: "Multimedia online",
  links: [
    { link: "https://fmhy.net/", desc: "freemediaheckyeah", fav: true, checkUrl: true },
    { link: "https://jonilar.eu/visualizador", desc: "Jonilar", fav: true, checkUrl: true },
    { link: "https://capitulosos.blogspot.com/", desc: "Capitulosos", checkUrl: true },
    { link: "https://privtr.ee/@cinubo", desc: "Cinubo", checkUrl: true },
    { link: "https://pluto.tv/", desc: "PlutoTV", fav: true },
    { link: "https://verdragonball.online/", desc: "Dragon Ball", tags: [ { color: '#8dcfd8', name: 'Ver online' } ], checkUrl: true },
    { link: "https://fromserie.blogspot.com/", desc: "From (origen)", tags: [ { color: '#8dcfd8', name: 'Ver online' } ], checkUrl: true },
    { link: "https://www.tokyvideo.com/es/serie/cosas-de-casa/8", desc: "Cosas de casa", tags: [ { color: '#8dcfd8', name: 'Ver online' } ] }
  ]
};

if (typeof window !== 'undefined' && typeof window.registerLinks === 'function') {
  window.registerLinks({ multimedia_online: multimedia_online }, { position: 'end' });
} else if (typeof window !== 'undefined') {
  window.LINKS = Object.assign(window.LINKS || {}, { multimedia_online });
  if (typeof window.renderAll === 'function') window.renderAll();
} else if (typeof LINKS !== 'undefined') {
  LINKS.multimedia_online = multimedia_online;
}
