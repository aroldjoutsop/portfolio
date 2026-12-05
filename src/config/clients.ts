// Organisations réelles pour lesquelles / avec lesquelles Arol a travaillé.
// Données neutres (mêmes noms en FR/EN) — le libellé de section est dans src/i18n.
// `logo` : chemin sous /public (ex. "/assets/images/clients/afd.svg"). Sans logo, le nom court est affiché.
export interface Client {
  name: string;
  short: string;
  logo?: string;
}

export const clientsConfig: { items: Client[] } = {
  items: [
    { name: "Ministère des Finances du Cameroun", short: "MINFI" },
    { name: "Agence Française de Développement", short: "AFD" },
    { name: "U.S. Government", short: "U.S. Government" },
    { name: "Folio Travel & Education Services", short: "Folio Travel" },
    { name: "Folio E-School", short: "Folio E-School" },
    { name: "NKWEL", short: "NKWEL" },
    { name: "Saah Auto · Groupe Dema Residence", short: "Saah Auto" },
    { name: "Conops", short: "Conops" },
    { name: "Université Alassane Ouattara", short: "UAO" },
  ],
};
