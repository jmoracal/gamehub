import { useState, useMemo, useEffect, useRef, useCallback } from "react";
// ═══════════════════════════════════════════════════════
const T = {
  en:{
    color:"Color",beta:"BETA",
    nav:{news:"News",collection:"Collection",wishlist:"Wishlist",stats:"Stats"},
    hero:{badge:"YOUR GAMING UNIVERSE IN ONE PLACE",h1a:"Track. Collect.",h1b:"Conquer.",
      desc:"Manage your collection, discover daily news and never lose track of your missing titles.",
      btnCol:"View collection →",btnWish:"View wishlist ⭐",
      sGames:"Game platforms",sOwned:"Games owned",sMiss:"On wishlist",sPct:"Completed"},
    news:{title:"Gaming News",live:"LIVE",updated:"Refreshed every hour",
      loading:"Loading today's headlines…",error:"Couldn't load news.",
      retry:"Try again",readMore:"Read more →",
      filterPlatforms:"Platform",filterAll:"All",
      dateRange:"Date range",searchNews:"🔍 Search",clearFilter:"✕ Clear",
      noFilter:"No news match this filter.",sources:"Sources",rssLive:"RSS · Live",aiFallback:"AI Fallback"},
    col:{title:"My Collection",tabGames:"🎮 Games",tabHW:"🖥️ Hardware",
      progress:"Collection progress",search:"🔍  Search…",
      fAll:"All",fHave:"✓ Have it",fMiss:"✗ Missing",
      sTotal:"Total",sOwned:"In collection",sPhys:"Physical",sDigi:"Digital",sSp:"Special Ed.",
      tPhys:"Physical",tDigi:"Digital",tSp:"Special Ed.",
      btnAdd:"+ Add",btnHave:"✓ Have it",
      noGames:"No games catalogued for this platform yet.",
      noResults:"No games match that filter.",
      note:"Phase 3 will add the full game database via IGDB API.",
      condTitle:"Condition breakdown",comingSoon:"Available in Phase 3",
      hwOwned:"✓ Have it",hwMark:"✓ Got it",
      hwTotal:"variants catalogued",hwOwnedCount:"pieces owned",
      hwSpecial:"Special Ed.",hwMini:"MINI"},
    cond:{sealed:"Sealed",sealedShort:"Sealed",used:"Used",usedShort:"Used",
      damaged:"Damaged",damagedShort:"Damaged",label:"Condition",none:"No rating",
      uploadHint:"Click to upload"},
    wish:{title:"Wishlist",subNone:"No games missing!",
      subSome:"pending game(s) · Links go directly to the store",
      pending:"Pending games",total:"Estimated total",est:"ESTIMATED",
      haveIt:"✓ Got it",amazon:"Amazon",ebay:"eBay",
      completeTitle:"Collection complete!",
      completeDesc:"You have all cataloged games. Champion!",
      note:"Income plan: Amazon buttons use your affiliate ID. Earn 1-10% per purchase via Amazon Associates.",
      tabGames:"🎮 Games",tabHW:"🖥️ Hardware",
      hwEmpty:"No hardware on your wishlist yet.",
      hwNote:"Click ☆ on any console in the Collection tab to add it here.",
      gameEmpty:"No games on your wishlist yet.",
      gameNote:"Click ☆ on any game card in the Collection tab to add it here.",
      removeWish:"✕ Remove"},
    footer:"Gaming Hub for collectors · Prototype v0.5",
    phases:"Coming: Real APIs · Login · Full database",stats:{title:"Collection Stats",kpiOwned:"Games owned",kpiWish:"On wishlist",kpiValue:"Collection value",kpiWishVal:"Wishlist value",kpiHW:"Hardware owned",kpiHWWish:"Hardware wishlist",brandCompletion:"Completion by brand",topGenres:"Top genres",condBreak:"Condition breakdown",hwStats:"Hardware stats",exportJSON:"⬇ Export JSON",exportCSV:"⬇ Export CSV",importBtn:"⬆ Import",importOk:"Collection imported ✓",importErr:"Invalid file.",saved:"Saved ✓",emptyHint:"Add games to your collection to see stats.",resetBtn:"🗑 Reset all data",resetConfirm:"This will delete all your collection data. Are you sure?"},
    loadingCovers:"Loading covers…",retro:"Retro & Other",
  },
  es:{
    color:"Color",beta:"BETA",
    nav:{news:"Noticias",collection:"Colección",wishlist:"Wishlist",stats:"Estadísticas"},
    hero:{badge:"TU UNIVERSO GAMER EN UN SOLO LUGAR",h1a:"Rastrea. Colecciona.",h1b:"Conquista.",
      desc:"Gestiona tu colección, descubre noticias diarias y nunca pierdas de vista los títulos que te faltan.",
      btnCol:"Ver colección →",btnWish:"Ver wishlist ⭐",
      sGames:"Plataformas de juego",sOwned:"Juegos en colección",sMiss:"En wishlist",sPct:"Completado"},
    news:{title:"Noticias Gaming",live:"EN VIVO",updated:"Se actualiza cada hora",
      loading:"Cargando titulares del día…",error:"No se pudieron cargar las noticias.",
      retry:"Intentar de nuevo",readMore:"Leer más →",
      filterPlatforms:"Plataforma",filterAll:"Todas",
      dateRange:"Rango de fechas",searchNews:"🔍 Buscar",clearFilter:"✕ Limpiar",
      noFilter:"No hay noticias para ese filtro.",sources:"Fuentes",rssLive:"RSS · En vivo",aiFallback:"IA (respaldo"},
    col:{title:"Mi Colección",tabGames:"🎮 Juegos",tabHW:"🖥️ Consolas",
      progress:"Progreso de colección",search:"🔍  Buscar…",
      fAll:"Todos",fHave:"✓ Tengo",fMiss:"✗ Me falta",
      sTotal:"Total",sOwned:"En colección",sPhys:"Físicos",sDigi:"Digitales",sSp:"Ed. Especial",
      tPhys:"Físico",tDigi:"Digital",tSp:"Ed. Especial",
      btnAdd:"+ Agregar",btnHave:"✓ Tengo",
      noGames:"Aún no hay juegos catalogados para esta plataforma.",
      noResults:"No se encontraron juegos.",
      note:"La Fase 3 conectará la base de datos completa via IGDB.",
      condTitle:"Estado de la colección",comingSoon:"Disponible en Fase 3",
      hwOwned:"✓ La tengo",hwMark:"✓ Tengo",
      hwTotal:"variantes catalogadas",hwOwnedCount:"piezas propias",
      hwSpecial:"Ed. Especial",hwMini:"MINI"},
    cond:{sealed:"Precintado",sealedShort:"Precint.",used:"Usado",usedShort:"Usado",
      damaged:"Deteriorado",damagedShort:"Deter.",label:"Estado",none:"Sin estado",
      uploadHint:"Clic para subir"},
    wish:{title:"Wishlist",subNone:"¡No te falta ningún juego!",
      subSome:"juego(s) pendiente(s) · Los links te llevan a la tienda",
      pending:"Juegos pendientes",total:"Costo estimado total",est:"ESTIMADO",
      haveIt:"✓ Ya lo tengo",amazon:"Amazon",ebay:"eBay",
      completeTitle:"¡Colección completa!",
      completeDesc:"Tienes todos los juegos catalogados. ¡Campeón!",
      note:"Plan de ingresos: Los botones de Amazon usarán tu ID de afiliado. Ganas 1-10% por compra con Amazon Associates.",
      tabGames:"🎮 Juegos",tabHW:"🖥️ Consolas",
      hwEmpty:"Aún no tienes consolas en tu wishlist.",
      hwNote:"Haz clic en ☆ de cualquier consola en Colección para agregarla aquí.",
      gameEmpty:"Aún no tienes juegos en tu wishlist.",
      gameNote:"Haz clic en ☆ de cualquier juego en Colección para agregarlo aquí.",
      removeWish:"✕ Quitar"},
    footer:"Gaming Hub para coleccionistas · Prototipo v0.5",
    phases:"Próximo: APIs reales · Login · Base de datos completa",stats:{title:"Estadísticas de Colección",kpiOwned:"Juegos propios",kpiWish:"En wishlist",kpiValue:"Valor colección",kpiWishVal:"Valor wishlist",kpiHW:"Consolas propias",kpiHWWish:"Consolas wishlist",brandCompletion:"Completación por marca",topGenres:"Géneros más coleccionados",condBreak:"Estado de la colección",hwStats:"Hardware por marca",exportJSON:"⬇ Exportar JSON",exportCSV:"⬇ Exportar CSV",importBtn:"⬆ Importar",importOk:"Colección importada ✓",importErr:"Archivo inválido.",saved:"Guardado ✓",emptyHint:"Agrega juegos para ver estadísticas.",resetBtn:"🗑 Borrar todos los datos",resetConfirm:"Esto borrará toda tu colección. ¿Estás seguro?"},
    loadingCovers:"Cargando portadas…",retro:"Retro y Otras",
  },
};

// ═══════════════════════════════════════════════════════
// PLATAFORMAS DE JUEGO — bibliotecas únicas
// Solo separadas si tienen juegos exclusivos
// ═══════════════════════════════════════════════════════
const GAME_PLATFORMS = [
  { id:"nintendo", name:"Nintendo", color:"#e4000f", platforms:[
    {name:"NES / Famicom",year:1983},
    {name:"Super Nintendo",year:1990},
    {name:"Nintendo 64",year:1996},
    {name:"GameCube",year:2001},
    {name:"Wii",year:2006},
    {name:"Wii U",year:2012},
    {name:"Switch",year:2017},
    {name:"Virtual Boy",year:1995},
    {name:"Game Boy",year:1989},
    {name:"Game Boy Color",year:1998},
    {name:"Game Boy Advance",year:2001},
    {name:"Nintendo DS",year:2004},
    {name:"Nintendo DSi",year:2008},
    {name:"Nintendo 3DS",year:2011},
    {name:"New Nintendo 3DS",year:2014,note:"★ Juegos exclusivos"},
  ]},
  { id:"playstation", name:"PlayStation", color:"#003791", platforms:[
    {name:"PlayStation 1",year:1994},
    {name:"PlayStation 2",year:2000},
    {name:"PlayStation 3",year:2006},
    {name:"PlayStation 4",year:2013},
    {name:"PlayStation 5",year:2020},
    {name:"PSP",year:2004},
    {name:"PS Vita",year:2011},
  ]},
  { id:"xbox", name:"Xbox", color:"#107c10", platforms:[
    {name:"Xbox",year:2001},
    {name:"Xbox 360",year:2005},
    {name:"Xbox One",year:2013},
    {name:"Xbox Series",year:2020},
  ]},
  { id:"sega", name:"Sega", color:"#1a47f0", platforms:[
    {name:"SG-1000",year:1983},
    {name:"Master System",year:1985},
    {name:"Mega Drive / Genesis",year:1988},
    {name:"Mega-CD",year:1991,note:"★ Biblioteca propia"},
    {name:"32X",year:1994,note:"★ Biblioteca propia"},
    {name:"Saturn",year:1994},
    {name:"Dreamcast",year:1998},
    {name:"Game Gear",year:1990},
    {name:"Sega Pico",year:1993},
  ]},
  { id:"atari", name:"Atari", color:"#e07000", platforms:[
    {name:"Atari 2600",year:1977},
    {name:"Atari 5200",year:1982},
    {name:"Atari 7800",year:1986},
    {name:"Atari Lynx",year:1989},
    {name:"Atari Jaguar",year:1993},
    {name:"Atari Jaguar CD",year:1995},
  ]},
  { id:"nec", name:"NEC", color:"#cc1111", platforms:[
    {name:"PC Engine / TurboGrafx-16",year:1987},
    {name:"TurboGrafx-CD",year:1988},
    {name:"SuperGrafx",year:1989,note:"★ 5 juegos exclusivos"},
    {name:"PC-FX",year:1994},
  ]},
  { id:"snk", name:"SNK", color:"#c9960c", platforms:[
    {name:"Neo Geo AES",year:1990},
    {name:"Neo Geo CD",year:1994},
    {name:"Neo Geo Pocket",year:1998},
    {name:"Neo Geo Pocket Color",year:1999},
  ]},
  { id:"bandai", name:"Bandai", color:"#d63384", platforms:[
    {name:"WonderSwan",year:1999},
    {name:"WonderSwan Color",year:2000},
    {name:"SwanCrystal",year:2002},
  ]},
  { id:"retro", color:"#7c3aed", platforms:[
    {name:"Magnavox Odyssey",year:1972},
    {name:"Magnavox Odyssey 2",year:1978},
    {name:"Intellivision",year:1979},
    {name:"Vectrex",year:1982},
    {name:"ColecoVision",year:1982},
    {name:"Philips CD-i",year:1991},
    {name:"3DO",year:1993},
    {name:"Amiga CD32",year:1993},
    {name:"N-Gage",year:2003},
    {name:"Ouya",year:2013},
    {name:"Steam Deck",year:2022},
    {name:"Playdate",year:2022},
  ]},
];

