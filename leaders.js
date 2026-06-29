// Base de datos local (offline) de líderes del One Piece TCG.
// Cubre prácticamente todos los líderes oficiales desde OP01 hasta OP14
// (con código de carta real -> imagen oficial), más algunas entradas de
// OP16 (solo nombre, sin imagen, porque a fecha de creación de esta lista
// no se ha podido confirmar el código exacto de esas cartas tan recientes).
//
// Las APIs públicas gratuitas (apitcg.com, optcgapi.com) actualmente solo
// llegan hasta OP12, así que esta lista cubre el hueco que dejan.
//
// Si Bandai saca un set nuevo y un líder no aparece aquí, usa el botón
// "Añadir manual" dentro de la app, o añade una línea nueva aquí mismo
// siguiendo el mismo formato (code = código de la carta tal y como
// aparece en la web oficial en.onepiece-cardgame.com/cardlist).

function officialLeaderImage(code){
  if(!code) return null;
  return 'https://wsrv.nl/?url=' + encodeURIComponent('ssl:en.onepiece-cardgame.com/images/cardlist/card/'+code+'.png');
}

const RAW_LEADERS = [
  // ---- OP01 Romance Dawn ----
  ["OP01-001","Roronoa Zoro",["Rojo"]],
  ["OP01-002","Trafalgar Law",["Rojo","Verde"]],
  ["OP01-003","Monkey D. Luffy",["Rojo","Verde"]],
  ["OP01-031","Kouzuki Oden",["Verde"]],
  ["OP01-060","Donquixote Doflamingo",["Azul"]],
  ["OP01-061","Kaido",["Púrpura","Azul"]],
  ["OP01-062","Crocodile",["Azul","Púrpura"]],
  ["OP01-091","King",["Púrpura"]],
  // ---- OP02 Paramount War ----
  ["OP02-001","Edward Newgate (Barbablanca)",["Rojo"]],
  ["OP02-002","Monkey D. Garp",["Rojo","Negro"]],
  ["OP02-025","Kin'emon",["Verde"]],
  ["OP02-026","Sanji",["Verde","Azul"]],
  ["OP02-049","Emporio Ivankov",["Azul"]],
  ["OP02-071","Magellan",["Púrpura"]],
  ["OP02-072","Zephyr",["Negro","Púrpura"]],
  ["OP02-093","Smoker",["Negro"]],
  // ---- OP03 Pillars of Strength ----
  ["OP03-001","Portgas D. Ace",["Rojo"]],
  ["OP03-021","Kuro",["Verde"]],
  ["OP03-022","Arlong",["Amarillo","Verde"]],
  ["OP03-040","Nami",["Azul"]],
  ["OP03-058","Iceburg",["Azul","Verde"]],
  ["OP03-076","Rob Lucci",["Negro"]],
  ["OP03-077","Charlotte Linlin (Big Mom)",["Negro","Amarillo"]],
  ["OP03-099","Charlotte Katakuri",["Amarillo"]],
  // ---- OP04 Kingdoms of Intrigue ----
  ["OP04-001","Nefertari Vivi",["Rojo","Azul"]],
  ["OP04-019","Donquixote Doflamingo",["Púrpura","Verde"]],
  ["OP04-020","Issho (Fujitora)",["Negro","Verde"]],
  ["OP04-039","Rebecca",["Negro","Azul"]],
  ["OP04-040","Queen",["Amarillo","Azul"]],
  ["OP04-058","Crocodile",["Amarillo","Púrpura"]],
  // ---- OP05 Awakening of the New Era ----
  ["OP05-001","Sabo",["Rojo","Negro"]],
  ["OP05-002","Belo Betty",["Rojo","Amarillo"]],
  ["OP05-022","Donquixote Rosinante",["Verde","Azul"]],
  ["OP05-041","Sakazuki (Akainu)",["Azul","Negro"]],
  ["OP05-060","Monkey D. Luffy",["Variado"]],
  ["OP05-098","Enel",["Amarillo"]],
  // ---- OP06 Wings of the Captain ----
  ["OP06-001","Uta",["Rojo","Púrpura"]],
  ["OP06-020","Hody Jones",["Verde"]],
  ["OP06-021","Perona",["Negro","Verde"]],
  ["OP06-022","Yamato",["Amarillo","Verde"]],
  ["OP06-042","Vinsmoke Reiju",["Azul","Púrpura"]],
  ["OP06-080","Gecko Moria",["Negro"]],
  // ---- EB01 Memorial Collection ----
  ["EB01-001","Kouzuki Oden",["Rojo","Verde"]],
  ["EB01-021","Hannyabal",["Púrpura","Azul"]],
  ["EB01-040","Kyros",["Negro","Amarillo"]],
  // ---- OP07 500 Years in the Future ----
  ["OP07-001","Monkey D. Dragon",["Rojo"]],
  ["OP07-019","Jewelry Bonney",["Verde"]],
  ["OP07-038","Boa Hancock",["Azul"]],
  ["OP07-059","Foxy",["Púrpura"]],
  ["OP07-079","Rob Lucci",["Negro"]],
  ["OP07-097","Vegapunk",["Amarillo"]],
  // ---- OP08 Two Legends ----
  ["OP08-001","Tony Tony Chopper",["Rojo","Verde"]],
  ["OP08-002","Marco",["Rojo","Azul"]],
  ["OP08-021","Carrot",["Verde"]],
  ["OP08-057","King",["Negro","Púrpura"]],
  ["OP08-058","Charlotte Pudding",["Púrpura","Amarillo"]],
  ["OP08-098","Kalgara",["Amarillo"]],
  // ---- PRB01 The Best Vol.1 ----
  ["PRB01-001","Sanji",["Rojo"]],
  // ---- OP09 Emperors in the New World ----
  ["OP09-001","Shanks",["Rojo"]],
  ["OP09-022","Lim",["Púrpura","Verde"]],
  ["OP09-042","Buggy",["Azul"]],
  ["OP09-061","Monkey D. Luffy",["Negro","Púrpura"]],
  ["OP09-062","Nico Robin",["Púrpura","Amarillo"]],
  ["OP09-081","Marshall D. Teach",["Negro"]],
  // ---- OP10 Royal Blood ----
  ["OP10-001","Smoker",["Rojo","Verde"]],
  ["OP10-002","Caesar Clown",["Rojo","Azul"]],
  ["OP10-003","Sugar",["Rojo","Púrpura"]],
  ["OP10-022","Trafalgar Law",["Amarillo","Verde"]],
  ["OP10-042","Usopp",["Negro","Azul"]],
  ["OP10-099","Eustass Kid",["Amarillo"]],
  // ---- EB02 Anime 25th Collection ----
  ["EB02-010","Monkey D. Luffy",["Variado"]],
  // ---- OP11 A Fist of Divine Speed ----
  ["OP11-001","Koby",["Rojo","Negro"]],
  ["OP11-021","Jinbe",["Verde"]],
  ["OP11-022","Shirahoshi",["Amarillo","Verde"]],
  ["OP11-041","Monkey D. Luffy",["Variado"]],
  ["OP11-062","Charlotte Katakuri",["Púrpura"]],
  // ---- OP12 Legacy of the Master ----
  ["OP12-001","Silvers Rayleigh",["Rojo"]],
  ["OP12-020","Roronoa Zoro",["Verde"]],
  ["OP12-040","Kuzan (Aokiji)",["Azul"]],
  ["OP12-041","Sanji",["Azul"]],
  ["OP12-061","Donquixote Rosinante",["Amarillo","Púrpura"]],
  ["OP12-081","Koala",["Amarillo","Negro"]],
  // ---- OP13 Carrying on His Will ----
  ["OP13-001","Monkey D. Luffy",["Rojo","Verde"]],
  ["OP13-002","Portgas D. Ace",["Rojo","Azul"]],
  ["OP13-003","Gol D. Roger",["Rojo","Púrpura"]],
  ["OP13-004","Sabo",["Rojo","Negro"]],
  ["OP13-079","Imu",["Negro"]],
  ["OP13-100","Jewelry Bonney",["Amarillo"]],
  // ---- OP14-EB04 The Azure Sea's Seven (todos ex-Warlords) ----
  ["OP14-001","Trafalgar Law",["Variado"]],
  ["OP14-020","Dracule Mihawk",["Variado"]],
  ["OP14-040","Jinbe",["Variado"]],
  ["OP14-041","Boa Hancock",["Variado"]],
  ["OP14-060","Donquixote Doflamingo",["Variado"]],
  ["OP14-079","Crocodile",["Variado"]],
  ["OP14-080","Gecko Moria",["Variado"]],
];

