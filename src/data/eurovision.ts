export interface Participant {
  id: string;
  num: number;
  flag: string;
  country: string;
  enCountry: string;
  artist: string;
  song: string;
  photo: string;
  heart: string;
}

export interface PlaceDefinition {
  title: string;
  pts: number;
  ptsText: string;
  nextLabel: string;
}

export interface UserAccount {
  email: string;
  password: string;
  country: string;
}

export type VoteMap = Record<string, number>;

function commonsPhoto(file: string): string {
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=500`;
}

function commonsHeart(countryEn: string): string {
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(
    `Eurovision 2026 white heart - ${countryEn}.svg`
  )}`;
}

const RAW_PARTICIPANTS = [
  { id: 'dk', num: 1,  flag: '🇩🇰', country: 'Danija',             enCountry: 'Denmark',        artist: 'Søren Torpegaard Lund',              song: 'Før vi går hjem',    file: '20260510_Søren_Torpegaard_Lund_NZ92533_2.jpg' },
  { id: 'de', num: 2,  flag: '🇩🇪', country: 'Vokietija',          enCountry: 'Germany',        artist: 'Sarah Engels',                       song: 'Fire',               file: '20260510_Sarah_Engels_NZ92709.jpg' },
  { id: 'il', num: 3,  flag: '🇮🇱', country: 'Izraelis',           enCountry: 'Israel',         artist: 'Noam Bettan',                        song: 'Michelle',           file: 'Noam_Bettan_1_(cropped).jpg' },
  { id: 'be', num: 4,  flag: '🇧🇪', country: 'Belgija',            enCountry: 'Belgium',        artist: 'Essyla',                             song: 'Dancing on the Ice', file: 'ESC2026_BEL_Eesbeeck_02_(cropped).jpg' },
  { id: 'al', num: 5,  flag: '🇦🇱', country: 'Albanija',           enCountry: 'Albania',        artist: 'Alis',                               song: 'Nân',                file: 'Alis_representing_Albania_on_the_Turquoise_Carpet_at_the_2026_Eurovision_Song_Contest_in_Vienna_2.jpg' },
  { id: 'gr', num: 6,  flag: '🇬🇷', country: 'Graikija',           enCountry: 'Greece',         artist: 'Akylas',                             song: 'Ferto',              file: '20260510_Akylas_NZ92780_(cropped).jpg' },
  { id: 'ua', num: 7,  flag: '🇺🇦', country: 'Ukraina',            enCountry: 'Ukraine',        artist: 'Leléka',                             song: 'Ridnym',             file: '20260510_Leleka_NZ93558.jpg' },
  { id: 'au', num: 8,  flag: '🇦🇺', country: 'Australija',         enCountry: 'Australia',      artist: 'Delta Goodrem',                      song: 'Eclipse',            file: 'ESC_2026_Delta_Goodrem_014_(cropped).jpg' },
  { id: 'rs', num: 9,  flag: '🇷🇸', country: 'Serbija',            enCountry: 'Serbia',         artist: 'Lavina',                             song: 'Kraj mene',          file: 'ESC_2026_Turquoise_Carpet_Event_Lavina_001.jpg' },
  { id: 'mt', num: 10, flag: '🇲🇹', country: 'Malta',              enCountry: 'Malta',          artist: 'Aidan',                              song: 'Bella',              file: '20260510_Aidan_NZ93189.jpg' },
  { id: 'cz', num: 11, flag: '🇨🇿', country: 'Čekija',             enCountry: 'Czechia',        artist: 'Daniel Zizka',                       song: 'Crossroads',         file: 'Daniel_Zizka_representing_Czechia_on_the_Turquoise_Carpet_at_the_2026_Eurovision_Song_Contest_in_Vienna_3_(cropped)2.jpg' },
  { id: 'bg', num: 12, flag: '🇧🇬', country: 'Bulgarija',          enCountry: 'Bulgaria',       artist: 'Dara',                               song: 'Bangaranga',         file: 'Bulgaria_-_Dara_-_Eurovision_Song_Contest_2026_by_TheTokl_-_82_(cropped).jpg' },
  { id: 'hr', num: 13, flag: '🇭🇷', country: 'Kroatija',           enCountry: 'Croatia',        artist: 'Lelek',                              song: 'Andromeda',          file: 'Croatia_-_Lelek_-_Eurovision_Song_Contest_2026_by_TheTokl_-_15_(cropped).jpg' },
  { id: 'gb', num: 14, flag: '🇬🇧', country: 'Jungtinė Karalystė', enCountry: 'United Kingdom', artist: 'Look Mum No Computer',               song: 'Eins, Zwei, Drei',   file: 'LOOK_MUM_NO_COMPUTER_representing_United_Kingdom_on_the_Turquoise_Carpet_at_the_2026_Eurovision_Song_Contest_in_Vienna_3_(cropped).jpg' },
  { id: 'fr', num: 15, flag: '🇫🇷', country: 'Prancūzija',         enCountry: 'France',         artist: 'Monroe',                             song: 'Regarde!',           file: '20260510_Monroe_NZ92637.jpg' },
  { id: 'md', num: 16, flag: '🇲🇩', country: 'Moldova',            enCountry: 'Moldova',        artist: 'Satoshi',                            song: 'Viva, Moldova!',     file: 'Moldova_-_Satoshi_-_Eurovision_Song_Contest_2026_by_TheTokl_-_25_(cropped).jpg' },
  { id: 'fi', num: 17, flag: '🇫🇮', country: 'Suomija',            enCountry: 'Finland',        artist: 'Linda Lampenius and Pete Parkkonen', song: 'Liekinheitin',       file: '20260512_Lampenius_Parkkonen_Z09_6455.jpg' },
  { id: 'pl', num: 18, flag: '🇵🇱', country: 'Lenkija',            enCountry: 'Poland',         artist: 'Alicja',                             song: 'Pray',               file: 'Alicja_Eurovision_DR2-2026-05-11-0026.jpg' },
  { id: 'lt', num: 19, flag: '🇱🇹', country: 'Lietuva',            enCountry: 'Lithuania',      artist: 'Lion Ceccah',                        song: 'Sólo quiero más',    file: '20260510_Lion_Ceccah_NZ92963_(cropped).jpg' },
  { id: 'se', num: 20, flag: '🇸🇪', country: 'Švedija',            enCountry: 'Sweden',         artist: 'Felicia',                            song: 'My System',          file: 'Melodifestivalen_2026,_deltävling_2,_Göteborg,_presskonferens_lördag,_FELICIA_02_(cropped).jpg' },
  { id: 'cy', num: 21, flag: '🇨🇾', country: 'Kipras',             enCountry: 'Cyprus',         artist: 'Antigoni',                           song: 'Jalla',              file: '20260510_Antigoni_NZ92462_(cropped).jpg' },
  { id: 'it', num: 22, flag: '🇮🇹', country: 'Italija',            enCountry: 'Italy',          artist: 'Sal Da Vinci',                       song: 'Per sempre sì',      file: '20260510_Sal_Da_Vinci_NZ92859.jpg' },
  { id: 'no', num: 23, flag: '🇳🇴', country: 'Norvegija',          enCountry: 'Norway',         artist: 'Jonas Lovv',                         song: 'Ya Ya Ya',           file: 'Jonas_Lovv_-_United_by_Music_and_Humanity.JPG' },
  { id: 'ro', num: 24, flag: '🇷🇴', country: 'Rumunija',           enCountry: 'Romania',        artist: 'Alexandra Căpitănescu',              song: 'Choke Me',           file: '20260510_alexandra_Căpitănescu_NZ93340.jpg' },
  { id: 'at', num: 25, flag: '🇦🇹', country: 'Austrija',           enCountry: 'Austria',        artist: 'Cosmó',                              song: 'Tanzschein',         file: 'ESC_2026_Turquoise_Carpet_Event_Cosmó_001.jpg' },
];

