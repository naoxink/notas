// anime
const anime = {
  label: "Anime",
  links: [
    { link: "https://animeflv.or.at/", desc: "AnimeFLV", checkurl: true, tags: [ { name: "Ver online", color: "#8dcfd8" } ] },
    { link: "https://animed23.com/", desc: "AnimeD23", checkurl: true, tags: [ { name: "Ver online", color: "#8dcfd8" } ] },
    { link: "https://jkanime.net/", desc: "JKAnime", checkurl: true, tags: [ { name: "Ver online", color: "#8dcfd8" } ] },
    { link: "https://nyaa.si/", desc: "Nyaa", tags: [ { name: "Torrent", color: "#f95b5b" } ] }
  ]
};

if (typeof window !== 'undefined' && typeof window.registerLinks === 'function') {
  window.registerLinks({ anime: anime }, { position: 'end' });
} else if (typeof window !== 'undefined') {
  window.LINKS = Object.assign(window.LINKS || {}, { anime });
  if (typeof window.renderAll === 'function') window.renderAll();
} else if (typeof LINKS !== 'undefined') {
  LINKS.anime = anime;
}