// ═══════════════════════════════════════════════════════
// CATÁLOGO DE HARDWARE — todas las versiones y regiones
// ═══════════════════════════════════════════════════════
const HW = [
  { id:"nintendo", name:"Nintendo", color:"#e4000f", systems:[
    { name:"NES / Famicom", variants:[
      {id:"fc001",  name:"Famicom HVC-001",            year:1983,region:"JP",    type:"home",    note:"Modelo original"},
      {id:"nesna",  name:"NES Front-Loader AV",         year:1985,region:"NA",    type:"home",    note:"Carga frontal"},
      {id:"neseu",  name:"NES PAL-B",                   year:1986,region:"EU",    type:"home",    note:"Versión europea"},
      {id:"avc101", name:"AV Famicom HVC-101",          year:1993,region:"JP",    type:"home",    note:"Salida AV mejorada"},
      {id:"nestl",  name:"NES Top-Loader NES-101",      year:1993,region:"NA",    type:"home",    note:"Carga superior"},
      {id:"fds",    name:"Famicom Disk System",         year:1986,region:"JP",    type:"addon",   note:"Add-on diskette",special:true},
      {id:"nescl",  name:"NES Classic Edition",         year:2016,region:"Global",type:"mini",    note:"30 juegos incluidos",mini:true,special:true},
    ]},
    { name:"Super Nintendo", variants:[
      {id:"shvc",   name:"Super Famicom SHVC-001",      year:1990,region:"JP",    type:"home",    note:"Modelo japonés original"},
      {id:"snsna",  name:"SNES Model 1 (SNS-001)",      year:1991,region:"NA",    type:"home",    note:"Bordes curvados"},
      {id:"snseu",  name:"SNES PAL",                    year:1992,region:"EU",    type:"home",    note:"Botones de colores distintos"},
      {id:"sns101", name:"SNES Model 2 (SNS-101)",      year:1997,region:"NA",    type:"home",    note:"Rediseño compacto"},
      {id:"sfcjr",  name:"Super Famicom Jr.",           year:1998,region:"JP",    type:"home",    note:"Versión compacta japonesa"},
      {id:"snescl", name:"SNES Classic Edition",        year:2017,region:"Global",type:"mini",    note:"21 juegos incluidos",mini:true,special:true},
    ]},
    { name:"Nintendo 64", variants:[
      {id:"n64jp",  name:"N64 Charcoal Gray (JP)",      year:1996,region:"JP",    type:"home",    note:"Primer modelo"},
      {id:"n64na",  name:"N64 Gray (NA)",               year:1996,region:"NA",    type:"home",    note:""},
      {id:"n64eu",  name:"N64 Black (EU)",              year:1997,region:"EU",    type:"home",    note:""},
      {id:"n64fun", name:"N64 Funtastic Series",        year:1999,region:"Global",type:"home",    note:"Colores translúcidos",special:true},
      {id:"n64dd",  name:"64DD Add-on",                 year:1999,region:"JP",    type:"addon",   note:"Juegos en disco",special:true},
      {id:"n64ze",  name:"N64 Zelda Gold Edition",      year:1998,region:"NA",    type:"home",    note:"Dorado · Ocarina of Time",special:true},
    ]},
    { name:"GameCube", variants:[
      {id:"gcind",  name:"GameCube Indigo",             year:2001,region:"NA/JP", type:"home",    note:"Color original"},
      {id:"gcblk",  name:"GameCube Black",              year:2001,region:"EU/NA", type:"home",    note:""},
      {id:"gcplt",  name:"GameCube Platinum Silver",    year:2002,region:"Global",type:"home",    note:""},
      {id:"gcsp",   name:"GameCube Spice Orange",       year:2003,region:"JP",    type:"home",    note:"Solo Japón",special:true},
      {id:"gcpq",   name:"Panasonic Q SL-GC10",        year:2001,region:"JP",    type:"home",    note:"Reproduce DVDs · Rarísima",special:true},
      {id:"gcze",   name:"GameCube Zelda Bundle",       year:2003,region:"NA",    type:"home",    note:"Wind Waker bundle",special:true},
    ]},
    { name:"Wii", variants:[
      {id:"wiiwh",  name:"Wii White RVL-001",           year:2006,region:"Global",type:"home",    note:"Con sensor bar"},
      {id:"wiiblk", name:"Wii Black RVL-101",           year:2009,region:"Global",type:"home",    note:"Modelo revisado"},
      {id:"wiimni", name:"Wii Mini RVL-201",            year:2012,region:"NA/EU", type:"home",    note:"Sin WiFi ni GameCube"},
    ]},
    { name:"Wii U", variants:[
      {id:"wuuwh",  name:"Wii U Basic White 8GB",       year:2012,region:"Global",type:"home",    note:"Gamepad blanco"},
      {id:"wuublk", name:"Wii U Deluxe Black 32GB",     year:2012,region:"Global",type:"home",    note:"Más popular"},
      {id:"wuuwhd", name:"Wii U Wind Waker HD Bundle",  year:2013,region:"Global",type:"home",    note:"Gamepad dorado",special:true},
      {id:"wuumk8", name:"Wii U Mario Kart 8 Bundle",   year:2014,region:"Global",type:"home",    note:"32GB + MK8",special:true},
    ]},
    { name:"Nintendo Switch", variants:[
      {id:"swgy",    name:"Switch Gray HAC-001",         year:2017,region:"Global",type:"hybrid",  note:"Joy-Con grises"},
      {id:"swnr",    name:"Switch Neon Red/Blue",        year:2017,region:"Global",type:"hybrid",  note:"Joy-Con de colores"},
      {id:"swrev",   name:"Switch Revisado HAC-001(-01)",year:2019,region:"Global",type:"hybrid",  note:"Mejor batería"},
      {id:"swlgy",   name:"Switch Lite Gray",            year:2019,region:"Global",type:"handheld",note:"Solo portátil"},
      {id:"swlyw",   name:"Switch Lite Yellow",          year:2019,region:"Global",type:"handheld",note:""},
      {id:"swlcor",  name:"Switch Lite Coral",           year:2019,region:"Global",type:"handheld",note:"Coral Pink",special:true},
      {id:"swlpkd",  name:"Switch Lite Dialga/Palkia",  year:2021,region:"Global",type:"handheld",note:"Ed. Pokémon D/P",special:true},
      {id:"swowh",   name:"Switch OLED White",           year:2021,region:"Global",type:"hybrid",  note:"Pantalla OLED 7\""},
      {id:"swonr",   name:"Switch OLED Neon",            year:2021,region:"Global",type:"hybrid",  note:"Joy-Con de colores"},
      {id:"swosplt", name:"Switch OLED Splatoon 3",      year:2022,region:"Global",type:"hybrid",  note:"Ed. Limitada",special:true},
      {id:"swototk", name:"Switch OLED Zelda: TotK",     year:2023,region:"Global",type:"hybrid",  note:"Dorado · Tears of the Kingdom",special:true},
    ]},
    { name:"Virtual Boy", variants:[
      {id:"vbjp",   name:"Virtual Boy (JP)",             year:1995,region:"JP",    type:"home",    note:""},
      {id:"vbna",   name:"Virtual Boy (NA)",             year:1995,region:"NA",    type:"home",    note:"Sin lanzamiento en EU"},
    ]},
    { name:"Game Boy", variants:[
      {id:"gbdmg",  name:"Game Boy DMG-01 Gray",         year:1989,region:"Global",type:"handheld",note:"El ladrillo original"},
      {id:"gbpkt",  name:"Game Boy Pocket MGB-001",      year:1996,region:"Global",type:"handheld",note:"Compacto · pila AA"},
      {id:"gblt",   name:"Game Boy Light MGB-101",       year:1998,region:"JP",    type:"handheld",note:"Retroiluminación · Solo JP",special:true},
      {id:"gbpk98", name:"Game Boy Pokémon Ed. (JP)",    year:1998,region:"JP",    type:"handheld",note:"Ed. Limitada",special:true},
    ]},
    { name:"Game Boy Color", variants:[
      {id:"gbctl",  name:"GBC Teal CGB-001",             year:1998,region:"NA",    type:"handheld",note:"Color original"},
      {id:"gbcpur", name:"GBC Purple / Berry",           year:1998,region:"NA",    type:"handheld",note:""},
      {id:"gbccl",  name:"GBC Transparente",             year:1998,region:"JP",    type:"handheld",note:"Clear Edition",special:true},
      {id:"gbcpk",  name:"GBC Pokémon Gold/Silver Ed.",  year:2000,region:"Global",type:"handheld",note:"Ed. Limitada",special:true},
    ]},
    { name:"Game Boy Advance", variants:[
      {id:"gbaind", name:"GBA Indigo AGB-001",           year:2001,region:"Global",type:"handheld",note:"Sin retroiluminación"},
      {id:"gbagl",  name:"GBA Glacier (NA)",             year:2001,region:"NA",    type:"handheld",note:""},
      {id:"gbasp",  name:"GBA SP Silver AGS-001",        year:2003,region:"Global",type:"handheld",note:"Pantalla frontlit + bisagra"},
      {id:"gbasp2", name:"GBA SP Brighter AGS-101",      year:2005,region:"NA",    type:"handheld",note:"Backlit mejorado · Solo NA",special:true},
      {id:"gbasnes",name:"GBA SP NES Edition",           year:2004,region:"NA",    type:"handheld",note:"20 aniv. NES",special:true},
      {id:"gbami",  name:"Game Boy Micro OXY-001",       year:2005,region:"Global",type:"handheld",note:"Ultrascompacto"},
    ]},
    { name:"Nintendo DS", variants:[
      {id:"dsti",   name:"Nintendo DS Titanium NTR-001", year:2004,region:"Global",type:"handheld",note:"Modelo original"},
      {id:"dslt",   name:"Nintendo DS Lite USG-001",     year:2006,region:"Global",type:"handheld",note:"Rediseño más delgado"},
      {id:"dsi",    name:"Nintendo DSi TWL-001",         year:2008,region:"JP",    type:"handheld",note:"Cámara · DSiWare"},
      {id:"dsixl",  name:"Nintendo DSi XL",              year:2009,region:"JP",    type:"handheld",note:"Pantallas grandes"},
      {id:"dsipk",  name:"DSi Pokémon Black/White Ed.",  year:2010,region:"JP",    type:"handheld",note:"Ed. Limitada",special:true},
    ]},
    { name:"Nintendo 3DS", variants:[
      {id:"3dsab",  name:"3DS Aqua Blue CTR-001",        year:2011,region:"Global",type:"handheld",note:"Modelo original"},
      {id:"3dsfr",  name:"3DS Flame Red",                year:2011,region:"Global",type:"handheld",note:""},
      {id:"3dsxl",  name:"3DS XL Red/Black SPR-001",     year:2012,region:"Global",type:"handheld",note:"Pantallas 90% más grandes"},
      {id:"2ds",    name:"2DS Red/Blue FTR-001",          year:2013,region:"Global",type:"handheld",note:"Sin plegado · Económico"},
      {id:"n3ds",   name:"New 3DS Black KTR-001",        year:2014,region:"JP/AU", type:"handheld",note:"C-Stick · NFC · Más poder"},
      {id:"n3dsxl", name:"New 3DS XL",                   year:2015,region:"Global",type:"handheld",note:"Pantallas grandes"},
      {id:"n3dspk", name:"New 3DS XL Pokémon Sun/Moon",  year:2016,region:"Global",type:"handheld",note:"Ed. Limitada",special:true},
      {id:"n3dsze", name:"New 3DS XL Zelda (Link)",       year:2016,region:"Global",type:"handheld",note:"Ed. Limitada",special:true},
      {id:"n2dsxl", name:"New 2DS XL Black/Turquoise",   year:2017,region:"Global",type:"handheld",note:"Sin plegado"},
      {id:"n2dssb", name:"New 2DS XL Super Smash Bros.",  year:2018,region:"Global",type:"handheld",note:"Ed. Limitada",special:true},
    ]},
  ]},
  { id:"playstation", name:"PlayStation", color:"#003791", systems:[
    { name:"PlayStation 1", variants:[
      {id:"ps1jp",   name:"PS1 SCPH-1000 (JP)",          year:1994,region:"JP",    type:"home",    note:"Primero · puerto serial"},
      {id:"ps1na",   name:"PS1 SCPH-1001 (NA)",          year:1995,region:"NA",    type:"home",    note:""},
      {id:"ps1eu",   name:"PS1 SCPH-1002 (EU)",          year:1995,region:"EU",    type:"home",    note:"PAL"},
      {id:"ps1ny",   name:"PS1 Net Yaroze SCPH-5903",    year:1996,region:"JP/EU", type:"home",    note:"Dev kit negro",special:true},
      {id:"psone",   name:"PSone SCPH-101",              year:2000,region:"Global",type:"home",    note:"Rediseño mini compacto"},
      {id:"psonelcd",name:"PSone con LCD Screen",        year:2000,region:"Global",type:"home",    note:"Con pantalla LCD",special:true},
    ]},
    { name:"PlayStation 2", variants:[
      {id:"ps2jp",   name:"PS2 Fat SCPH-10000 (JP)",     year:2000,region:"JP",    type:"home",    note:"Primer modelo · DVD-V"},
      {id:"ps2na",   name:"PS2 Fat SCPH-30001 (NA)",     year:2000,region:"NA",    type:"home",    note:""},
      {id:"ps2eu",   name:"PS2 Fat SCPH-30003 (EU)",     year:2000,region:"EU",    type:"home",    note:"PAL"},
      {id:"ps2aq",   name:"PS2 Aqua Blue (JP)",          year:2001,region:"JP",    type:"home",    note:"Ed. Limitada azul",special:true},
      {id:"ps2sil",  name:"PS2 Silver SCPH-50006",       year:2003,region:"EU",    type:"home",    note:"Ed. Limitada plateada",special:true},
      {id:"ps2sl",   name:"PS2 Slim SCPH-70000 (JP)",    year:2004,region:"JP",    type:"home",    note:"Rediseño delgado"},
      {id:"ps2slna", name:"PS2 Slim SCPH-75001 (NA)",    year:2005,region:"NA",    type:"home",    note:""},
    ]},
    { name:"PlayStation 3", variants:[
      {id:"ps3f60jp",name:"PS3 Fat 60GB CECHA (JP)",     year:2006,region:"JP",    type:"home",    note:"BC PS2 HW completa · 4 USB"},
      {id:"ps3f60na",name:"PS3 Fat 60GB CECHB (NA)",     year:2006,region:"NA",    type:"home",    note:"BC PS2 HW completa"},
      {id:"ps3f60eu",name:"PS3 Fat 60GB CECHC (EU)",     year:2007,region:"EU",    type:"home",    note:"BC PS2 parcial (software)"},
      {id:"ps3f40",  name:"PS3 Fat 40GB CECHE",          year:2007,region:"Global",type:"home",    note:"Sin BC PS2 · 2 USB"},
      {id:"ps3fmgs", name:"PS3 Fat MGS4 Bundle",         year:2008,region:"NA/EU", type:"home",    note:"Gun Metal · MGS4",special:true},
      {id:"ps3sl",   name:"PS3 Slim CECH-2001",          year:2009,region:"Global",type:"home",    note:"Rediseño 33% más delgado"},
      {id:"ps3slgt5",name:"PS3 Slim Gran Turismo 5",     year:2010,region:"EU",    type:"home",    note:"Ed. Limitada · GT5",special:true},
      {id:"ps3ss12", name:"PS3 Super Slim 12GB CECH-4",   year:2012,region:"Global",type:"home",    note:"Cubierta deslizante"},
      {id:"ps3ss500",name:"PS3 Super Slim 500GB",         year:2012,region:"Global",type:"home",    note:""},
      {id:"ps3tlou", name:"PS3 The Last of Us Bundle",   year:2013,region:"NA",    type:"home",    note:"Ed. Limitada",special:true},
      {id:"ps3gta",  name:"PS3 GTA V Bundle (White)",    year:2013,region:"EU",    type:"home",    note:"Ed. Limitada blanca",special:true},
    ]},
    { name:"PlayStation 4", variants:[
      {id:"ps4na",   name:"PS4 Launch CUH-1001A (NA)",   year:2013,region:"NA",    type:"home",    note:"Modelo original 500GB"},
      {id:"ps4eu",   name:"PS4 Launch CUH-1004A (EU)",   year:2013,region:"EU",    type:"home",    note:"500GB PAL"},
      {id:"ps4wh",   name:"PS4 Glacier White (JP)",      year:2013,region:"JP",    type:"home",    note:"Ed. Limitada blanca",special:true},
      {id:"ps4sl",   name:"PS4 Slim CUH-2000",           year:2016,region:"Global",type:"home",    note:"Rediseño compacto"},
      {id:"ps4pro",  name:"PS4 Pro CUH-7000",            year:2016,region:"Global",type:"home",    note:"4K HDR · GPU mejorada"},
      {id:"ps4gld",  name:"PS4 Pro Gold 1TB",            year:2018,region:"Global",type:"home",    note:"Ed. Limitada dorada",special:true},
      {id:"ps4tlou2",name:"PS4 Pro The Last of Us II",   year:2020,region:"Global",type:"home",    note:"Ed. Limitada · diseño especial",special:true},
    ]},
    { name:"PlayStation 5", variants:[
      {id:"ps5std",  name:"PS5 Launch CFI-1000A",        year:2020,region:"Global",type:"home",    note:"Con lector de discos"},
      {id:"ps5dig",  name:"PS5 Digital CFI-1000B",       year:2020,region:"Global",type:"home",    note:"Sin lector · solo digital"},
      {id:"ps5sl",   name:"PS5 Slim CFI-2000A (disco)",  year:2023,region:"Global",type:"home",    note:"30% más pequeño"},
      {id:"ps5sld",  name:"PS5 Slim Digital CFI-2000B",  year:2023,region:"Global",type:"home",    note:"Sin lector · Slim"},
      {id:"ps5ff16", name:"PS5 Final Fantasy XVI Bundle", year:2023,region:"Global",type:"home",    note:"Ed. Limitada Clive",special:true},
      {id:"ps5sm2",  name:"PS5 Marvel's Spider-Man 2",   year:2023,region:"Global",type:"home",    note:"Ed. Limitada · 2 tonos",special:true},
    ]},
    { name:"PSP", variants:[
      {id:"psp1k",   name:"PSP-1000 Fat",                year:2004,region:"JP",    type:"handheld",note:"Primer modelo"},
      {id:"psp2k",   name:"PSP-2000 Slim & Lite",        year:2007,region:"Global",type:"handheld",note:"Más delgado · RAM extra"},
      {id:"psp3k",   name:"PSP-3000",                    year:2008,region:"Global",type:"handheld",note:"Mejor pantalla · micrófono"},
      {id:"pspgo",   name:"PSP Go PSP-N1000",            year:2009,region:"Global",type:"handheld",note:"Sin UMD · solo digital"},
      {id:"pspst",   name:"PSP Street E-1000",           year:2011,region:"EU",    type:"handheld",note:"Sin WiFi · Económica"},
      {id:"pspgw",   name:"PSP God of War Bundle",       year:2010,region:"NA",    type:"handheld",note:"Ed. Limitada",special:true},
    ]},
    { name:"PS Vita", variants:[
      {id:"vita1jp", name:"PS Vita PCH-1000 (JP)",       year:2011,region:"JP",    type:"handheld",note:"Pantalla OLED"},
      {id:"vita1na", name:"PS Vita PCH-1001 (NA)",       year:2012,region:"NA",    type:"handheld",note:"Pantalla OLED"},
      {id:"vita2k",  name:"PS Vita Slim PCH-2000",       year:2013,region:"JP",    type:"handheld",note:"LCD · más ligera · microUSB"},
      {id:"vitaaq",  name:"PS Vita Aqua Blue",           year:2012,region:"JP",    type:"handheld",note:"Ed. Limitada color",special:true},
    ]},
  ]},
  { id:"xbox", name:"Xbox", color:"#107c10", systems:[
    { name:"Xbox", variants:[
      {id:"xbna",   name:"Xbox Original (NA)",           year:2001,region:"NA",    type:"home",    note:"8GB HDD"},
      {id:"xbeu",   name:"Xbox Original (EU)",           year:2002,region:"EU",    type:"home",    note:""},
      {id:"xbcr",   name:"Xbox Crystal Edition",         year:2002,region:"JP",    type:"home",    note:"Translúcido · Solo JP",special:true},
      {id:"xbhal",  name:"Xbox Halo Bundle",             year:2003,region:"NA",    type:"home",    note:"Ed. Limitada verde",special:true},
    ]},
    { name:"Xbox 360", variants:[
      {id:"360wh",  name:"Xbox 360 White Core",          year:2005,region:"NA/EU", type:"home",    note:"Modelo original sin HDD"},
      {id:"360pr",  name:"Xbox 360 Premium 20GB",        year:2005,region:"Global",type:"home",    note:"Con HDD"},
      {id:"360el",  name:"Xbox 360 Elite 120GB",         year:2007,region:"Global",type:"home",    note:"Negro mate"},
      {id:"360s",   name:"Xbox 360 S (Slim)",            year:2010,region:"Global",type:"home",    note:"Rediseño · WiFi integrado"},
      {id:"360e",   name:"Xbox 360 E",                   year:2013,region:"Global",type:"home",    note:"Diseño similar a Xbox One"},
      {id:"360hl4", name:"Xbox 360 Halo 4 Bundle",       year:2012,region:"Global",type:"home",    note:"Ed. Limitada azul",special:true},
    ]},
    { name:"Xbox One", variants:[
      {id:"one",    name:"Xbox One 500GB (NA)",          year:2013,region:"NA",    type:"home",    note:"Modelo original · Kinect"},
      {id:"ones",   name:"Xbox One S 500GB/1TB",         year:2016,region:"Global",type:"home",    note:"Más delgado · HDR · 4K video"},
      {id:"onesad", name:"Xbox One S All-Digital",       year:2019,region:"Global",type:"home",    note:"Sin lector de discos"},
      {id:"onex",   name:"Xbox One X",                   year:2017,region:"Global",type:"home",    note:"4K/60fps · Project Scorpio"},
      {id:"onehl5", name:"Xbox One S Halo 5 Bundle",     year:2015,region:"Global",type:"home",    note:"Ed. Limitada blanca",special:true},
    ]},
    { name:"Xbox Series", variants:[
      {id:"serx",   name:"Xbox Series X",                year:2020,region:"Global",type:"home",    note:"12 TFLOPS · SSD NVMe 1TB"},
      {id:"sers",   name:"Xbox Series S White",          year:2020,region:"Global",type:"home",    note:"1440p · SSD 512GB · Sin lector"},
      {id:"sercb",  name:"Xbox Series X Carbon Black",   year:2022,region:"Global",type:"home",    note:"Ed. Limitada 1TB",special:true},
      {id:"serhl",  name:"Xbox Series X Halo Infinite",  year:2021,region:"Global",type:"home",    note:"Ed. Limitada Halo",special:true},
      {id:"sersbl", name:"Xbox Series S Carbon Black",   year:2023,region:"Global",type:"home",    note:"1TB negro"},
    ]},
  ]},
  { id:"sega", name:"Sega", color:"#1a47f0", systems:[
    { name:"SG-1000", variants:[
      {id:"sg1jp",  name:"SG-1000 (JP)",                 year:1983,region:"JP",    type:"home",    note:"Mismo lanzamiento que Famicom"},
      {id:"sg12",   name:"SG-1000 II",                   year:1984,region:"JP",    type:"home",    note:"Joysticks desmontables"},
    ]},
    { name:"Master System", variants:[
      {id:"ms3jp",  name:"Sega Mark III (JP)",            year:1985,region:"JP",    type:"home",    note:"Nombre japonés"},
      {id:"msna",   name:"Master System (NA)",            year:1986,region:"NA",    type:"home",    note:""},
      {id:"ms2eu",  name:"Master System II (EU/BR)",      year:1990,region:"EU/BR", type:"home",    note:"Popular en Brasil"},
    ]},
    { name:"Mega Drive / Genesis", variants:[
      {id:"mdjp",   name:"Mega Drive (JP)",               year:1988,region:"JP",    type:"home",    note:"16-bit"},
      {id:"mdna",   name:"Genesis Model 1 (NA)",          year:1989,region:"NA",    type:"home",    note:"Audio al frente"},
      {id:"mdeu",   name:"Mega Drive Model 1 (EU)",       year:1990,region:"EU",    type:"home",    note:""},
      {id:"md2",    name:"Mega Drive / Genesis Model 2",  year:1993,region:"Global",type:"home",    note:"Rediseño más pequeño"},
      {id:"mdnom",  name:"Sega Nomad",                    year:1995,region:"NA",    type:"handheld",note:"Mega Drive portátil · Solo NA",special:true},
    ]},
    { name:"Mega-CD / Sega CD", variants:[
      {id:"mcd1jp", name:"Mega-CD (JP)",                  year:1991,region:"JP",    type:"addon",   note:"Add-on para Mega Drive"},
      {id:"mcd1na", name:"Sega CD (NA)",                  year:1992,region:"NA",    type:"addon",   note:""},
      {id:"mcd2",   name:"Mega-CD 2 / Sega CD 2",        year:1993,region:"Global",type:"addon",   note:"Rediseño compacto"},
    ]},
    { name:"32X", variants:[
      {id:"32xna",  name:"32X (NA)",                      year:1994,region:"NA",    type:"addon",   note:"Add-on 32-bit para Mega Drive"},
      {id:"32xeu",  name:"32X (EU)",                      year:1995,region:"EU",    type:"addon",   note:""},
    ]},
    { name:"Saturn", variants:[
      {id:"satjp",  name:"Saturn Oval Buttons (JP)",      year:1994,region:"JP",    type:"home",    note:"Botones redondos originales"},
      {id:"satna",  name:"Saturn (NA)",                   year:1995,region:"NA",    type:"home",    note:""},
      {id:"sateu",  name:"Saturn (EU)",                   year:1995,region:"EU",    type:"home",    note:""},
      {id:"sat2",   name:"Saturn Model 2",                year:1996,region:"Global",type:"home",    note:"Botones ovalados"},
      {id:"satnts", name:"Saturn NiGHTS Bundle",          year:1996,region:"NA",    type:"home",    note:"Ed. Limitada con NiGHTS",special:true},
    ]},
    { name:"Dreamcast", variants:[
      {id:"dcjp",   name:"Dreamcast HKT-3000 (JP)",       year:1998,region:"JP",    type:"home",    note:"GD-ROM"},
      {id:"dcna",   name:"Dreamcast (NA)",                year:1999,region:"NA",    type:"home",    note:""},
      {id:"dceu",   name:"Dreamcast (EU)",                year:1999,region:"EU",    type:"home",    note:""},
      {id:"dclim",  name:"Dreamcast Sega Sports Ed.",     year:2001,region:"NA",    type:"home",    note:"Ed. Limitada final",special:true},
    ]},
    { name:"Game Gear", variants:[
      {id:"ggjp",   name:"Game Gear (JP)",                year:1990,region:"JP",    type:"handheld",note:"Full color · 8-bit"},
      {id:"ggna",   name:"Game Gear (NA/EU)",             year:1991,region:"NA/EU", type:"handheld",note:""},
      {id:"ggpl",   name:"Game Gear Plaid Edition",       year:1993,region:"NA",    type:"handheld",note:"Ed. Limitada",special:true},
    ]},
  ]},
  { id:"atari", name:"Atari", color:"#e07000", systems:[
    { name:"Atari 2600", variants:[
      {id:"a26hvy", name:"Atari 2600 Heavy Sixer",        year:1977,region:"NA",    type:"home",    note:"Primer modelo · 6 switches"},
      {id:"a26lt",  name:"Atari 2600 Light Sixer",        year:1978,region:"NA",    type:"home",    note:"Versión más ligera"},
      {id:"a26jr",  name:"Atari 2600 Jr.",                year:1986,region:"NA/EU", type:"home",    note:"Rediseño compacto"},
    ]},
    { name:"Atari 5200", variants:[
      {id:"a524p",  name:"Atari 5200 4-Port",             year:1982,region:"NA",    type:"home",    note:"4 puertos de control"},
      {id:"a522p",  name:"Atari 5200 2-Port",             year:1983,region:"NA",    type:"home",    note:"Rediseño simplificado"},
    ]},
    { name:"Atari 7800", variants:[
      {id:"a78na",  name:"Atari 7800 (NA)",               year:1986,region:"NA",    type:"home",    note:"BC con Atari 2600"},
      {id:"a78eu",  name:"Atari 7800 (EU)",               year:1987,region:"EU",    type:"home",    note:""},
    ]},
    { name:"Atari Lynx", variants:[
      {id:"lnx1",   name:"Atari Lynx I",                  year:1989,region:"NA",    type:"handheld",note:"Primer modelo"},
      {id:"lnx2",   name:"Atari Lynx II",                 year:1991,region:"NA/EU", type:"handheld",note:"Rediseño más ergonómico"},
    ]},
    { name:"Atari Jaguar", variants:[
      {id:"jagna",  name:"Atari Jaguar",                   year:1993,region:"NA",    type:"home",    note:"64-bit (marketing)"},
      {id:"jagcd",  name:"Atari Jaguar CD",               year:1995,region:"NA",    type:"addon",   note:"Add-on CD"},
    ]},
  ]},
  { id:"nec", name:"NEC", color:"#cc1111", systems:[
    { name:"PC Engine / TurboGrafx-16", variants:[
      {id:"pcejp",  name:"PC Engine HES-001 (JP)",        year:1987,region:"JP",    type:"home",    note:"Modelo japonés original"},
      {id:"tg16",   name:"TurboGrafx-16 (NA)",            year:1989,region:"NA",    type:"home",    note:"Nombre norteamericano"},
      {id:"pcecg",  name:"PC Engine CoreGrafx",           year:1989,region:"JP",    type:"home",    note:"Sin sintonizador RF"},
      {id:"pcegt",  name:"PC Engine GT / TurboExpress",   year:1990,region:"JP/NA", type:"handheld",note:"PC Engine portátil",special:true},
      {id:"pceduo", name:"PC Engine Duo",                 year:1991,region:"JP",    type:"home",    note:"Todo en uno · CD integrado"},
      {id:"pcedr",  name:"PC Engine Duo-R",               year:1993,region:"JP",    type:"home",    note:"Rediseño del Duo"},
    ]},
    { name:"SuperGrafx", variants:[
      {id:"sgx",    name:"SuperGrafx NEC PI-TG04",        year:1989,region:"JP",    type:"home",    note:"Más potente · 5 exclusivos",special:true},
    ]},
    { name:"PC-FX", variants:[
      {id:"pcfx",   name:"PC-FX (JP)",                    year:1994,region:"JP",    type:"home",    note:"32-bit · Solo Japón"},
    ]},
  ]},
  { id:"snk", name:"SNK", color:"#c9960c", systems:[
    { name:"Neo Geo AES / CD", variants:[
      {id:"aesjp",  name:"Neo Geo AES (JP)",              year:1990,region:"JP",    type:"home",    note:"Arcade en casa"},
      {id:"aesna",  name:"Neo Geo Gold (NA)",             year:1991,region:"NA",    type:"home",    note:""},
      {id:"ngcd",   name:"Neo Geo CD",                    year:1994,region:"JP",    type:"home",    note:"Versión CD sin cartucho"},
      {id:"ngcdz",  name:"Neo Geo CDZ",                   year:1995,region:"JP",    type:"home",    note:"CD carga más rápida"},
    ]},
    { name:"Neo Geo Pocket / Color", variants:[
      {id:"ngp",    name:"Neo Geo Pocket (B/W)",          year:1998,region:"JP",    type:"handheld",note:"Primera versión monocromo"},
      {id:"ngpctl", name:"Neo Geo Pocket Color Teal",     year:1999,region:"Global",type:"handheld",note:"Full color"},
      {id:"ngpcrd", name:"Neo Geo Pocket Color Red",      year:1999,region:"Global",type:"handheld",note:""},
      {id:"ngpcpl", name:"Neo Geo Pocket Color Platinum", year:1999,region:"Global",type:"handheld",note:"",special:true},
    ]},
    { name:"Neo Geo Mini", variants:[
      {id:"ngmint", name:"Neo Geo Mini International",    year:2018,region:"Global",type:"mini",    note:"40 juegos incluidos",mini:true,special:true},
      {id:"ngmjp",  name:"Neo Geo Mini Japan Ed.",        year:2018,region:"JP",    type:"mini",    note:"Diseño japonés diferente",mini:true,special:true},
    ]},
  ]},
  { id:"bandai", name:"Bandai", color:"#d63384", systems:[
    { name:"WonderSwan / Color / SwanCrystal", variants:[
      {id:"wswh",   name:"WonderSwan White",              year:1999,region:"JP",    type:"handheld",note:"Solo Japón · Pila AA"},
      {id:"wscl",   name:"WonderSwan Crystal",           year:1999,region:"JP",    type:"handheld",note:"Translúcida"},
      {id:"wscbl",  name:"WonderSwan Color Blue",        year:2000,region:"JP",    type:"handheld",note:"Pantalla color TFT"},
      {id:"wsscr",  name:"SwanCrystal",                  year:2002,region:"JP",    type:"handheld",note:"Pantalla TFT superior"},
    ]},
  ]},
  { id:"retro", color:"#7c3aed", systems:[
    { name:"Clásicas (1972–1983)", variants:[
      {id:"ody1",   name:"Magnavox Odyssey",              year:1972,region:"NA",    type:"home",    note:"Primera consola doméstica",special:true},
      {id:"chf",    name:"Fairchild Channel F",           year:1976,region:"NA",    type:"home",    note:"Primeras ROMs intercambiables",special:true},
      {id:"ody2",   name:"Magnavox Odyssey 2",            year:1978,region:"NA",    type:"home",    note:""},
      {id:"intv",   name:"Intellivision",                 year:1979,region:"NA",    type:"home",    note:"Rival de Atari 2600"},
      {id:"bly",    name:"Bally Astrocade",               year:1977,region:"NA",    type:"home",    note:""},
      {id:"colv",   name:"ColecoVision",                  year:1982,region:"NA",    type:"home",    note:"Adaptador para juegos 2600"},
      {id:"vec",    name:"Vectrex GCE",                   year:1982,region:"NA/EU", type:"home",    note:"Pantalla vectorial integrada",special:true},
    ]},
    { name:"Era CD-ROM (1991–1996)", variants:[
      {id:"cdtv",   name:"Commodore CDTV",                year:1991,region:"EU/NA", type:"home",    note:"Amiga en formato CD",special:true},
      {id:"cdi",    name:"Philips CD-i",                  year:1991,region:"EU/NA", type:"home",    note:"Juegos Zelda/Mario tristemente célebres"},
      {id:"cd32",   name:"Amiga CD32",                    year:1993,region:"EU",    type:"home",    note:"Primera consola 32-bit en Europa",special:true},
      {id:"3dopn",  name:"3DO (Panasonic FZ-1)",          year:1993,region:"NA/JP", type:"home",    note:"$699 en lanzamiento · Muy caro",special:true},
    ]},
    { name:"Portátiles y Modernas", variants:[
      {id:"ngag",   name:"Nokia N-Gage",                  year:2003,region:"Global",type:"handheld",note:"Teléfono + consola · forma de taco"},
      {id:"gizm",   name:"Gizmondo",                      year:2005,region:"EU/NA", type:"handheld",note:"Uno de los peores lanzamientos"},
      {id:"ouya",   name:"Ouya",                          year:2013,region:"Global",type:"home",    note:"Android · Kickstarter"},
      {id:"sdlcd",  name:"Steam Deck LCD",                year:2022,region:"Global",type:"handheld",note:"PC portátil con SteamOS"},
      {id:"sdoled", name:"Steam Deck OLED",               year:2023,region:"Global",type:"handheld",note:"Pantalla OLED mejorada",special:true},
      {id:"playd",  name:"Playdate",                      year:2022,region:"Global",type:"handheld",note:"Portátil indie con manivela",special:true},
    ]},
  ]},
];