export const PARTICIPANTS: Participant[] = RAW_PARTICIPANTS.map((p) => ({
  id: p.id,
  num: p.num,
  flag: p.flag,
  country: p.country,
  enCountry: p.enCountry,
  artist: p.artist,
  song: p.song,
  photo: commonsPhoto(p.file),
  heart: commonsHeart(p.enCountry),
}));

export const PLACES: PlaceDefinition[] = [
  { title: 'Pasirinkite savo pirmą vietą',    pts: 12, ptsText: 'Ši daina gaus 12 balų', nextLabel: '1 vieta (12 balų)' },
  { title: 'Pasirinkite savo antrą vietą',    pts: 10, ptsText: 'Ši daina gaus 10 balų', nextLabel: '2 vieta (10 balų)' },
  { title: 'Pasirinkite savo trečią vietą',   pts: 8,  ptsText: 'Ši daina gaus 8 balus', nextLabel: '3 vieta (8 balai)' },
  { title: 'Pasirinkite savo ketvirtą vietą', pts: 7,  ptsText: 'Ši daina gaus 7 balus', nextLabel: '4 vieta (7 balai)' },
  { title: 'Pasirinkite savo penktą vietą',   pts: 6,  ptsText: 'Ši daina gaus 6 balus', nextLabel: '5 vieta (6 balai)' },
  { title: 'Pasirinkite savo šeštą vietą',    pts: 5,  ptsText: 'Ši daina gaus 5 balus', nextLabel: '6 vieta (5 balai)' },
  { title: 'Pasirinkite savo septintą vietą', pts: 4,  ptsText: 'Ši daina gaus 4 balus', nextLabel: '7 vieta (4 balai)' },
  { title: 'Pasirinkite savo aštuntą vietą',  pts: 3,  ptsText: 'Ši daina gaus 3 balus', nextLabel: '8 vieta (3 balai)' },
  { title: 'Pasirinkite savo devintą vietą',  pts: 2,  ptsText: 'Ši daina gaus 2 balus', nextLabel: '9 vieta (2 balai)' },
  { title: 'Pasirinkite savo dešimtą vietą',  pts: 1,  ptsText: 'Ši daina gaus 1 balą',  nextLabel: '10 vieta (1 balas)' },
];

export const MIN_PICKS = 3;
export const MAX_PICKS = PLACES.length;

export const DEMO_USERS: UserAccount[] = [
  { email: 'vartotojas1@pvz.lt', password: 'slaptazodis1', country: 'lt' },
  { email: 'vartotojas2@pvz.lt', password: 'slaptazodis2', country: 'se' },
];

export function findParticipant(id: string | null | undefined): Participant | undefined {
  if (!id) return undefined;
  return PARTICIPANTS.find((p) => p.id === id);
}

export function formatOrder(num: number): string {
  return String(num).padStart(2, '0');
}
