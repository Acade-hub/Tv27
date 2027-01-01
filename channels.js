const DEFAULT_CHANNELS = [
  {
    id: "ecuavisa",
    name: "Ecuavisa",
    abbr: "ECV",
    category: "Nacional",
    city: "Guayaquil / Quito",
    description: "Canal nacional con noticias, entretenimiento y producción ecuatoriana.",
    streamUrl: "",
    officialUrl: "https://www.ecuavisa.com/envivo"
  },
  {
    id: "teleamazonas",
    name: "Teleamazonas",
    abbr: "TA",
    category: "Nacional",
    city: "Quito / Guayaquil",
    description: "Cadena nacional de televisión abierta con noticieros y deportes.",
    streamUrl: "",
    officialUrl: "https://www.teleamazonas.com/envivo/"
  },
  {
    id: "tc",
    name: "TC Televisión",
    abbr: "TC",
    category: "Nacional",
    city: "Guayaquil",
    description: "Señal nacional de noticias, variedades y entretenimiento familiar.",
    streamUrl: "",
    officialUrl: "https://www.tctelevision.com/en-vivo/"
  },
  {
    id: "rts",
    name: "RTS",
    abbr: "RTS",
    category: "Nacional",
    city: "Guayaquil",
    description: "Red Telesistema, programación nacional de noticias y entretenimiento.",
    streamUrl: "",
    officialUrl: "https://www.rts.com.ec/envivo/"
  },
  {
    id: "ecuadortv",
    name: "Ecuador TV",
    abbr: "ETV",
    category: "Nacional",
    city: "Quito",
    description: "Televisión pública del Ecuador con contenido cultural e informativo.",
    streamUrl: "",
    officialUrl: "https://www.ecuadortv.ec/"
  },
  {
    id: "gamavision",
    name: "Gamavisión",
    abbr: "GMV",
    category: "Nacional",
    city: "Quito",
    description: "Canal de señal abierta con noticias, deportes y telenovelas.",
    streamUrl: "",
    officialUrl: "https://www.gamavision.com.ec/"
  },
  {
    id: "telerama",
    name: "Telerama",
    abbr: "TR",
    category: "Regional",
    city: "Cuenca",
    description: "Señal regional desde el Austro ecuatoriano con noticias y cultura.",
    streamUrl: "",
    officialUrl: "https://www.telerama.ec/"
  },
  {
    id: "oromar",
    name: "Oromar TV",
    abbr: "ORO",
    category: "Regional",
    city: "Manta",
    description: "Canal manabita con cobertura regional y nacional.",
    streamUrl: "",
    officialUrl: "https://oromartv.com/envivo/"
  },
  {
    id: "tvlegislativa",
    name: "Asamblea Nacional TV",
    abbr: "ANT",
    category: "Noticias",
    city: "Quito",
    description: "Transmisiones oficiales del pleno y comisiones legislativas.",
    streamUrl: "",
    officialUrl: "https://www.asambleanacional.gob.ec/"
  }
];

function getChannels() {
  const saved = localStorage.getItem("tv_ec_channels");
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      return [...DEFAULT_CHANNELS];
    }
  }
  return [...DEFAULT_CHANNELS];
}

function saveChannels(list) {
  localStorage.setItem("tv_ec_channels", JSON.stringify(list));
}