// ═══════════════════════════════════════════════════════
// DATOS DE JUEGOS (PS3 como demo)
// ═══════════════════════════════════════════════════════
const GAMES_INIT = [
  {id:1, t:"Uncharted 2: Among Thieves",y:2009,g:"Acción",         phys:true, digi:true, sp:true, owned:true, price:"$25",condition:"sealed", console:"PlayStation 3"},
  {id:2, t:"The Last of Us",           y:2013,g:"Acción/Aventura", phys:true, digi:true, sp:true, owned:false,price:"$18",condition:null,      console:"PlayStation 3"},
  {id:3, t:"Red Dead Redemption",      y:2010,g:"Acción/Aventura", phys:true, digi:true, sp:false,owned:true, price:"$30",condition:"used",     console:"PlayStation 3"},
  {id:4, t:"Gran Turismo 5",           y:2010,g:"Carreras",        phys:true, digi:false,sp:true, owned:true, price:"$15",condition:"damaged",  console:"PlayStation 3"},
  {id:5, t:"God of War III",           y:2010,g:"Acción",          phys:true, digi:true, sp:true, owned:false,price:"$20",condition:null,       console:"PlayStation 3"},
  {id:6, t:"LittleBigPlanet",          y:2008,g:"Plataformas",     phys:true, digi:true, sp:true, owned:true, price:"$12",condition:"used",     console:"PlayStation 3"},
  {id:7, t:"Metal Gear Solid 4",       y:2008,g:"Sigilo",          phys:true, digi:true, sp:true, owned:true, price:"$35",condition:"sealed",   console:"PlayStation 3"},
  {id:8, t:"Batman: Arkham City",      y:2011,g:"Acción",          phys:true, digi:true, sp:true, owned:false,price:"$10",condition:null,       console:"PlayStation 3"},
  {id:9, t:"Demon's Souls",            y:2009,g:"RPG/Acción",      phys:true, digi:false,sp:true, owned:true, price:"$45",condition:"sealed",   console:"PlayStation 3"},
  {id:10,t:"Heavy Rain",               y:2010,g:"Aventura",        phys:true, digi:true, sp:false,owned:false,price:"$15",condition:null,       console:"PlayStation 3"},
  {id:11,t:"Resistance: Fall of Man",  y:2006,g:"FPS",             phys:true, digi:true, sp:false,owned:true, price:"$8", condition:"used",     console:"PlayStation 3"},
  {id:12,t:"Killzone 2",               y:2009,g:"FPS",             phys:true, digi:true, sp:true, owned:false,price:"$10",condition:null,       console:"PlayStation 3"},
  {id:13,t:"inFamous",                 y:2009,g:"Acción/Aventura", phys:true, digi:true, sp:false,owned:true, price:"$12",condition:"used",     console:"PlayStation 3"},
  {id:14,t:"BioShock",                 y:2008,g:"FPS/RPG",         phys:true, digi:true, sp:true, owned:false,price:"$14",condition:null,       console:"PlayStation 3"},
  {id:15,t:"Valkyria Chronicles",      y:2008,g:"Estrategia/RPG",  phys:true, digi:false,sp:false,owned:true, price:"$22",condition:null,       console:"PlayStation 3"},
];


// ═══════════════════════════════════════════════════════
// FUENTES RSS — sitios de noticias gaming
// ═══════════════════════════════════════════════════════
const RSS_FEEDS=[
  {name:"IGN",       url:"https://feeds.ign.com/ign/all",               platform:null},
  {name:"Polygon",   url:"https://www.polygon.com/rss/index.xml",       platform:null},
  {name:"GamesRadar",url:"https://www.gamesradar.com/rss/",             platform:null},
  {name:"Eurogamer", url:"https://www.eurogamer.net/?format=rss",       platform:null},
  {name:"VGC",       url:"https://www.videogameschronicle.com/feed/",   platform:null},
  {name:"Kotaku",    url:"https://kotaku.com/rss",                      platform:null},
  {name:"RPS",       url:"https://www.rockpapershotgun.com/feed",       platform:"PC"},
];

// ═══════════════════════════════════════════════════════
// RAWG — IDs de plataformas y función de búsqueda
// ═══════════════════════════════════════════════════════
const RAWG_IDS={
  "NES / Famicom":49,"Super Nintendo":79,"Nintendo 64":83,"GameCube":105,
  "Wii":11,"Wii U":10,"Switch":7,"Virtual Boy":null,
  "Game Boy":26,"Game Boy Color":43,"Game Boy Advance":24,
  "Nintendo DS":9,"Nintendo DSi":9,"Nintendo 3DS":8,"New Nintendo 3DS":8,
  "PlayStation 1":27,"PlayStation 2":15,"PlayStation 3":16,
  "PlayStation 4":18,"PlayStation 5":187,"PSP":17,"PS Vita":19,
  "Xbox":80,"Xbox 360":14,"Xbox One":1,"Xbox Series":186,
  "Mega Drive / Genesis":167,"Saturn":107,"Dreamcast":106,
  "Game Gear":166,"SG-1000":null,"Master System":167,"Mega-CD":null,"32X":null,"Sega Pico":null,
  "Atari 2600":23,"Atari 5200":23,"Atari 7800":23,"Atari Lynx":62,"Atari Jaguar":64,"Atari Jaguar CD":64,
  "Neo Geo AES":12,"Neo Geo CD":12,"Neo Geo Pocket":null,"Neo Geo Pocket Color":null,
  "PC Engine / TurboGrafx-16":null,"TurboGrafx-CD":null,"SuperGrafx":null,"PC-FX":null,
  "WonderSwan":null,"WonderSwan Color":null,"SwanCrystal":null,
  "Steam Deck":4,"Ouya":null,"N-Gage":null,
};


// ── Fallback: Claude genera el catálogo cuando RAWG no está disponible ──
async function fetchGamesFromClaude(platformName, page, search){
  const pageInfo = search ? `matching "${search}"` : `page ${page} (most acclaimed, sort by score)`;
  const raw = await callClaude(
    `List exactly 20 ${platformName} games ${pageInfo}.
Return ONLY a valid JSON array — no markdown, no explanation:
[{"id":UNIQUE_INT,"name":"Exact Game Title","released":"YYYY-MM-DD","rating":FLOAT_0_TO_5,"metacritic":INT_0_TO_100,"genres":[{"name":"Genre"}],"background_image":null}]
Rules: unique sequential IDs starting at ${(page-1)*20+1}, real game titles only, accurate release dates and scores.`,
    "You respond ONLY with valid JSON array. No markdown fences, no text outside the array.",
    false
  );
  const results = extractJSON(raw);
  // Ensure IDs don't clash with RAWG IDs — offset by a large platform-based number
  const offset = platformName.split("").reduce((a,c)=>a+c.charCodeAt(0),0) * 10000;
  return {
    count: 200, // Estimate
    results: results.map((g,i)=>({...g, id: offset + (page-1)*20 + i + 1})),
  };
}

function mcColor(mc){if(!mc)return"#555";if(mc>=75)return"#27ae60";if(mc>=50)return"#e67e22";return"#c0392b";}

async function fetchRAWGGames(platformId,page=1,search="",apiKey){
  const params=new URLSearchParams({
    key:apiKey,platforms:platformId,page_size:20,page,
    ordering:search?"-relevance":"-metacritic",
    ...(search?{search,search_exact:false}:{}),
  });
  const res=await fetch(`https://api.rawg.io/api/games?${params}`,{signal:AbortSignal.timeout(12000)});
  if(!res.ok){const err=await res.json().catch(()=>({}));throw new Error(err.error||"RAWG "+res.status);}
  return res.json();
}

