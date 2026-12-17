// Cidades das Viagens de Paulo. A mesma cidade aparece em mais de uma
// viagem: a história fica em journeys-data.ts, e os ensinamentos, em
// teachings-journeys.ts.
export type City = {
  name: string;
  // Nome curto que cabe no mapa.
  short: string;
  today: string;
  // [longitude, latitude] do sítio antigo.
  at: [number, number];
};

export const CITIES: Record<string, City> = {
  "antioquia-da-siria": {
    name: "Antioquia da Síria",
    short: "Antioquia",
    today: "Antakya, na Turquia",
    at: [36.16, 36.2],
  },
  salamina: {
    name: "Salamina",
    short: "Salamina",
    today: "Ruínas perto de Famagusta, em Chipre",
    at: [33.9, 35.18],
  },
  pafos: {
    name: "Pafos",
    short: "Pafos",
    today: "Paphos, em Chipre",
    at: [32.41, 34.76],
  },
  perge: {
    name: "Perge",
    short: "Perge",
    today: "Ruínas perto de Antália, na Turquia",
    at: [30.85, 36.96],
  },
  "antioquia-da-pisidia": {
    name: "Antioquia da Pisídia",
    short: "Antioquia (Pisídia)",
    today: "Ruínas perto de Yalvaç, na Turquia",
    at: [31.19, 38.31],
  },
  iconio: {
    name: "Icônio",
    short: "Icônio",
    today: "Konya, na Turquia",
    at: [32.48, 37.87],
  },
  listra: {
    name: "Listra",
    short: "Listra",
    today: "Colina perto de Hatunsaray, na Turquia",
    at: [32.34, 37.58],
  },
  derbe: {
    name: "Derbe",
    short: "Derbe",
    today: "Colina de Kerti Hüyük, na Turquia",
    at: [33.36, 37.35],
  },
  atalia: {
    name: "Atália",
    short: "Atália",
    today: "Antália, na Turquia",
    at: [30.7, 36.88],
  },
  troade: {
    name: "Trôade",
    short: "Trôade",
    today: "Ruínas perto de Dalyan, na Turquia",
    at: [26.16, 39.75],
  },
  filipos: {
    name: "Filipos",
    short: "Filipos",
    today: "Ruínas perto de Kavala, na Grécia",
    at: [24.28, 41.01],
  },
  tessalonica: {
    name: "Tessalônica",
    short: "Tessalônica",
    today: "Salônica, na Grécia",
    at: [22.94, 40.64],
  },
  bereia: {
    name: "Bereia",
    short: "Bereia",
    today: "Veria, na Grécia",
    at: [22.2, 40.52],
  },
  atenas: {
    name: "Atenas",
    short: "Atenas",
    today: "Atenas, na Grécia",
    at: [23.73, 37.98],
  },
  corinto: {
    name: "Corinto",
    short: "Corinto",
    today: "Antiga Corinto, na Grécia",
    at: [22.88, 37.91],
  },
  efeso: {
    name: "Éfeso",
    short: "Éfeso",
    today: "Ruínas perto de Selçuk, na Turquia",
    at: [27.34, 37.94],
  },
  cesareia: {
    name: "Cesareia",
    short: "Cesareia",
    today: "Cesareia Marítima, em Israel",
    at: [34.89, 32.5],
  },
  mileto: {
    name: "Mileto",
    short: "Mileto",
    today: "Ruínas perto de Balat, na Turquia",
    at: [27.28, 37.53],
  },
  patara: {
    name: "Pátara",
    short: "Pátara",
    today: "Ruínas perto de Gelemiş, na Turquia",
    at: [29.31, 36.26],
  },
  tiro: {
    name: "Tiro",
    short: "Tiro",
    today: "Sour, no Líbano",
    at: [35.2, 33.27],
  },
  jerusalem: {
    name: "Jerusalém",
    short: "Jerusalém",
    today: "Jerusalém",
    at: [35.23, 31.78],
  },
  sidom: {
    name: "Sidom",
    short: "Sidom",
    today: "Saida, no Líbano",
    at: [35.37, 33.56],
  },
  mirra: {
    name: "Mirra",
    short: "Mirra",
    today: "Demre, na Turquia",
    at: [29.98, 36.26],
  },
  "bons-portos": {
    name: "Bons Portos, em Creta",
    short: "Creta",
    today: "Kali Limenes, na ilha de Creta, na Grécia",
    at: [24.8, 34.93],
  },
  malta: {
    name: "Malta",
    short: "Malta",
    today: "Ilha de Malta",
    at: [14.4, 35.95],
  },
  siracusa: {
    name: "Siracusa",
    short: "Siracusa",
    today: "Siracusa, na Sicília, na Itália",
    at: [15.29, 37.06],
  },
  regio: {
    name: "Régio",
    short: "Régio",
    today: "Reggio Calabria, na Itália",
    at: [15.65, 38.11],
  },
  puteoli: {
    name: "Putéoli",
    short: "Putéoli",
    today: "Pozzuoli, na Itália",
    at: [14.12, 40.82],
  },
  roma: {
    name: "Roma",
    short: "Roma",
    today: "Roma, na Itália",
    at: [12.5, 41.9],
  },
};