const BASE_LEADERS = RAW_LEADERS.map(([code, name, colors])=>({
  id: code,
  code,
  name,
  colors,
  image: officialLeaderImage(code),
}));

// Líderes de OP16 (The Time of Battle, junio 2026) conocidos por su nombre
// gracias a artículos de meta-juego, pero sin código de carta confirmado
// todavía -> se añaden sin imagen (se verá el avatar con la inicial).
// En cuanto sepas el código real (lo puedes ver en tu propia carta o en
// la web oficial), edítalos desde "Líderes -> tocar el líder -> URL de imagen".
const OP16_PLACEHOLDER_LEADERS = [
  { id: "op16_teach", name: "Marshall D. Teach (OP16)", colors: ["Variado"], image: null },
  { id: "op16_luffy", name: "Monkey D. Luffy (OP16)", colors: ["Variado"], image: null },
  { id: "op16_ace", name: "Portgas D. Ace (OP16)", colors: ["Variado"], image: null },
  { id: "op16_kizaru", name: "Borsalino / Kizaru (OP16)", colors: ["Variado"], image: null },
  { id: "op16_akainu", name: "Sakazuki / Akainu (OP16)", colors: ["Variado"], image: null },
  { id: "op16_aokiji", name: "Kuzan / Aokiji (OP16)", colors: ["Variado"], image: null },
];

BASE_LEADERS.push(...OP16_PLACEHOLDER_LEADERS);