const PLAT_C={PlayStation:{text:"#93c5fd",bg:"rgba(96,165,250,0.13)"},Xbox:{text:"#86efac",bg:"rgba(134,239,172,0.13)"},PC:{text:"#fdba74",bg:"rgba(253,186,116,0.13)"},Nintendo:{text:"#fca5a5",bg:"rgba(252,165,165,0.13)"},Mobile:{text:"#a78bfa",bg:"rgba(167,139,250,0.13)"},General:{text:"#f0abfc",bg:"rgba(240,171,252,0.13)"}};
const COND_CFG={sealed:{color:"#4ade80",emoji:"🟢"},used:{color:"#fbbf24",emoji:"🟡"},damaged:{color:"#f87171",emoji:"🔴"}};
const REG_C={JP:"#f87171",NA:"#60a5fa",EU:"#4ade80",AU:"#fbbf24",KR:"#34d399",BR:"#fb923c",Global:"#c4b5fd","JP/NA":"#f472b6","NA/EU":"#818cf8","EU/BR":"#fb923c","JP/EU":"#e879f9","JP/AU":"#34d399","NA/JP":"#60a5fa","EU/NA":"#818cf8"};
const TYPE_EMOJI={home:"📺",handheld:"📱",hybrid:"🎮",mini:"🕹️",addon:"🔧"};

function buildTheme(h){return{"--bg":`hsl(${h},17%,7%)`,"--s1":`hsl(${h},19%,11%)`,"--s2":`hsl(${h},21%,16%)`,"--ac":`hsl(${h},80%,63%)`,"--acd":`hsl(${h},64%,43%)`,"--acg":`hsla(${h},80%,63%,0.13)`,"--tx":`hsl(${h},8%,95%)`,"--tm":`hsl(${h},8%,52%)`,"--bd":`hsl(${h},22%,18%)`,"--bda":`hsl(${h},54%,30%)`};}

function extractJSON(t){let m=t.match(/\[[\s\S]*\]/);if(m){try{return JSON.parse(m[0]);}catch{}}m=t.match(/\{[\s\S]*\}/);if(m){try{return JSON.parse(m[0]);}catch{}}throw new Error("No JSON");}
async function callClaude(prompt,sys="",search=false){const b={model:"claude-sonnet-4-20250514",max_tokens:1000,messages:[{role:"user",content:prompt}]};if(sys)b.system=sys;if(search)b.tools=[{type:"web_search_20250305",name:"web_search"}];const r=await fetch("/api/claude",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(b)});const d=await r.json();return d.content.filter(x=>x.type==="text").map(x=>x.text).join("");}
// ── Claude fallback (historical search or RSS failure) ─────────────
async function fetchNewsFromClaude(lang,dateFrom,dateTo){
  const ln=lang==="es"?"Write ALL in Spanish (Latin American).":"Write ALL in English.";
  const dateQ=dateFrom&&dateTo
    ?`Find gaming/video game news published between ${dateFrom} and ${dateTo}. Return up to 10 results.`
    :"Search for the 5 most important gaming/video game news from today or the last 24 hours.";
  const raw=await callClaude(
    `${dateQ} ${ln}\nReturn ONLY a JSON array:\n[{"id":1,"platform":"PlayStation|Xbox|Nintendo|PC|Mobile|General","date":"YYYY-MM-DD","time":"Xh ago","title":"...","desc":"Two sentences.","url":"https://..."}]`,
    "You respond ONLY with valid JSON. No markdown fences.",true);
  return extractJSON(raw);
}

// ── RSS helpers ─────────────────────────────────────────────────────
function stripHtml(html){
  return html.replace(/<[^>]*>/g,"").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&apos;/g,"'").replace(/&quot;/g,'"').replace(/&#?\w+;/g," ").replace(/\s+/g," ").trim();
}
function detectRSSPlatform(title,desc,def){
  if(def)return def;
  const tx=(title+" "+desc).toLowerCase();
  if(/\b(ps5|ps4|ps3|playstation|psvr|sony gaming)\b/.test(tx))return"PlayStation";
  if(/\b(xbox|series x|series s|game pass|gamepass|microsoft gaming)\b/.test(tx))return"Xbox";
  if(/\b(nintendo|switch|mario|zelda|pokemon|kirby|metroid|splatoon)\b/.test(tx))return"Nintendo";
  if(/\b(steam|pc game|pc gaming|windows game|directx|nvidia|rtx|amd gpu)\b/.test(tx))return"PC";
  if(/\b(mobile game|ios game|android game|apple arcade)\b/.test(tx))return"Mobile";
  return"General";
}
function parsePubDate(pubDate){
  if(!pubDate)return{date:"",time:""};
  try{
    const d=new Date(pubDate);
    const date=d.toISOString().split("T")[0];
    const diff=Date.now()-d.getTime();
    const h=Math.floor(diff/3600000);
    const time=h<1?"<1h":h<24?h+"h":Math.floor(h/24)+"d";
    return{date,time};
  }catch{return{date:"",time:""};}
}
async function fetchSingleFeed(feed){
  const apiUrl=`https://api.rss2json.com/v1/api.json?count=15&rss_url=${encodeURIComponent(feed.url)}`;
  const res=await fetch(apiUrl,{signal:AbortSignal.timeout(10000)});
  if(!res.ok)throw new Error("HTTP "+res.status);
  const data=await res.json();
  if(data.status!=="ok")throw new Error("RSS "+data.message);
  return data.items.map(item=>{
    const{date,time}=parsePubDate(item.pubDate);
    const desc=stripHtml(item.description||item.content||"").slice(0,260);
    const img=item.thumbnail||(item.enclosure?.url?.match(/\.(jpg|jpeg|png|webp)/i)?item.enclosure.url:null);
    return{
      id:item.guid||item.link,
      platform:detectRSSPlatform(item.title||"",item.description||"",feed.platform),
      date,time,
      title:(item.title||"").trim(),
      desc,
      url:item.link||"",
      image:img,
      source:feed.name,
    };
  }).filter(it=>it.title);
}
async function fetchRSSNews(){
  const results=await Promise.allSettled(RSS_FEEDS.map(f=>fetchSingleFeed(f)));
  let items=[];let ok=0;
  for(const r of results){if(r.status==="fulfilled"&&r.value.length>0){items.push(...r.value);ok++;}}
  if(ok===0)throw new Error("All RSS feeds failed");
  // Deduplicate by title
  const seen=new Set();
  items=items.filter(it=>{
    const k=it.title.toLowerCase().replace(/[^a-z0-9]/g,"").slice(0,35);
    if(seen.has(k))return false;seen.add(k);return true;
  });
  // Sort newest first
  items.sort((a,b)=>{if(!a.date)return 1;if(!b.date)return -1;return b.date.localeCompare(a.date);});
  return items;
}
async function fetchCovers(games){const list=games.map(g=>`${g.id}: ${g.t} (PS3)`).join("\n");const raw=await callClaude(`Search Wikipedia box art for these PS3 games. Return Wikimedia Commons direct image URLs.\nGames:\n${list}\nReturn ONLY JSON: {"1":"https://...","2":"...",...}\nUse null if not found.`,"You respond ONLY with valid JSON.",true);return extractJSON(raw);}

// ─── UI BASE ───────────────────────────────────────────
function Tag({label,textC,bg}){return <span style={{background:bg,color:textC,border:`1px solid ${textC}44`,borderRadius:4,padding:"1px 6px",fontSize:10,fontWeight:700,whiteSpace:"nowrap"}}>{label}</span>;}

function HuePicker({hue,onChange,label}){
  const bar=useRef(null),drag=useRef(false);
  const calc=e=>{const r=bar.current.getBoundingClientRect();onChange(Math.round(Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*359));};
  const down=e=>{drag.current=true;calc(e);const mv=ev=>drag.current&&calc(ev);const up=()=>{drag.current=false;window.removeEventListener("mousemove",mv);window.removeEventListener("mouseup",up);};window.addEventListener("mousemove",mv);window.addEventListener("mouseup",up);};
  return(<div style={{display:"flex",alignItems:"center",gap:8}}><span style={{fontSize:11,color:"var(--tm)",fontWeight:600,userSelect:"none"}}>{label}</span><div ref={bar} onMouseDown={down} style={{width:80,height:14,borderRadius:7,cursor:"crosshair",position:"relative",background:"linear-gradient(to right,hsl(0,80%,58%),hsl(60,80%,58%),hsl(120,80%,58%),hsl(180,80%,58%),hsl(240,80%,58%),hsl(300,80%,58%),hsl(359,80%,58%))",border:"1px solid rgba(255,255,255,0.12)",userSelect:"none",flexShrink:0}}><div style={{position:"absolute",top:"50%",left:`${(hue/359)*100}%`,transform:"translate(-50%,-50%)",width:20,height:20,borderRadius:"50%",background:`hsl(${hue},80%,63%)`,border:"2.5px solid #fff",boxShadow:"0 2px 8px rgba(0,0,0,0.5)",pointerEvents:"none"}}/></div></div>);
}

function PS3Box({title}){const hue=[...title].reduce((a,c)=>a+c.charCodeAt(0),0)%360;return(<div style={{width:"100%",aspectRatio:"3/4",borderRadius:6,overflow:"hidden",background:`linear-gradient(135deg,hsl(${hue},40%,14%),hsl(${hue},55%,8%))`,display:"flex",flexDirection:"column"}}><div style={{height:20,flexShrink:0,background:"linear-gradient(90deg,#003087,#0070d1)",display:"flex",alignItems:"center",paddingLeft:7}}><span style={{fontSize:8,fontWeight:800,color:"rgba(255,255,255,0.9)",letterSpacing:"0.07em"}}>PlayStation®3</span></div><div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",padding:"6px"}}><span style={{fontSize:10,fontWeight:700,color:`hsl(${hue},70%,78%)`,textAlign:"center",lineHeight:1.3}}>{title}</span></div></div>);}

function CoverImg({src,title}){
  const[err,setErr]=useState(false);
  useEffect(()=>{setErr(false);},[src]);
  if(!src||err) return (<PS3Box title={title}/>);
  return (<img src={src} alt={title} onError={()=>setErr(true)} style={{width:"100%",aspectRatio:"3/4",objectFit:"cover",borderRadius:6,display:"block"}}/>);
}

// Placeholder visual para hardware (portrait, igual que juegos)
function HWBox({v,bc}){
  const rc=REG_C[v.region]||"#a1a1aa";
  const em=TYPE_EMOJI[v.type]||"📦";
  return(
    <div style={{width:"100%",aspectRatio:"3/4",borderRadius:6,overflow:"hidden",display:"flex",flexDirection:"column",background:`linear-gradient(145deg,${bc}1a,${bc}08)`,border:`1px solid ${bc}28`,position:"relative"}}>
      {v.special&&<div style={{position:"absolute",top:5,right:5,fontSize:13,lineHeight:1}}>⭐</div>}
      {v.mini&&<div style={{position:"absolute",top:5,left:5,background:bc,color:"#fff",fontSize:8,fontWeight:800,padding:"1px 5px",borderRadius:3}}>MINI</div>}
      <div style={{padding:"5px 7px",background:`${bc}20`,flexShrink:0}}><span style={{fontSize:8,fontWeight:800,color:rc,letterSpacing:"0.05em"}}>{v.region}</span></div>
      <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:6,padding:"6px"}}>
        <span style={{fontSize:30}}>{em}</span>
        <div style={{height:1,width:28,background:`${bc}40`}}/>
        <span style={{fontSize:11,fontWeight:800,color:bc}}>{v.year}</span>
      </div>
    </div>
  );
}


// ─── SKELETON CARD ─────────────────────────────────────
function SkeletonCard(){
  return(
    <div style={{background:"var(--bg)",border:"1px solid var(--bd)",borderRadius:10,overflow:"hidden"}}>
      <div style={{aspectRatio:"3/4",position:"relative",overflow:"hidden",background:"linear-gradient(90deg,var(--s2) 25%,var(--bd) 50%,var(--s2) 75%)",backgroundSize:"200% 100%",animation:"shimmer 1.6s ease-in-out infinite"}}/>
      <div style={{padding:"8px 10px 10px",display:"flex",flexDirection:"column",gap:8}}>
        <div style={{height:12,width:"78%",background:"linear-gradient(90deg,var(--s2) 25%,var(--bd) 50%,var(--s2) 75%)",backgroundSize:"200% 100%",animation:"shimmer 1.6s ease-in-out infinite",borderRadius:4}}/>
        <div style={{height:10,width:"50%",background:"linear-gradient(90deg,var(--s2) 25%,var(--bd) 50%,var(--s2) 75%)",backgroundSize:"200% 100%",animation:"shimmer 1.6s ease-in-out infinite",borderRadius:4}}/>
        <div style={{height:30,borderRadius:6,marginTop:4,background:"linear-gradient(90deg,var(--s2) 25%,var(--bd) 50%,var(--s2) 75%)",backgroundSize:"200% 100%",animation:"shimmer 1.6s ease-in-out infinite"}}/>
      </div>
    </div>
  );
}

// ─── TOAST NOTIFICATION ────────────────────────────────
function Toast({msg,type="success"}){
  if(!msg)return null;
  const bg=type==="error"?"#f87171":type==="info"?"var(--ac)":"#4ade80";
  return(
    <div style={{
      position:"fixed",bottom:24,right:24,zIndex:9999,
      background:bg,color:"#111",borderRadius:12,
      padding:"12px 20px",fontSize:13,fontWeight:700,
      boxShadow:"0 6px 28px rgba(0,0,0,0.45)",
      display:"flex",alignItems:"center",gap:8,
      maxWidth:280,userSelect:"none",
    }}>
      {type==="success"?"✓":type==="error"?"✗":"ℹ"} {msg}
    </div>
  );
}

// ─── GAME CARD ─────────────────────────────────────────
function GameCard({game,cover,customPhoto,wanted,onToggle,onPhotoUpload,onCond,onToggleWanted,t}){
  const fileRef=useRef(null);
  const[hov,setHov]=useState(false);
  const doFile=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=ev=>onPhotoUpload(game.id,ev.target.result);r.readAsDataURL(f);e.target.value=null;};
  return(
    <div style={{background:"var(--bg)",border:`1px solid ${wanted?"#fbbf2455":"var(--bd)"}`,borderRadius:10,overflow:"hidden",display:"flex",flexDirection:"column",opacity:game.owned?1:0.6,transition:"box-shadow 0.2s",boxShadow:hov?"0 10px 28px rgba(0,0,0,0.4)":"none"}}>
      <div style={{position:"relative",padding:"8px 8px 4px",cursor:"pointer"}} onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)} onClick={()=>fileRef.current?.click()}>
        <CoverImg src={customPhoto||cover} title={game.t}/>
        {!game.owned&&<div style={{position:"absolute",inset:0,background:"rgba(0,0,0,0.5)",display:"flex",alignItems:"center",justifyContent:"center",borderRadius:6,margin:"8px 8px 4px"}}><span style={{fontSize:24}}>🔒</span></div>}
        {hov&&<div style={{position:"absolute",inset:0,background:"rgba(0,0,0,0.6)",pointerEvents:"none",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",borderRadius:6,margin:"8px 8px 4px",gap:4}}><span style={{fontSize:22}}>📷</span><span style={{fontSize:9,fontWeight:700,color:"#fff"}}>{t.cond.uploadHint}</span></div>}
        <button onClick={e=>{e.stopPropagation();onToggleWanted(game.id);}} title={wanted?"Quitar de wishlist":"Agregar a wishlist"} key={`star-${game.id}-${wanted}`} style={{...(wanted?{animation:"starPop 0.4s ease"}:{})}} style={{position:"absolute",top:12,right:12,background:wanted?"#fbbf2422":"rgba(0,0,0,0.45)",border:`1px solid ${wanted?"#fbbf24":"rgba(255,255,255,0.25)"}`,color:wanted?"#fbbf24":"rgba(255,255,255,0.8)",borderRadius:6,padding:"2px 7px",fontSize:14,cursor:"pointer",fontFamily:"inherit",lineHeight:1,zIndex:3}}>
          {wanted?"★":"☆"}
        </button>
      </div>
      <input ref={fileRef} type="file" accept="image/*" onChange={doFile} style={{display:"none"}}/>
      <div style={{padding:"6px 10px 10px",flex:1,display:"flex",flexDirection:"column",gap:5}}>
        <div style={{fontSize:12,fontWeight:700,lineHeight:1.3}}>{game.t}</div>
        <div style={{fontSize:10,color:"var(--tm)"}}>{game.y} · {game.g}</div>
        <div style={{display:"flex",gap:3,flexWrap:"wrap"}}>
          {game.phys&&<Tag label={t.col.tPhys} textC="#93c5fd" bg="rgba(96,165,250,0.13)"/>}
          {game.digi&&<Tag label={t.col.tDigi} textC="#c4b5fd" bg="rgba(196,181,253,0.13)"/>}
          {game.sp&&<Tag label={t.col.tSp} textC="#fde047" bg="rgba(253,224,71,0.13)"/>}
        </div>
        {game.owned&&<div style={{marginTop:2}}><div style={{fontSize:9,color:"var(--tm)",fontWeight:600,marginBottom:3}}>{t.cond.label}</div><div style={{display:"flex",gap:3}}>{[{k:"sealed",l:t.cond.sealedShort,c:COND_CFG.sealed.color},{k:"used",l:t.cond.usedShort,c:COND_CFG.used.color},{k:"damaged",l:t.cond.damagedShort,c:COND_CFG.damaged.color}].map(x=>{const a=game.condition===x.k;return(<button key={x.k} onClick={()=>onCond(game.id,a?null:x.k)} style={{flex:1,padding:"3px 2px",fontSize:8,fontWeight:800,borderRadius:4,cursor:"pointer",fontFamily:"inherit",background:a?`${x.c}22`:"none",border:`1px solid ${a?x.c:"var(--bd)"}`,color:a?x.c:"var(--tm)"}}>{a?COND_CFG[x.k].emoji:"○"} {x.l}</button>);})}</div></div>}
        <button onClick={()=>onToggle(game.id)} style={{marginTop:"auto",background:game.owned?"rgba(74,222,128,0.12)":"var(--acg)",border:`1px solid ${game.owned?"rgba(74,222,128,0.3)":"var(--bda)"}`,color:game.owned?"#4ade80":"var(--ac)",borderRadius:6,padding:"5px 8px",fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"inherit",width:"100%"}}>{game.owned?t.col.btnHave:t.col.btnAdd}</button>
      </div>
    </div>
  );
}

// ─── HARDWARE CARD ─────────────────────────────────────
function HWCard({v,bc,owned,wanted,onToggleOwned,onToggleWanted,t}){
  const rc=REG_C[v.region]||"#a1a1aa";
  return(
    <div style={{background:"var(--bg)",border:`1px solid ${owned?bc+"66":wanted?"#fbbf24":"var(--bd)"}`,borderRadius:12,overflow:"hidden",display:"flex",flexDirection:"column",opacity:owned?1:0.5,boxShadow:owned?`0 2px 12px ${bc}22`:"0 2px 8px rgba(0,0,0,0.2)",transition:"all 0.2s"}}>
      <div style={{position:"relative"}}>
        <HWBox v={v} bc={bc}/>
        {!owned&&(
          <button onClick={onToggleWanted} title={wanted?"Quitar de wishlist":"Agregar a wishlist"} key={`hwstar-${v.id}-${wanted}`} style={{...(wanted?{animation:"starPop 0.4s ease"}:{})}} style={{position:"absolute",top:6,right:6,background:wanted?"#fbbf2422":"rgba(0,0,0,0.45)",border:`1px solid ${wanted?"#fbbf24":"rgba(255,255,255,0.25)"}`,color:wanted?"#fbbf24":"rgba(255,255,255,0.8)",borderRadius:6,padding:"3px 7px",fontSize:13,cursor:"pointer",fontFamily:"inherit",lineHeight:1,zIndex:2}}>
            {wanted?"★":"☆"}
          </button>
        )}
      </div>
      <div style={{padding:"6px 10px 10px",flex:1,display:"flex",flexDirection:"column",gap:4}}>
        <div style={{fontSize:11,fontWeight:700,lineHeight:1.3}}>{v.name}</div>
        <div style={{display:"flex",gap:4,alignItems:"center",flexWrap:"wrap"}}>
          <span style={{fontSize:9,fontWeight:700,color:rc,background:`${rc}18`,border:`1px solid ${rc}44`,borderRadius:3,padding:"0 5px"}}>{v.region}</span>
          <span style={{fontSize:9,color:"var(--tm)"}}>{v.year}</span>
          {v.mini&&<span style={{fontSize:9,fontWeight:700,color:bc,background:`${bc}18`,border:`1px solid ${bc}44`,borderRadius:3,padding:"0 5px"}}>{t.col.hwMini}</span>}
        </div>
        {v.note&&<div style={{fontSize:9,color:"var(--tm)",lineHeight:1.4}}>{v.note}</div>}
        {v.special&&<span style={{fontSize:9,fontWeight:700,color:"#fde047",background:"rgba(253,224,71,0.12)",border:"1px solid rgba(253,224,71,0.3)",borderRadius:3,padding:"1px 5px",alignSelf:"flex-start"}}>⭐ {t.col.hwSpecial}</span>}
        <button onClick={onToggleOwned} style={{marginTop:"auto",background:owned?`${bc}18`:"none",border:`1px solid ${owned?bc+"66":"var(--bd)"}`,color:owned?bc:"var(--tm)",borderRadius:6,padding:"5px 8px",fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"inherit",width:"100%"}}>
          {owned?t.col.hwOwned:t.col.hwMark}
        </button>
      </div>
    </div>
  );
}


// ─── STATS COMPONENT ───────────────────────────────────
function Stats({games,hwOwned,hwWanted,gameWanted,onExportJSON,onExportCSV,onImportJSON,onReset,savedMsg,t}){
  const importRef=useRef(null);
  const ts=t.stats;

  const owned=games.filter(g=>g.owned);
  const wl=games.filter(g=>!g.owned&&gameWanted[g.id]);
  const colVal=owned.reduce((s,g)=>s+parseFloat((g.price||"$0").replace("$","")||0),0);
  const wlVal=wl.reduce((s,g)=>s+parseFloat((g.price||"$0").replace("$","")||0),0);
  const hwOwnedN=Object.values(hwOwned).filter(Boolean).length;
  const hwWantedN=Object.values(hwWanted).filter(Boolean).length;

  // Brand completion
  const brandStats=GAME_PLATFORMS.map(b=>{
    const names=b.platforms.map(p=>p.name);
    const bg=games.filter(g=>names.includes(g.console));
    const ow=bg.filter(g=>g.owned).length;
    return{name:b.name||(t.retro||"Retro"),color:b.color,total:bg.length,owned:ow,pct:bg.length>0?Math.round(ow/bg.length*100):0};
  }).filter(b=>b.total>0).sort((a,b)=>b.pct-a.pct);

  // Genre breakdown
  const gm={};
  owned.forEach(g=>(g.g||"").split(",").map(s=>s.trim()).filter(Boolean).forEach(gn=>{gm[gn]=(gm[gn]||0)+1;}));
  const topG=Object.entries(gm).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([n,c])=>({n,c}));

  // Condition
  const conds=[
    {l:"🟢 "+t.cond.sealed, v:owned.filter(g=>g.condition==="sealed").length,  c:COND_CFG.sealed.color},
    {l:"🟡 "+t.cond.used,   v:owned.filter(g=>g.condition==="used").length,    c:COND_CFG.used.color},
    {l:"🔴 "+t.cond.damaged,v:owned.filter(g=>g.condition==="damaged").length, c:COND_CFG.damaged.color},
    {l:"○ "+t.cond.none,    v:owned.filter(g=>!g.condition).length,            c:"#555"},
  ].filter(x=>x.v>0);

  // HW by brand
  const hwBrands=HW.map(b=>{
    const total=b.systems.reduce((a,s)=>a+s.variants.length,0);
    const ow=b.systems.reduce((a,s)=>a+s.variants.filter(v=>hwOwned[v.id]).length,0);
    return{name:b.name||(t.retro||"Retro"),color:b.color,total,owned:ow,pct:total>0?Math.round(ow/total*100):0};
  }).filter(b=>b.total>0&&b.owned>0).sort((a,b)=>b.owned-a.owned);

  const Kpi=({icon,n,l,c})=>(
    <div style={{background:`linear-gradient(145deg,var(--s2),var(--bg))`,border:`1px solid ${c}44`,borderRadius:12,padding:"16px 12px",textAlign:"center",display:"flex",flexDirection:"column",gap:6,alignItems:"center",boxShadow:`0 2px 12px ${c}18`}}>
      <span style={{fontSize:26}}>{icon}</span>
      <span style={{fontSize:24,fontWeight:800,color:c,lineHeight:1,letterSpacing:"-0.02em"}}>{n}</span>
      <span style={{fontSize:11,color:"var(--tm)",fontWeight:600,marginTop:2}}>{l}</span>
    </div>
  );

  const BrandBar=({b})=>(
    <div style={{marginBottom:12}}>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
        <span style={{fontSize:12,fontWeight:700}}>{b.name}</span>
        <span style={{fontSize:12,fontWeight:800,color:b.color}}>{b.pct}% · {b.owned}/{b.total}</span>
      </div>
      <div style={{background:"var(--bd)",borderRadius:4,height:7,overflow:"hidden"}}>
        <div style={{width:`${b.pct}%`,height:"100%",background:b.color,borderRadius:4,transition:"width 0.8s cubic-bezier(0.4,0,0.2,1)"}}/>
      </div>
    </div>
  );

  return(
    <div style={{padding:"40px 24px 60px",background:"var(--s1)",borderTop:"1px solid var(--bd)"}}>
      <div style={{maxWidth:1060,margin:"0 auto"}}>
        {/* Header */}
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:28,flexWrap:"wrap",gap:12}}>
          <h2 style={{margin:0,fontSize:21,fontWeight:800}}>{ts.title}</h2>
          <div style={{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"}}>
            {savedMsg&&<span style={{fontSize:11,color:"#4ade80",fontWeight:700}}>{ts.saved}</span>}
            <button onClick={onExportJSON} style={{background:"var(--acg)",color:"var(--ac)",border:"1px solid var(--bda)",borderRadius:7,padding:"6px 12px",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>{ts.exportJSON}</button>
            <button onClick={onExportCSV}  style={{background:"var(--acg)",color:"var(--ac)",border:"1px solid var(--bda)",borderRadius:7,padding:"6px 12px",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>{ts.exportCSV}</button>
            <button onClick={()=>importRef.current?.click()} style={{background:"var(--s2)",color:"var(--tx)",border:"1px solid var(--bd)",borderRadius:7,padding:"6px 12px",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>{ts.importBtn}</button>
            <input ref={importRef} type="file" accept=".json" onChange={e=>{if(e.target.files[0])onImportJSON(e.target.files[0]);e.target.value=null;}} style={{display:"none"}}/>
          </div>
        </div>

        {/* KPIs */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(145px,1fr))",gap:14,marginBottom:32}}>
          <Kpi icon="🎮" n={owned.length}    l={ts.kpiOwned}   c="#4ade80"/>
          <Kpi icon="⭐" n={wl.length}       l={ts.kpiWish}    c="#fbbf24"/>
          <Kpi icon="💰" n={`$${colVal}`}   l={ts.kpiValue}   c="var(--ac)"/>
          <Kpi icon="🛒" n={`$${wlVal}`}    l={ts.kpiWishVal} c="#f87171"/>
          <Kpi icon="📺" n={hwOwnedN}        l={ts.kpiHW}      c="#93c5fd"/>
          <Kpi icon="🌟" n={hwWantedN}       l={ts.kpiHWWish}  c="#c4b5fd"/>
        </div>

        {games.length===0?(
          <div style={{textAlign:"center",padding:"64px",color:"var(--tm)",fontSize:14}}><div style={{fontSize:52,marginBottom:14}}>📊</div>{ts.emptyHint}</div>
        ):(
          <>
            {/* Charts row */}
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:20,marginBottom:20}}>
              {brandStats.length>0&&(
                <div style={{background:"var(--s2)",border:"1px solid var(--bd)",borderRadius:12,padding:"18px 16px"}}>
                  <h3 style={{margin:"0 0 18px",fontSize:15,fontWeight:800}}>{ts.brandCompletion}</h3>
                  {brandStats.map(b=><BrandBar key={b.name} b={b}/>)}
                </div>
              )}
              {topG.length>0&&(
                <div style={{background:"var(--s2)",border:"1px solid var(--bd)",borderRadius:12,padding:"18px 16px"}}>
                  <h3 style={{margin:"0 0 18px",fontSize:15,fontWeight:800}}>{ts.topGenres}</h3>
                  {topG.map((g,i)=>(
                    <div key={g.n} style={{marginBottom:10}}>
                      <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
                        <span style={{fontSize:12,fontWeight:600}}>{g.n}</span>
                        <span style={{fontSize:12,fontWeight:800,color:"var(--ac)"}}>{g.c}</span>
                      </div>
                      <div style={{background:"var(--bd)",borderRadius:4,height:6,overflow:"hidden"}}>
                        <div style={{width:`${(g.c/topG[0].c)*100}%`,height:"100%",background:`hsl(${i*42+200},70%,60%)`,borderRadius:4}}/>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Bottom row */}
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:20,marginBottom:20}}>
              {conds.length>0&&(
                <div style={{background:"var(--s2)",border:"1px solid var(--bd)",borderRadius:12,padding:"18px 16px"}}>
                  <h3 style={{margin:"0 0 16px",fontSize:15,fontWeight:800}}>{ts.condBreak}</h3>
                  <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
                    {conds.map(c=>(
                      <div key={c.l} style={{display:"flex",alignItems:"center",gap:8,background:`${c.c}15`,border:`1px solid ${c.c}44`,borderRadius:8,padding:"8px 14px",flex:1,minWidth:110}}>
                        <span style={{fontSize:14,fontWeight:800,color:c.c}}>{c.v}</span>
                        <span style={{fontSize:11,color:"var(--tm)"}}>{c.l}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {hwBrands.length>0&&(
                <div style={{background:"var(--s2)",border:"1px solid var(--bd)",borderRadius:12,padding:"18px 16px"}}>
                  <h3 style={{margin:"0 0 18px",fontSize:15,fontWeight:800}}>{ts.hwStats}</h3>
                  {hwBrands.slice(0,6).map(b=><BrandBar key={b.name} b={b}/>)}
                </div>
              )}
            </div>
          </>
        )}

        {/* Danger zone */}
        <div style={{marginTop:32,padding:"14px 18px",background:"rgba(239,68,68,0.07)",border:"1px solid rgba(239,68,68,0.25)",borderRadius:10,display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:10}}>
          <span style={{fontSize:12,color:"var(--tm)"}}>{ts.resetBtn}</span>
          <button onClick={onReset} style={{background:"rgba(239,68,68,0.15)",color:"#f87171",border:"1px solid rgba(239,68,68,0.35)",borderRadius:7,padding:"6px 14px",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>{ts.resetBtn}</button>
        </div>
      </div>
    </div>
  );
}

// ─── NAV ───────────────────────────────────────────────
function Nav({hue,setHue,tab,setTab,lang,setLang,t}){
  const tabs=[{k:"Noticias",l:t.nav.news},{k:"Colección",l:t.nav.collection},{k:"Wishlist",l:t.nav.wishlist},{k:"Stats",l:t.nav.stats}];
  return(<nav style={{position:"sticky",top:0,zIndex:100,height:56,display:"flex",alignItems:"center",padding:"0 20px",gap:2,background:"var(--s1)",borderBottom:"1px solid var(--bd)",backdropFilter:"blur(14px)"}}><div style={{display:"flex",alignItems:"center",gap:8,marginRight:"auto",userSelect:"none"}}><span style={{fontSize:20}}>🎮</span><span style={{fontWeight:800,fontSize:16,letterSpacing:"-0.03em"}}>GAME<span style={{color:"var(--ac)"}}>HUB</span></span><span style={{background:"var(--acg)",border:"1px solid var(--bda)",color:"var(--ac)",fontSize:9,fontWeight:800,letterSpacing:"0.08em",padding:"1px 6px",borderRadius:4}}>{t.beta}</span></div>{tabs.map(({k,l})=>(<button key={k} onClick={()=>setTab(k)} style={{background:"none",border:"none",cursor:"pointer",fontFamily:"inherit",color:k===tab?"var(--ac)":"var(--tm)",fontWeight:k===tab?800:400,fontSize:13,padding:"0 12px",height:"100%",borderBottom:`3px solid ${k===tab?"var(--ac)":"transparent"}`,letterSpacing:k===tab?"-0.01em":"0"}}>{l}</button>))}<div style={{display:"flex",gap:4,marginLeft:12}}>{["es","en"].map(l=>(<button key={l} onClick={()=>setLang(l)} style={{background:lang===l?"var(--ac)":"none",color:lang===l?"var(--bg)":"var(--tm)",border:`1px solid ${lang===l?"var(--ac)":"var(--bd)"}`,borderRadius:5,padding:"2px 8px",fontSize:11,fontWeight:800,cursor:"pointer",fontFamily:"inherit",textTransform:"uppercase"}}>{l}</button>))}</div><div style={{marginLeft:12}}><HuePicker hue={hue} onChange={setHue} label={t.color}/></div></nav>);
}

// ─── HERO ──────────────────────────────────────────────
function Hero({games,setTab,t}){
  const owned=games.filter(g=>g.owned).length;
  const pct=Math.round((owned/games.length)*100);
  const totalP=GAME_PLATFORMS.reduce((a,b)=>a+b.platforms.length,0);
  const stats=[{n:totalP,l:t.hero.sGames,c:"var(--tx)"},{n:owned,l:t.hero.sOwned,c:"#4ade80"},{n:games.length-owned,l:t.hero.sMiss,c:"var(--ac)"},{n:`${pct}%`,l:t.hero.sPct,c:"#fde047"}];
  return(<div style={{background:"linear-gradient(160deg,var(--s1) 0%,var(--bg) 100%)",borderBottom:"1px solid var(--bd)",padding:"40px 24px 32px"}}><div style={{maxWidth:860,margin:"0 auto",textAlign:"center"}}><div style={{display:"inline-flex",alignItems:"center",gap:6,background:"var(--acg)",border:"1px solid var(--bda)",borderRadius:20,padding:"3px 14px",marginBottom:16}}><span style={{width:6,height:6,borderRadius:"50%",background:"var(--ac)",display:"inline-block"}}/><span style={{fontSize:11,color:"var(--ac)",fontWeight:700,letterSpacing:"0.07em"}}>{t.hero.badge}</span></div><h1 style={{fontSize:"clamp(24px,5vw,48px)",fontWeight:800,lineHeight:1.1,margin:"0 0 12px",letterSpacing:"-0.03em"}}>{t.hero.h1a}<br/><span style={{color:"var(--ac)",fontStyle:"italic"}}>{t.hero.h1b}</span></h1><p style={{color:"var(--tm)",fontSize:14,maxWidth:400,margin:"0 auto 28px",lineHeight:1.65}}>{t.hero.desc}</p><div style={{display:"flex",justifyContent:"center",gap:10,flexWrap:"wrap",marginBottom:22}}>{stats.map(s=>(<div key={s.l} style={{background:"var(--s1)",border:"1px solid var(--bd)",borderRadius:10,padding:"12px 20px",textAlign:"center",minWidth:82,borderLeft:`4px solid ${s.c}`}}><div style={{fontSize:22,fontWeight:800,color:s.c,lineHeight:1}}>{s.n}</div><div style={{fontSize:11,color:"var(--tm)",marginTop:4,fontWeight:500}}>{s.l}</div></div>))}</div><div style={{display:"flex",justifyContent:"center",gap:10,flexWrap:"wrap"}}><button onClick={()=>setTab("Colección")} style={{background:"var(--ac)",color:"var(--bg)",border:"none",borderRadius:8,padding:"10px 22px",fontSize:13,fontWeight:800,cursor:"pointer",fontFamily:"inherit"}}>{t.hero.btnCol}</button><button onClick={()=>setTab("Wishlist")} style={{background:"var(--acg)",color:"var(--ac)",border:"1px solid var(--bda)",borderRadius:8,padding:"10px 22px",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>{t.hero.btnWish}</button></div></div></div>);
}

// ─── NOTICIAS ──────────────────────────────────────────
function Noticias({t,lang}){
  const[allNews,setAllNews]=useState([]);
  const[loading,setLoading]=useState(true);
  const[error,setError]=useState(false);
  const[usingFallback,setUsingFallback]=useState(false);
  const[platFilter,setPlatFilter]=useState("All");
  const[activeSources,setActiveSources]=useState(()=>RSS_FEEDS.map(f=>f.name).filter((v,i,a)=>a.indexOf(v)===i));
  const[dateFrom,setDateFrom]=useState("");
  const[dateTo,setDateTo]=useState("");

  const doLoad=useCallback(async(from,to)=>{
    setLoading(true);setError(false);
    if(from||to){
      // Rango de fechas → usar Claude (puede buscar históricamente)
      setUsingFallback(true);
      try{const news=await fetchNewsFromClaude(lang,from,to);setAllNews(news.map(n=>({...n,source:"AI Search",image:null})));}
      catch{setError(true);}
    }else{
      // Sin filtro de fecha → usar RSS feeds
      setUsingFallback(false);
      try{setAllNews(await fetchRSSNews());}
      catch{
        // RSS falló → usar Claude como respaldo
        setUsingFallback(true);
        try{const news=await fetchNewsFromClaude(lang,"","");setAllNews(news.map(n=>({...n,source:"AI",image:null})));}
        catch{setError(true);}
      }
    }
    setLoading(false);
  },[lang]);

  useEffect(()=>{doLoad("","");},[doLoad]);

  const allSourceNames=[...new Set(RSS_FEEDS.map(f=>f.name))];
  const toggleSource=name=>setActiveSources(prev=>prev.includes(name)?(prev.length>1?prev.filter(s=>s!==name):prev):[...prev,name]);
  const allActive=activeSources.length===allSourceNames.length;

  const shown=allNews.filter(n=>{
    if(platFilter!=="All"&&n.platform!==platFilter)return false;
    if(n.source!=="AI"&&n.source!=="AI Search"&&!activeSources.includes(n.source))return false;
    return true;
  });

  const platforms=["All","PlayStation","Xbox","Nintendo","PC","Mobile","General"];

  return(
    <div style={{padding:"40px 24px 60px"}}>
      <div style={{maxWidth:1060,margin:"0 auto"}}>
        {/* Header */}
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:20,flexWrap:"wrap"}}>
          <h2 style={{margin:0,fontSize:21,fontWeight:800}}>{t.news.title}</h2>
          <span style={{color:"var(--tm)",fontSize:12}}>· {t.news.updated}</span>
          <div style={{marginLeft:"auto",display:"flex",gap:6,alignItems:"center"}}>
            {!loading&&!error&&(
              usingFallback
                ?<span style={{fontSize:9,color:"var(--ac)",background:"var(--acg)",border:"1px solid var(--bda)",borderRadius:4,padding:"2px 7px",fontWeight:700}}>🤖 {t.news.aiFallback}</span>
                :<span style={{background:"rgba(74,222,128,0.15)",border:"1px solid rgba(74,222,128,0.4)",color:"#4ade80",borderRadius:4,padding:"2px 8px",fontSize:10,fontWeight:700}}>● {t.news.rssLive}</span>
            )}
            <span style={{background:"rgba(239,68,68,0.15)",border:"1px solid rgba(239,68,68,0.4)",color:"#f87171",borderRadius:4,padding:"2px 8px",fontSize:10,fontWeight:700}}><span style={{animation:"pulse 2s ease-in-out infinite",display:"inline-block"}}>⬤</span> {t.news.live}</span>
          </div>
        </div>

        {/* Filter bar */}
        <div style={{background:"var(--s1)",border:"1px solid var(--bd)",borderRadius:10,padding:"14px 16px",marginBottom:24,display:"flex",flexDirection:"column",gap:12}}>
          {/* Platform */}
          <div style={{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap"}}>
            <span style={{fontSize:11,color:"var(--tm)",fontWeight:600,flexShrink:0}}>{t.news.filterPlatforms}:</span>
            {platforms.map(p=>{
              const active=platFilter===p;const pc=PLAT_C[p];
              return(<button key={p} onClick={()=>setPlatFilter(p)} style={{padding:"3px 10px",fontSize:11,fontWeight:700,borderRadius:5,cursor:"pointer",fontFamily:"inherit",transition:"all 0.15s",background:active?(pc?pc.bg:"var(--acg)"):"none",color:active?(pc?pc.text:"var(--ac)"):"var(--tm)",border:`1px solid ${active?(pc?pc.text+"55":"var(--bda)"):"var(--bd)"}`}}>
                {p==="All"?t.news.filterAll:p}
              </button>);
            })}
          </div>
          {/* Sources */}
          <div style={{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap"}}>
            <span style={{fontSize:11,color:"var(--tm)",fontWeight:600,flexShrink:0}}>{t.news.sources}:</span>
            <button onClick={()=>setActiveSources(allActive?[allSourceNames[0]]:allSourceNames)} style={{padding:"3px 10px",fontSize:10,fontWeight:700,borderRadius:5,cursor:"pointer",fontFamily:"inherit",background:allActive?"var(--acg)":"none",color:allActive?"var(--ac)":"var(--tm)",border:`1px solid ${allActive?"var(--bda)":"var(--bd)"}`}}>{t.news.filterAll}</button>
            {allSourceNames.map(name=>{
              const active=activeSources.includes(name);
              return(<button key={name} onClick={()=>toggleSource(name)} style={{padding:"3px 10px",fontSize:10,fontWeight:600,borderRadius:5,cursor:"pointer",fontFamily:"inherit",background:active?"var(--s2)":"none",color:active?"var(--tx)":"var(--tm)",border:"1px solid var(--bd)",opacity:active?1:0.4,transition:"all 0.15s"}}>{name}</button>);
            })}
          </div>
          {/* Date range */}
          <div style={{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"}}>
            <span style={{fontSize:11,color:"var(--tm)",fontWeight:600,flexShrink:0}}>{t.news.dateRange}:</span>
            <input type="date" value={dateFrom} onChange={e=>setDateFrom(e.target.value)} style={{background:"var(--bg)",border:"1px solid var(--bd)",borderRadius:6,padding:"4px 8px",fontSize:11,color:"var(--tx)",outline:"none",fontFamily:"inherit"}}/>
            <span style={{fontSize:12,color:"var(--tm)"}}>→</span>
            <input type="date" value={dateTo} onChange={e=>setDateTo(e.target.value)} style={{background:"var(--bg)",border:"1px solid var(--bd)",borderRadius:6,padding:"4px 8px",fontSize:11,color:"var(--tx)",outline:"none",fontFamily:"inherit"}}/>
            <button onClick={()=>doLoad(dateFrom,dateTo)} style={{background:"var(--acg)",color:"var(--ac)",border:"1px solid var(--bda)",borderRadius:7,padding:"5px 14px",fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>{t.news.searchNews}</button>
            {(dateFrom||dateTo)&&<button onClick={()=>{setDateFrom("");setDateTo("");doLoad("","");}} style={{background:"none",color:"var(--tm)",border:"1px solid var(--bd)",borderRadius:7,padding:"5px 10px",fontSize:11,cursor:"pointer",fontFamily:"inherit"}}>{t.news.clearFilter}</button>}
          </div>
        </div>

        {loading&&<div style={{textAlign:"center",padding:"70px 0"}}><div style={{display:"inline-block",width:40,height:40,borderRadius:"50%",border:"3px solid var(--bd)",borderTopColor:"var(--ac)",animation:"spin 0.8s linear infinite"}}/><div style={{marginTop:16,color:"var(--tm)",fontSize:13}}>{t.news.loading}</div></div>}
        {error&&!loading&&<div style={{textAlign:"center",padding:"48px",background:"var(--s1)",borderRadius:12,border:"1px solid var(--bd)"}}><div style={{fontSize:36,marginBottom:12}}>📡</div><div style={{color:"var(--tm)",marginBottom:16}}>{t.news.error}</div><button onClick={()=>doLoad(dateFrom,dateTo)} style={{background:"var(--acg)",color:"var(--ac)",border:"1px solid var(--bda)",borderRadius:8,padding:"8px 20px",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>{t.news.retry}</button></div>}

        {!loading&&!error&&(
          shown.length===0
            ?<div style={{textAlign:"center",padding:"48px",color:"var(--tm)",fontSize:14}}>{t.news.noFilter}</div>
            :<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:14}}>
              {shown.map((n,i)=>{
                const pc=PLAT_C[n.platform]||PLAT_C.General;
                return(
                  <div key={i} style={{background:"var(--s1)",border:"1px solid var(--bd)",borderRadius:12,overflow:"hidden",display:"flex",flexDirection:"column",boxShadow:"0 2px 10px rgba(0,0,0,0.2)",borderLeft:`3px solid ${pc.text}`}}>
                    {n.image&&(
                      <div style={{height:118,overflow:"hidden",flexShrink:0,background:"var(--s2)"}}>
                        <img src={n.image} alt="" style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}} onError={e=>{e.currentTarget.parentElement.style.display="none";}}/>
                      </div>
                    )}
                    <div style={{padding:"12px 14px 14px",display:"flex",flexDirection:"column",gap:8,flex:1}}>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:4}}>
                        <span style={{background:pc.bg,color:pc.text,border:`1px solid ${pc.text}44`,borderRadius:4,padding:"2px 7px",fontSize:10,fontWeight:700,whiteSpace:"nowrap"}}>{n.platform}</span>
                        <span style={{fontSize:9,color:"var(--tm)",fontWeight:700,flexShrink:0}}>{n.source}</span>
                      </div>
                      <h3 style={{margin:0,fontSize:13,fontWeight:700,lineHeight:1.4}}>{n.title}</h3>
                      {n.desc&&<p style={{margin:0,fontSize:12,color:"var(--tm)",lineHeight:1.5,flex:1,display:"-webkit-box",WebkitLineClamp:3,WebkitBoxOrient:"vertical",overflow:"hidden"}}>{n.desc}</p>}
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:"auto",paddingTop:6,borderTop:"1px solid var(--bd)"}}>
                        <span style={{fontSize:10,color:"var(--tm)"}}>{n.date}{n.time?" · "+n.time:""}</span>
                        <a href={n.url||"#"} target="_blank" rel="noopener noreferrer" style={{border:"1px solid var(--bd)",color:"var(--ac)",borderRadius:5,padding:"3px 9px",fontSize:11,fontWeight:700,textDecoration:"none"}}>{t.news.readMore}</a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
        )}
      </div>
    </div>
  );
}



// ─── BRAND BAR (compartida) ────────────────────────────
function BrandBar({catalog,sel,onSelect,lang,retro}){
  return(<div style={{display:"flex",gap:6,overflowX:"auto",paddingBottom:8,scrollbarWidth:"thin",scrollbarColor:"var(--bd) transparent"}}>{catalog.map(b=>{const active=b.id===sel;const nm=b.id==="retro"?retro:(b.name||"");return(<button key={b.id} onClick={()=>onSelect(b.id)} style={{flexShrink:0,padding:"6px 14px",fontSize:12,fontWeight:700,borderRadius:8,cursor:"pointer",fontFamily:"inherit",whiteSpace:"nowrap",background:active?b.color:"var(--s2)",color:active?"#fff":"var(--tm)",border:`2px solid ${active?b.color:"var(--bd)"}`,boxShadow:active?`0 4px 16px ${b.color}55`:"none",transform:active?"translateY(-1px)":"translateY(0)",transition:"all 0.2s"}}>{nm}</button>);})}</div>);
}


// ─── RAWG KEY SETUP ────────────────────────────────────
function RAWGSetup({rawgApiKey,onSetKey,onClear,t}){
  const[inp,setInp]=useState(rawgApiKey||"");
  if(rawgApiKey) return(
    <div style={{display:"flex",alignItems:"center",gap:10,padding:"10px 14px",background:"rgba(74,222,128,0.08)",border:"1px solid rgba(74,222,128,0.3)",borderRadius:8,flexWrap:"wrap"}}>
      <span style={{fontSize:12,color:"#4ade80",fontWeight:700}}>✓ RAWG conectado</span>
      <span style={{fontSize:11,color:"var(--tm)",flex:1}}>···{rawgApiKey.slice(-6)}</span>
      <button onClick={onClear} style={{background:"none",border:"1px solid var(--bd)",color:"var(--tm)",borderRadius:5,padding:"3px 10px",fontSize:11,cursor:"pointer",fontFamily:"inherit"}}>{t.col.rawgDisconnect}</button>
    </div>
  );
  return(
    <div style={{padding:"16px",background:"var(--s2)",border:"1px dashed var(--bda)",borderRadius:10}}>
      <div style={{fontSize:13,fontWeight:700,marginBottom:6}}>🔑 {t.col.rawgSetup}</div>
      <div style={{fontSize:11,color:"var(--tm)",marginBottom:12}}>{t.col.rawgHowTo}</div>
      <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
        <input value={inp} onChange={e=>setInp(e.target.value)} placeholder={t.col.rawgKeyPlaceholder}
          style={{flex:1,minWidth:200,background:"var(--bg)",border:"1px solid var(--bda)",borderRadius:7,padding:"7px 12px",fontSize:12,color:"var(--tx)",outline:"none",fontFamily:"inherit"}}/>
        <button onClick={()=>inp.trim()&&onSetKey(inp.trim())} style={{background:"var(--ac)",color:"var(--bg)",border:"none",borderRadius:7,padding:"7px 16px",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>{t.col.rawgConnect}</button>
      </div>
    </div>
  );
}

// ─── RAWG GAME CARD (browse mode) ──────────────────────
function RAWGCard({game,alreadyOwned,onAdd,t}){
  const mc=game.metacritic;
  const genres=(game.genres||[]).slice(0,2).map(g=>g.name).join(" · ")||"Game";
  const year=game.released?game.released.slice(0,4):"";
  return(
    <div style={{background:"var(--bg)",border:`1px solid ${alreadyOwned?"rgba(74,222,128,0.5)":"var(--bd)"}`,borderRadius:12,overflow:"hidden",display:"flex",flexDirection:"column",boxShadow:alreadyOwned?"0 2px 12px rgba(74,222,128,0.2)":"0 2px 8px rgba(0,0,0,0.2)"}}>
      {/* Cover */}
      <div style={{position:"relative",width:"100%",aspectRatio:"3/4",overflow:"hidden",background:"var(--s2)",flexShrink:0}}>
        {game.background_image
          ?<img src={game.background_image} alt={game.name} style={{width:"100%",height:"100%",objectFit:"cover",objectPosition:"top",display:"block"}} onError={e=>{e.currentTarget.style.display="none";}}/>
          :<div style={{width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:"center",color:"var(--tm)",fontSize:11}}>🎮</div>
        }
        {mc&&<div style={{position:"absolute",bottom:6,right:6,background:mcColor(mc),color:"#fff",borderRadius:4,padding:"2px 6px",fontSize:11,fontWeight:800}}>{mc}</div>}
        {game.rating>0&&<div style={{position:"absolute",top:6,left:6,background:"rgba(0,0,0,0.6)",color:"#fde047",borderRadius:4,padding:"2px 6px",fontSize:10,fontWeight:700}}>⭐ {game.rating.toFixed(1)}</div>}
      </div>
      {/* Info */}
      <div style={{padding:"7px 10px 10px",display:"flex",flexDirection:"column",gap:4,flex:1}}>
        <div style={{fontSize:12,fontWeight:700,lineHeight:1.3}}>{game.name}</div>
        <div style={{fontSize:10,color:"var(--tm)"}}>{year}{year&&genres?" · ":""}{genres}</div>
        <button onClick={()=>!alreadyOwned&&onAdd(game)}
          style={{marginTop:"auto",background:alreadyOwned?"rgba(74,222,128,0.12)":"var(--acg)",border:`1px solid ${alreadyOwned?"rgba(74,222,128,0.3)":"var(--bda)"}`,color:alreadyOwned?"#4ade80":"var(--ac)",borderRadius:6,padding:"5px 8px",fontSize:11,fontWeight:700,cursor:alreadyOwned?"default":"pointer",fontFamily:"inherit",width:"100%"}}>
          {alreadyOwned?t.col.rawgAdded:t.col.rawgAdd}
        </button>
      </div>
    </div>
  );
}

// ─── TAB JUEGOS ────────────────────────────────────────
function GamesTab({games,onToggle,onCond,covers,coversLoading,customPhotos,onPhoto,gameWanted,onToggleWanted,rawgApiKey,onSetRawgKey,onAddRAWGGame,t,lang}){
  const[sb,setSb]=useState("playstation");
  const[sp,setSp]=useState("PlayStation 1");
  const[q,setQ]=useState("");
  const[fi,setFi]=useState("all");
  // RAWG browse state
  const[browseMode,setBrowseMode]=useState(false);
  const[rawgGames,setRawgGames]=useState([]);
  const[usingClaude,setUsingClaude]=useState(false);
  const[rawgPage,setRawgPage]=useState(1);
  const[rawgTotal,setRawgTotal]=useState(0);
  const[rawgLoading,setRawgLoading]=useState(false);
  const[rawgError,setRawgError]=useState(false);
  const[rawgQ,setRawgQ]=useState("");

  const brand=GAME_PLATFORMS.find(b=>b.id===sb)||GAME_PLATFORMS[1];
  const platformRawgId=RAWG_IDS[sp];
  const pg=games.filter(g=>g.console===sp);

  // Load RAWG games when browse mode is active
  const loadRawg=useCallback(async(page,search)=>{
    if(!rawgApiKey||!platformRawgId)return;
    setRawgLoading(true);setRawgError(false);setUsingClaude(false);
    try{
      // Try RAWG first (works when deployed to Vercel)
      const d=await fetchRAWGGames(platformRawgId,page,search,rawgApiKey);
      setRawgGames(d.results||[]);setRawgTotal(d.count||0);
    }catch{
      // RAWG blocked by sandbox → use Claude as data source
      try{
        setUsingClaude(true);
        const d=await fetchGamesFromClaude(sp,page,search);
        setRawgGames(d.results||[]);setRawgTotal(d.count||0);
      }catch{setRawgError(true);}
    }
    finally{setRawgLoading(false);}
  },[rawgApiKey,platformRawgId,sp]);

  useEffect(()=>{if(browseMode&&rawgApiKey&&platformRawgId){setRawgPage(1);setRawgQ("");loadRawg(1,"");}else{setRawgGames([]);}},[browseMode,sp]);
  const shown=pg.filter(g=>{const ms=g.t.toLowerCase().includes(q.toLowerCase());const mf=fi==="all"?true:fi==="have"?g.owned:!g.owned;return ms&&mf;});
  const own=pg.filter(g=>g.owned);
  const pct=pg.length>0?Math.round(own.length/pg.length*100):0;
  const cs={sealed:own.filter(g=>g.condition==="sealed").length,used:own.filter(g=>g.condition==="used").length,damaged:own.filter(g=>g.condition==="damaged").length,none:own.filter(g=>!g.condition).length};
  return(<div>
    <BrandBar catalog={GAME_PLATFORMS} sel={sb} onSelect={id=>{setSb(id);const b=GAME_PLATFORMS.find(x=>x.id===id);if(b){const sorted=[...b.platforms].sort((a,z)=>a.year-z.year);setSp(sorted[0].name);}setQ("");}} lang={lang} retro={t.retro}/>
    <div style={{display:"flex",gap:5,overflowX:"auto",paddingBottom:8,marginBottom:12,scrollbarWidth:"thin",scrollbarColor:"var(--bd) transparent"}}>
      {[...brand.platforms].sort((a,b)=>a.year-b.year).map(p=>(<button key={p.name} onClick={()=>{setSp(p.name);setBrowseMode(false);}} style={{flexShrink:0,padding:"4px 12px",fontSize:11,fontWeight:sp===p.name?700:500,borderRadius:6,cursor:"pointer",fontFamily:"inherit",whiteSpace:"nowrap",background:sp===p.name?brand.color:"var(--s2)",color:sp===p.name?"#fff":"var(--tm)",border:`1px solid ${sp===p.name?brand.color:"var(--bd)"}`,boxShadow:sp===p.name?`0 2px 8px ${brand.color}55`:"none",transition:"all 0.2s"}}>
        📺 {p.name} <span style={{fontSize:9,opacity:0.7}}>{p.year}</span>
        {p.note&&<span style={{fontSize:9,color:brand.color,marginLeft:3}}>★</span>}
      </button>))}
    </div>

    {/* RAWG setup strip + mode toggle */}
    <div style={{marginBottom:20,display:"flex",flexDirection:"column",gap:10}}>
      <RAWGSetup rawgApiKey={rawgApiKey} onSetKey={onSetRawgKey} onClear={()=>{onSetRawgKey("");setBrowseMode(false);}} t={t}/>
      {rawgApiKey&&platformRawgId&&(
        <div style={{display:"flex",background:"var(--s2)",borderRadius:8,padding:3,border:"1px solid var(--bd)",width:"fit-content"}}>
          <button onClick={()=>setBrowseMode(false)} style={{padding:"6px 16px",fontSize:12,fontWeight:700,borderRadius:6,border:"none",cursor:"pointer",fontFamily:"inherit",background:!browseMode?"var(--ac)":"none",color:!browseMode?"var(--bg)":"var(--tm)",transition:"all 0.2s"}}>{t.col.rawgMyCol}</button>
          <button onClick={()=>setBrowseMode(true)}  style={{padding:"6px 16px",fontSize:12,fontWeight:700,borderRadius:6,border:"none",cursor:"pointer",fontFamily:"inherit",background:browseMode?"var(--ac)":"none",color:browseMode?"var(--bg)":"var(--tm)",transition:"all 0.2s"}}>🔍 {t.col.rawgBrowse}{rawgTotal>0&&` · ${rawgTotal.toLocaleString()} ${t.col.rawgCount}`}</button>
        </div>
      )}
      {rawgApiKey&&!platformRawgId&&<div style={{fontSize:12,color:"var(--tm)",padding:"8px 14px",background:"var(--s2)",borderRadius:8,border:"1px solid var(--bd)"}}>ℹ️ {t.col.rawgNoId}</div>}
    </div>

    {/* ── RAWG BROWSE MODE ── */}
    {browseMode&&rawgApiKey&&platformRawgId&&(
      <div>
        <div style={{display:"flex",gap:8,marginBottom:16,flexWrap:"wrap",alignItems:"center"}}>
          {usingClaude&&<span style={{fontSize:10,fontWeight:700,color:"var(--ac)",background:"var(--acg)",border:"1px solid var(--bda)",borderRadius:4,padding:"2px 8px",flexShrink:0}}>🤖 IA · RAWG disponible en producción</span>}
          <input value={rawgQ} onChange={e=>setRawgQ(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"){setRawgPage(1);loadRawg(1,rawgQ);}}} placeholder={t.col.rawgSearch}
            style={{background:"var(--bg)",border:"1px solid var(--bd)",borderRadius:8,padding:"8px 14px",fontSize:13,color:"var(--tx)",outline:"none",fontFamily:"inherit",flex:1,minWidth:160}}/>
          <button onClick={()=>{setRawgPage(1);loadRawg(1,rawgQ);}} style={{background:"var(--acg)",color:"var(--ac)",border:"1px solid var(--bda)",borderRadius:7,padding:"7px 14px",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>🔍</button>
          {rawgQ&&<button onClick={()=>{setRawgQ("");setRawgPage(1);loadRawg(1,"");}} style={{background:"none",color:"var(--tm)",border:"1px solid var(--bd)",borderRadius:7,padding:"7px 10px",fontSize:12,cursor:"pointer",fontFamily:"inherit"}}>✕</button>}
        </div>
        {rawgLoading&&<div style={{textAlign:"center",padding:"50px 0"}}><div style={{display:"inline-block",width:36,height:36,borderRadius:"50%",border:"3px solid var(--bd)",borderTopColor:"var(--ac)",animation:"spin 0.8s linear infinite"}}/><div style={{marginTop:12,color:"var(--tm)",fontSize:13}}>{t.col.rawgLoading}</div></div>}
        {rawgError&&<div style={{textAlign:"center",padding:"32px",color:"#f87171",fontSize:13}}>{t.col.rawgError}</div>}
        {!rawgLoading&&!rawgError&&(
          <>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(150px,1fr))",gap:14,marginBottom:20}}>
              {rawgGames.map(g=>{
                const owned=!!games.find(x=>x.id===g.id);
                return(<RAWGCard key={g.id} game={g} alreadyOwned={owned} onAdd={rg=>onAddRAWGGame(rg,sp)} t={t}/>);
              })}
            </div>
            {rawgTotal>20&&(
              <div style={{display:"flex",gap:10,alignItems:"center",justifyContent:"center"}}>
                <button disabled={rawgPage===1} onClick={()=>{const p=rawgPage-1;setRawgPage(p);loadRawg(p,rawgQ);}} style={{background:rawgPage===1?"none":"var(--acg)",color:rawgPage===1?"var(--bd)":"var(--ac)",border:"1px solid var(--bd)",borderRadius:7,padding:"6px 14px",fontSize:12,fontWeight:700,cursor:rawgPage===1?"default":"pointer",fontFamily:"inherit"}}>← Ant.</button>
                <span style={{fontSize:12,color:"var(--tm)"}}>{t.col.rawgPage} {rawgPage} {t.col.rawgOf} {Math.ceil(rawgTotal/20)}</span>
                <button disabled={rawgPage*20>=rawgTotal} onClick={()=>{const p=rawgPage+1;setRawgPage(p);loadRawg(p,rawgQ);}} style={{background:rawgPage*20>=rawgTotal?"none":"var(--acg)",color:rawgPage*20>=rawgTotal?"var(--bd)":"var(--ac)",border:"1px solid var(--bd)",borderRadius:7,padding:"6px 14px",fontSize:12,fontWeight:700,cursor:rawgPage*20>=rawgTotal?"default":"pointer",fontFamily:"inherit"}}>Sig. →</button>
              </div>
            )}
          </>
        )}
      </div>
    )}

    {/* ── COLLECTION MODE ── */}
    {!browseMode&&pg.length===0?(
      <div style={{textAlign:"center",padding:"60px 24px",background:"var(--s2)",borderRadius:14,border:"1px solid var(--bd)"}}>
        <div style={{fontSize:48,marginBottom:16}}>🎮</div>
        <div style={{fontSize:16,fontWeight:700,marginBottom:8}}>{sp}</div>
        <div style={{color:"var(--tm)",fontSize:13,marginBottom:16}}>{t.col.noGames}</div>
        <span style={{background:"var(--acg)",border:"1px solid var(--bda)",color:"var(--ac)",borderRadius:6,padding:"4px 14px",fontSize:11,fontWeight:700}}>{t.col.comingSoon}</span>
      </div>
    ):(
      <>
        <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:1,background:"var(--bd)",borderRadius:10,overflow:"hidden",border:"1px solid var(--bd)",marginBottom:10}}>
          {[{l:t.col.sTotal,v:pg.length,c:"var(--tx)"},{l:t.col.sOwned,v:own.length,c:"#4ade80"},{l:t.col.sPhys,v:pg.filter(g=>g.phys).length,c:"#93c5fd"},{l:t.col.sDigi,v:pg.filter(g=>g.digi).length,c:"#c4b5fd"},{l:t.col.sSp,v:pg.filter(g=>g.sp).length,c:"#fde047"}].map(s=>(<div key={s.l} style={{background:"var(--s2)",padding:"12px 8px",textAlign:"center"}}><div style={{fontSize:20,fontWeight:800,color:s.c}}>{s.v}</div><div style={{fontSize:9,color:"var(--tm)",fontWeight:600,marginTop:3}}>{s.l}</div></div>))}
        </div>
        {own.length>0&&<div style={{background:"var(--s2)",border:"1px solid var(--bd)",borderRadius:8,padding:"10px 14px",marginBottom:16,display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"}}><span style={{fontSize:11,color:"var(--tm)",fontWeight:600,marginRight:4}}>{t.col.condTitle}:</span>{[{k:"sealed",l:t.cond.sealed,c:COND_CFG.sealed.color,v:cs.sealed},{k:"used",l:t.cond.used,c:COND_CFG.used.color,v:cs.used},{k:"damaged",l:t.cond.damaged,c:COND_CFG.damaged.color,v:cs.damaged}].filter(x=>x.v>0).map(x=>(<span key={x.k} style={{display:"flex",alignItems:"center",gap:4,background:`${x.c}15`,border:`1px solid ${x.c}44`,borderRadius:5,padding:"2px 8px"}}><span style={{fontSize:11}}>{COND_CFG[x.k].emoji}</span><span style={{fontSize:11,fontWeight:800,color:x.c}}>{x.v}</span><span style={{fontSize:11,color:"var(--tm)"}}>{x.l}</span></span>))}{cs.none>0&&<span style={{fontSize:11,color:"var(--tm)"}}>○ {cs.none} {t.cond.none}</span>}</div>}
        <div style={{marginBottom:20}}><div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}><span style={{fontSize:11,color:"var(--tm)",fontWeight:600}}>{t.col.progress}</span><span style={{fontSize:11,fontWeight:800,color:brand.color}}>{pct}%</span></div><div style={{background:"var(--bd)",borderRadius:4,height:6,overflow:"hidden"}}><div style={{width:`${pct}%`,height:"100%",borderRadius:4,background:`linear-gradient(to right,${brand.color}99,${brand.color})`,transition:"width 0.8s cubic-bezier(0.4,0,0.2,1)"}}/></div></div>
        <div style={{display:"flex",gap:10,flexWrap:"wrap",marginBottom:20,alignItems:"center"}}>
          <input type="text" placeholder={t.col.search} value={q} onChange={e=>setQ(e.target.value)} style={{background:"var(--bg)",border:"1px solid var(--bd)",borderRadius:8,padding:"8px 14px",fontSize:13,color:"var(--tx)",outline:"none",fontFamily:"inherit",width:210}}/>
          {[{k:"all",l:t.col.fAll},{k:"have",l:t.col.fHave},{k:"miss",l:t.col.fMiss}].map(f=>(<button key={f.k} onClick={()=>setFi(f.k)} style={{background:fi===f.k?"var(--acg)":"none",border:`1px solid ${fi===f.k?"var(--bda)":"var(--bd)"}`,color:fi===f.k?"var(--ac)":"var(--tm)",borderRadius:6,padding:"6px 12px",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>{f.l}</button>))}
          {coversLoading&&<span style={{fontSize:11,color:"var(--tm)",marginLeft:"auto"}}>⏳ {t.loadingCovers}</span>}
        </div>
        {shown.length===0?<div style={{textAlign:"center",padding:"32px",color:"var(--tm)",fontSize:13}}>{t.col.noResults}</div>
          :<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(150px,1fr))",gap:14}}>
            {coversLoading
              ?Array.from({length:6}).map((_,i)=><SkeletonCard key={i}/>)
              :shown.map(g=><GameCard key={g.id} game={g} cover={covers[g.id]} customPhoto={customPhotos[g.id]} wanted={!!gameWanted[g.id]} onToggle={onToggle} onPhotoUpload={onPhoto} onCond={onCond} onToggleWanted={onToggleWanted} t={t}/>)
            }
          </div>}
        <div style={{marginTop:22,padding:12,background:"var(--s2)",border:"1px solid var(--bd)",borderRadius:10,fontSize:12,color:"var(--tm)"}}>ℹ️ {t.col.note}</div>
      </>
    )}
  </div>);
}

// ─── TAB HARDWARE ──────────────────────────────────────
function HWTab({hwOwned,onToggleHW,hwWanted,onToggleHWWanted,t,lang}){
  const[sb,setSb]=useState("playstation");
  const[q,setQ]=useState("");
  const brand=HW.find(b=>b.id===sb)||HW[1];
  const total=brand.systems.reduce((a,s)=>a+s.variants.length,0);
  const ownedCount=brand.systems.reduce((a,s)=>a+s.variants.filter(v=>hwOwned[v.id]).length,0);
  return(<div>
    <BrandBar catalog={HW} sel={sb} onSelect={id=>{setSb(id);setQ("");}} lang={lang} retro={t.retro}/>
    <div style={{display:"flex",gap:16,marginBottom:20,padding:"10px 16px",background:"var(--s2)",borderRadius:8,border:"1px solid var(--bd)",flexWrap:"wrap",alignItems:"center"}}>
      <div><span style={{fontSize:20,fontWeight:800,color:brand.color}}>{ownedCount}</span><span style={{fontSize:11,color:"var(--tm)",marginLeft:6}}>{t.col.hwOwnedCount}</span></div>
      <div style={{width:1,height:32,background:"var(--bd)"}}/>
      <div><span style={{fontSize:20,fontWeight:800}}>{total}</span><span style={{fontSize:11,color:"var(--tm)",marginLeft:6}}>{t.col.hwTotal}</span></div>
      <div style={{flex:1,minWidth:100}}>
        <div style={{background:"var(--bd)",borderRadius:3,height:5,overflow:"hidden"}}><div style={{width:`${total>0?Math.round(ownedCount/total*100):0}%`,height:"100%",background:brand.color,transition:"width 0.8s ease"}}/></div>
        <span style={{fontSize:10,color:brand.color,fontWeight:700}}>{total>0?Math.round(ownedCount/total*100):0}%</span>
      </div>
      <input type="text" placeholder={t.col.search} value={q} onChange={e=>setQ(e.target.value)} style={{background:"var(--bg)",border:"1px solid var(--bd)",borderRadius:8,padding:"6px 12px",fontSize:12,color:"var(--tx)",outline:"none",fontFamily:"inherit",minWidth:160}}/>
    </div>
    {brand.systems.map(sys=>{
      const base=q?sys.variants.filter(v=>v.name.toLowerCase().includes(q.toLowerCase())||v.note.toLowerCase().includes(q.toLowerCase())):sys.variants;
      const vars=[...base].sort((a,b)=>a.year-b.year);
      if(!vars.length)return null;
      const so=vars.filter(v=>hwOwned[v.id]).length;
      return(<div key={sys.name} style={{marginBottom:32}}>
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:14,paddingBottom:8,borderBottom:`1px solid ${brand.color}33`}}>
          <h3 style={{margin:0,fontSize:15,fontWeight:800}}>{sys.name}</h3>
          <span style={{fontSize:11,fontWeight:700,color:brand.color,background:`${brand.color}15`,border:`1px solid ${brand.color}33`,borderRadius:4,padding:"1px 8px"}}>{so}/{vars.length}</span>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(145px,1fr))",gap:12}}>
          {vars.map(v=><HWCard key={v.id} v={v} bc={brand.color} owned={!!hwOwned[v.id]} wanted={!!hwWanted[v.id]} onToggleOwned={()=>onToggleHW(v.id)} onToggleWanted={()=>onToggleHWWanted(v.id)} t={t}/>)}
        </div>
      </div>);
    })}
  </div>);
}

// ─── COLECCIÓN (con subtabs) ───────────────────────────
function Coleccion({games,onToggle,onCond,covers,coversLoading,customPhotos,onPhoto,hwOwned,onToggleHW,hwWanted,onToggleHWWanted,gameWanted,onToggleWanted,rawgApiKey,onSetRawgKey,onAddRAWGGame,t,lang}){
  const[sub,setSub]=useState("games");
  return(<div style={{padding:"32px 24px 60px",background:"var(--s1)",borderTop:"1px solid var(--bd)"}}>
    <div style={{maxWidth:1060,margin:"0 auto"}}>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:24,flexWrap:"wrap",gap:12}}>
        <h2 style={{margin:0,fontSize:21,fontWeight:800}}>{t.col.title}</h2>
        <div style={{display:"flex",background:"var(--s2)",borderRadius:10,padding:4,border:"1px solid var(--bd)"}}>
          <button onClick={()=>setSub("games")} style={{padding:"8px 20px",fontSize:13,fontWeight:700,borderRadius:7,border:"none",cursor:"pointer",fontFamily:"inherit",background:sub==="games"?"var(--ac)":"none",color:sub==="games"?"var(--bg)":"var(--tm)",transition:"all 0.2s"}}>{t.col.tabGames}</button>
          <button onClick={()=>setSub("hw")} style={{padding:"8px 20px",fontSize:13,fontWeight:700,borderRadius:7,border:"none",cursor:"pointer",fontFamily:"inherit",background:sub==="hw"?"var(--ac)":"none",color:sub==="hw"?"var(--bg)":"var(--tm)",transition:"all 0.2s"}}>{t.col.tabHW}</button>
        </div>
      </div>
      <div className="fade" key={sub}>
        {sub==="games"&&<GamesTab games={games} onToggle={onToggle} onCond={onCond} covers={covers} coversLoading={coversLoading} customPhotos={customPhotos} onPhoto={onPhoto} gameWanted={gameWanted} onToggleWanted={onToggleWanted} rawgApiKey={rawgApiKey} onSetRawgKey={onSetRawgKey} onAddRAWGGame={onAddRAWGGame} t={t} lang={lang}/>}
        {sub==="hw"&&<HWTab hwOwned={hwOwned} onToggleHW={onToggleHW} hwWanted={hwWanted} onToggleHWWanted={onToggleHWWanted} t={t} lang={lang}/>}
      </div>
    </div>
  </div>);
}

// ─── WISHLIST ──────────────────────────────────────────
function Wishlist({games,onToggle,covers,customPhotos,hwWanted,onToggleHWWanted,gameWanted,onToggleWanted,t}){
  const[sub,setSub]=useState("games");

  // Games wishlist — only explicitly starred games
  const wl=games.filter(g=>!g.owned&&gameWanted[g.id]);
  const gTotal=wl.reduce((a,g)=>a+parseInt((g.price||"$0").replace("$","")),0);

  // Hardware wishlist — collect all wanted items with brand info
  const wantedHW=[];
  HW.forEach(brand=>{
    brand.systems.forEach(sys=>{
      sys.variants.forEach(v=>{
        if(hwWanted[v.id]) wantedHW.push({...v,brandName:brand.name||brand.id,brandColor:brand.color});
      });
    });
  });

  const TabBtn=({k,label,count})=>(
    <button onClick={()=>setSub(k)} style={{padding:"8px 18px",fontSize:13,fontWeight:700,borderRadius:7,border:"none",cursor:"pointer",fontFamily:"inherit",display:"flex",alignItems:"center",gap:6,background:sub===k?"var(--ac)":"none",color:sub===k?"var(--bg)":"var(--tm)",transition:"all 0.2s"}}>
      {label}
      {count>0&&<span style={{background:sub===k?"rgba(0,0,0,0.2)":"var(--acg)",color:sub===k?"inherit":"var(--ac)",borderRadius:10,padding:"0 6px",fontSize:11,fontWeight:800,minWidth:18,textAlign:"center"}}>{count}</span>}
    </button>
  );

  return(
    <div style={{padding:"40px 24px 60px"}}>
      <div style={{maxWidth:1060,margin:"0 auto"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:24,flexWrap:"wrap",gap:12}}>
          <h2 style={{margin:0,fontSize:21,fontWeight:800}}>{t.wish.title}</h2>
          <div style={{display:"flex",background:"var(--s2)",borderRadius:10,padding:4,border:"1px solid var(--bd)"}}>
            <TabBtn k="games" label={t.wish.tabGames} count={wl.length}/>
            <TabBtn k="hw"    label={t.wish.tabHW}    count={wantedHW.length}/>
          </div>
        </div>

        <div className="fade" key={sub}>
          {sub==="games"&&(
            wl.length===0
              ?<div style={{textAlign:"center",padding:"64px 20px",background:"var(--s1)",borderRadius:14,border:"1px solid var(--bd)"}}><div style={{fontSize:52,marginBottom:14}}>⭐</div><div style={{fontSize:16,fontWeight:700,marginBottom:8}}>{t.wish.gameEmpty}</div><div style={{color:"var(--tm)",fontSize:13}}>{t.wish.gameNote}</div></div>
              :<>
                <div style={{background:"var(--s1)",border:"1px solid var(--bd)",borderRadius:10,padding:"14px 18px",marginBottom:20,display:"flex",alignItems:"center",gap:20,flexWrap:"wrap"}}>
                  <div><div style={{fontSize:11,color:"var(--tm)",fontWeight:600}}>{t.wish.pending}</div><div style={{fontSize:22,fontWeight:800}}>{wl.length}</div></div>
                  <div style={{width:1,height:36,background:"var(--bd)"}}/>
                  <div><div style={{fontSize:11,color:"var(--tm)",fontWeight:600}}>{t.wish.total}</div><div style={{fontSize:22,fontWeight:800,color:"var(--ac)"}}>${gTotal}</div></div>
                </div>
                <div style={{display:"flex",flexDirection:"column",gap:10}}>
                  {wl.map(g=>(
                    <div key={g.id} style={{background:"var(--s1)",border:"1px solid var(--bd)",borderRadius:12,padding:"12px 16px",display:"flex",alignItems:"center",gap:14,flexWrap:"wrap"}}>
                      <div style={{width:46,flexShrink:0}}><CoverImg src={customPhotos[g.id]||covers[g.id]} title={g.t}/></div>
                      <div style={{flex:1,minWidth:120}}>
                        <div style={{fontSize:13,fontWeight:700,marginBottom:4}}>{g.t}</div>
                        <div style={{display:"flex",gap:3,flexWrap:"wrap"}}>
                          {g.phys&&<Tag label={t.col.tPhys} textC="#93c5fd" bg="rgba(96,165,250,0.13)"/>}
                          {g.digi&&<Tag label={t.col.tDigi} textC="#c4b5fd" bg="rgba(196,181,253,0.13)"/>}
                          {g.sp&&<Tag label={t.col.tSp} textC="#fde047" bg="rgba(253,224,71,0.13)"/>}
                        </div>
                      </div>
                      <div style={{textAlign:"right",flexShrink:0}}><div style={{fontSize:17,fontWeight:800,color:"var(--ac)"}}>{g.price}</div><div style={{fontSize:9,color:"var(--tm)",fontWeight:600}}>{t.wish.est}</div></div>
                      <a href={`https://www.amazon.com/s?k=${encodeURIComponent(g.t+" PS3")}`} target="_blank" rel="noopener noreferrer" style={{background:"#ff9900",color:"#111",borderRadius:7,padding:"8px 12px",fontSize:12,fontWeight:800,textDecoration:"none",flexShrink:0}}>📦 {t.wish.amazon}</a>
                      <a href={`https://www.ebay.com/sch/i.html?_nkw=${encodeURIComponent(g.t+" PS3")}`} target="_blank" rel="noopener noreferrer" style={{background:"#e53238",color:"#fff",borderRadius:7,padding:"8px 12px",fontSize:12,fontWeight:800,textDecoration:"none",flexShrink:0}}>🛒 {t.wish.ebay}</a>
                      <button onClick={()=>onToggle(g.id)} style={{background:"rgba(74,222,128,0.1)",border:"1px solid rgba(74,222,128,0.3)",color:"#4ade80",borderRadius:7,padding:"8px 10px",fontSize:11,fontWeight:700,cursor:"pointer",flexShrink:0,fontFamily:"inherit"}}>{t.wish.haveIt}</button>
                      <button onClick={()=>onToggleWanted(g.id)} style={{background:"rgba(251,191,36,0.1)",border:"1px solid rgba(251,191,36,0.35)",color:"#fbbf24",borderRadius:7,padding:"8px 10px",fontSize:11,fontWeight:700,cursor:"pointer",flexShrink:0,fontFamily:"inherit"}}>{t.wish.removeWish}</button>
                    </div>
                  ))}
                </div>
                <div style={{marginTop:22,padding:12,background:"var(--s1)",border:"1px solid var(--bd)",borderRadius:10,fontSize:12,color:"var(--tm)"}}>💰 {t.wish.note}</div>
              </>
          )}

          {sub==="hw"&&(
            wantedHW.length===0
              ?<div style={{textAlign:"center",padding:"64px 20px",background:"var(--s1)",borderRadius:14,border:"1px solid var(--bd)"}}><div style={{fontSize:52,marginBottom:14}}>⭐</div><div style={{fontSize:16,fontWeight:700,marginBottom:8}}>{t.wish.hwEmpty}</div><div style={{color:"var(--tm)",fontSize:13}}>{t.wish.hwNote}</div></div>
              :<div style={{display:"flex",flexDirection:"column",gap:10}}>
                {wantedHW.map(v=>{
                  const rc=REG_C[v.region]||"#a1a1aa";
                  const em=TYPE_EMOJI[v.type]||"📦";
                  return(
                    <div key={v.id} style={{background:"var(--s1)",border:`1px solid ${v.brandColor}44`,borderRadius:12,padding:"12px 16px",display:"flex",alignItems:"center",gap:14,flexWrap:"wrap"}}>
                      <div style={{width:46,flexShrink:0,background:`linear-gradient(135deg,${v.brandColor}20,${v.brandColor}08)`,border:`1px solid ${v.brandColor}30`,borderRadius:6,aspectRatio:"3/4",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22}}>
                        {em}
                      </div>
                      <div style={{flex:1,minWidth:130}}>
                        <div style={{fontSize:13,fontWeight:700,marginBottom:5}}>{v.name}</div>
                        <div style={{display:"flex",gap:4,flexWrap:"wrap",alignItems:"center"}}>
                          <span style={{fontSize:9,fontWeight:700,color:rc,background:`${rc}18`,border:`1px solid ${rc}44`,borderRadius:3,padding:"0 5px"}}>{v.region}</span>
                          <span style={{fontSize:10,color:"var(--tm)"}}>{v.year}</span>
                          <span style={{fontSize:9,fontWeight:700,color:v.brandColor,background:`${v.brandColor}18`,border:`1px solid ${v.brandColor}33`,borderRadius:3,padding:"0 5px"}}>{v.brandName}</span>
                          {v.special&&<span style={{fontSize:9,color:"#fde047"}}>⭐</span>}
                        </div>
                      </div>
                      <a href={`https://www.amazon.com/s?k=${encodeURIComponent(v.name)}`} target="_blank" rel="noopener noreferrer" style={{background:"#ff9900",color:"#111",borderRadius:7,padding:"8px 12px",fontSize:12,fontWeight:800,textDecoration:"none",flexShrink:0}}>📦 {t.wish.amazon}</a>
                      <a href={`https://www.ebay.com/sch/i.html?_nkw=${encodeURIComponent(v.name)}`} target="_blank" rel="noopener noreferrer" style={{background:"#e53238",color:"#fff",borderRadius:7,padding:"8px 12px",fontSize:12,fontWeight:800,textDecoration:"none",flexShrink:0}}>🛒 {t.wish.ebay}</a>
                      <button onClick={()=>onToggleHWWanted(v.id)} style={{background:"rgba(251,191,36,0.1)",border:"1px solid rgba(251,191,36,0.35)",color:"#fbbf24",borderRadius:7,padding:"8px 10px",fontSize:11,fontWeight:700,cursor:"pointer",flexShrink:0,fontFamily:"inherit"}}>{t.wish.removeWish}</button>
                    </div>
                  );
                })}
              </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── APP ───────────────────────────────────────────────
export default function App(){
  const[hue,setHue]=useState(230);
  const[tab,setTab]=useState("Noticias");
  const[lang,setLang]=useState("es");
  const[games,setGames]=useState(GAMES_INIT);
  const[covers,setCovers]=useState({});
  const[coversLoading,setCoversLoading]=useState(true);
  const[customPhotos,setCustomPhotos]=useState({});
  const[hwOwned,setHwOwned]=useState({ps3f60na:true,ps3sl:true,ps4na:true,ps4pro:true,ps5std:true,psp3k:true,vita1na:true});
  const[hwWanted,setHwWanted]=useState({});
  const[gameWanted,setGameWanted]=useState({});
  const[rawgApiKey,setRawgApiKey]=useState(import.meta.env.VITE_RAWG_API_KEY||"");
  const[savedMsg,setSavedMsg]=useState(false);
  const[toastMsg,setToastMsg]=useState(null);
  const[toastType,setToastType]=useState('success');
  const showToast=(msg,type='success')=>{setToastMsg(msg);setToastType(type);setTimeout(()=>setToastMsg(null),3000);};
  const saveTimer=useRef(null);
  const importedRef=useRef(false);
  const t=T[lang];
  const th=useMemo(()=>buildTheme(hue),[hue]);
  useEffect(()=>{
    const f=document.createElement("link");f.rel="stylesheet";f.href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700;800&display=swap";document.head.appendChild(f);
    const s=document.createElement("style");s.textContent=`*{box-sizing:border-box;}input::placeholder{color:var(--tm);opacity:1;}input:focus{border-color:var(--bda)!important;}button{transition:transform 0.13s ease;}button:active{transform:scale(0.94);}@keyframes spin{to{transform:rotate(360deg);}}@keyframes fadeUp{from{opacity:0;transform:translateY(10px);}to{opacity:1;transform:translateY(0);}}@keyframes shimmer{0%{background-position:-200% 0;}100%{background-position:200% 0;}}@keyframes slideUp{from{opacity:0;transform:translateY(18px);}to{opacity:1;transform:translateY(0);}}@keyframes pulse{0%,100%{opacity:1;}50%{opacity:0.45;}}@keyframes starPop{0%{transform:scale(1);}35%{transform:scale(1.6);}70%{transform:scale(0.85);}100%{transform:scale(1);}}@keyframes gradShift{0%,100%{background-position:0% 50%;}50%{background-position:100% 50%;}}.fade{animation:fadeUp 0.3s ease both;}::-webkit-scrollbar{height:5px;width:5px;}::-webkit-scrollbar-track{background:var(--bg);}::-webkit-scrollbar-thumb{background:var(--bd);border-radius:3px;}::-webkit-scrollbar-thumb:hover{background:var(--bda);}`;document.head.appendChild(s);
    return()=>{document.head.removeChild(f);document.head.removeChild(s);};
  },[]);
  useEffect(()=>{setCoversLoading(true);fetchCovers(GAMES_INIT).then(u=>setCovers(u||{})).catch(()=>{}).finally(()=>setCoversLoading(false));},[]);
  const toggleOwned=id=>setGames(p=>p.map(g=>g.id===id?{...g,owned:!g.owned,condition:g.owned?null:g.condition}:g));
  const updateCond=(id,condition)=>setGames(p=>p.map(g=>g.id===id?{...g,condition}:g));
  const uploadPhoto=(id,url)=>setCustomPhotos(p=>({...p,[id]:url}));
  const toggleHW=id=>setHwOwned(p=>({...p,[id]:!p[id]}));
  const toggleHWWanted=id=>setHwWanted(p=>({...p,[id]:!p[id]}));
  const toggleGameWanted=id=>setGameWanted(p=>({...p,[id]:!p[id]}));
  // ── PERSISTENCE ────────────────────────────────────────
  // Load saved data on mount
  useEffect(()=>{
    try{
      const saved=localStorage.getItem("gamehub_data");
      if(saved){
        const d=JSON.parse(saved);
        if(d.games&&d.games.length>0)setGames(d.games);
        if(d.hwOwned)setHwOwned(d.hwOwned);
        if(d.hwWanted)setHwWanted(d.hwWanted);
        if(d.gameWanted)setGameWanted(d.gameWanted);
        if(d.rawgApiKey)setRawgApiKey(d.rawgApiKey);
        if(d.hue!==undefined)setHue(d.hue);
        if(d.lang)setLang(d.lang);
        importedRef.current=true;
      }
    }catch(e){console.error("Load error:",e);}
  },[]);

  // Debounced save on every state change
  useEffect(()=>{
    if(!importedRef.current)return;
    clearTimeout(saveTimer.current);
    saveTimer.current=setTimeout(async()=>{
      try{
        localStorage.setItem("gamehub_data",JSON.stringify({games,hwOwned,hwWanted,gameWanted,rawgApiKey,hue,lang}));
        setSavedMsg(true);setTimeout(()=>setSavedMsg(false),2000);showToast(t?.stats?.saved||'Guardado ✓','success');
      }catch{}
    },800);
  },[games,hwOwned,hwWanted,gameWanted,rawgApiKey,hue,lang]);

  // Mark as loaded after first render so saves work
  useEffect(()=>{
    const t=setTimeout(()=>{importedRef.current=true;},500);
    return()=>clearTimeout(t);
  },[]);

  // ── EXPORT / IMPORT / RESET ─────────────────────────
  const exportJSON=()=>{
    const d={games,hwOwned,hwWanted,gameWanted,exportDate:new Date().toISOString()};
    const blob=new Blob([JSON.stringify(d,null,2)],{type:"application/json"});
    const url=URL.createObjectURL(blob);
    const a=document.createElement("a");a.href=url;a.download="gamehub-collection.json";a.click();
    URL.revokeObjectURL(url);
  };
  const exportCSV=()=>{
    const hdr="Título,Año,Género,Consola,Estado,Condición,Precio";
    const rows=games.map(g=>[
      `"${(g.t||"").replace(/"/g,'""')}"`,
      g.y||"",
      `"${(g.g||"").replace(/"/g,'""')}"`,
      `"${(g.console||"").replace(/"/g,'""')}"`,
      g.owned?"Tengo":"Falta",
      g.condition||"",
      g.price||""
    ].join(","));
    const blob=new Blob([[hdr,...rows].join("\n")],{type:"text/csv;charset=utf-8;"});
    const url=URL.createObjectURL(blob);
    const a=document.createElement("a");a.href=url;a.download="gamehub-collection.csv";a.click();
    URL.revokeObjectURL(url);
  };
  const importJSON=file=>{
    const r=new FileReader();
    r.onload=e=>{
      try{
        const d=JSON.parse(e.target.result);
        if(d.games)setGames(d.games);
        if(d.hwOwned)setHwOwned(d.hwOwned);
        if(d.hwWanted)setHwWanted(d.hwWanted);
        if(d.gameWanted)setGameWanted(d.gameWanted);
        alert(t.stats?.importOk||"Imported ✓");
      }catch{alert(t.stats?.importErr||"Invalid file");}
    };
    r.readAsText(file);
  };
  const resetAll=()=>{
    if(!window.confirm(t.stats?.resetConfirm||"Reset all data?"))return;
    setGames(GAMES_INIT);setHwOwned({ps3f60na:true,ps3sl:true,ps4na:true,ps4pro:true,ps5std:true,psp3k:true,vita1na:true});
    setHwWanted({});setGameWanted({});setRawgApiKey("");
    localStorage.removeItem("gamehub_data");
  };

  const addRAWGGame=(rawgGame,platformName)=>{
    setGames(prev=>{
      if(prev.find(g=>g.id===rawgGame.id))return prev;
      const g={
        id:rawgGame.id,
        t:rawgGame.name,
        y:rawgGame.released?parseInt(rawgGame.released.slice(0,4)):null,
        g:(rawgGame.genres||[]).slice(0,2).map(x=>x.name).join(", ")||"Game",
        phys:false,digi:false,sp:false,
        owned:true,price:null,condition:null,console:platformName,
      };
      return[...prev,g];
    });
    // Pre-load cover from RAWG
    if(rawgGame.background_image){setCovers(prev=>({...prev,[rawgGame.id]:rawgGame.background_image}));}
  };
  return(<div style={{...th,fontFamily:"'Space Grotesk',system-ui,sans-serif",background:"var(--bg)",color:"var(--tx)",minHeight:"100vh"}}><Nav hue={hue} setHue={setHue} tab={tab} setTab={setTab} lang={lang} setLang={setLang} t={t}/><Hero games={games} setTab={setTab} t={t}/><div className="fade" key={`${tab}-${lang}`}>{tab==="Noticias"&&<Noticias t={t} lang={lang}/>}{tab==="Colección"&&<Coleccion games={games} onToggle={toggleOwned} onCond={updateCond} covers={covers} coversLoading={coversLoading} customPhotos={customPhotos} onPhoto={uploadPhoto} hwOwned={hwOwned} onToggleHW={toggleHW} hwWanted={hwWanted} onToggleHWWanted={toggleHWWanted} gameWanted={gameWanted} onToggleWanted={toggleGameWanted} rawgApiKey={rawgApiKey} onSetRawgKey={setRawgApiKey} onAddRAWGGame={addRAWGGame} t={t} lang={lang}/>}{tab==="Wishlist"&&<Wishlist games={games} onToggle={toggleOwned} covers={covers} customPhotos={customPhotos} hwWanted={hwWanted} onToggleHWWanted={toggleHWWanted} gameWanted={gameWanted} onToggleWanted={toggleGameWanted} t={t}/>}{tab==="Stats"&&<Stats games={games} hwOwned={hwOwned} hwWanted={hwWanted} gameWanted={gameWanted} onExportJSON={exportJSON} onExportCSV={exportCSV} onImportJSON={importJSON} onReset={resetAll} savedMsg={savedMsg} t={t}/>}</div><footer style={{borderTop:"1px solid var(--bd)",padding:"16px 24px",display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:8}}><span style={{fontSize:12,color:"var(--tm)"}}><span style={{fontWeight:800,color:"var(--tx)"}}>GAMEHUB</span> · {t.footer}</span><span style={{fontSize:11,color:"var(--tm)"}}>{t.phases}</span></footer><Toast msg={toastMsg} type={toastType}/></div>);
}
