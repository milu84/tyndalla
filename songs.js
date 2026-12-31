/* =========================================================================
   TYNDALLA — dane albumu i utworów
   -------------------------------------------------------------------------
   To jedyny plik, który trzeba edytować, aby zaktualizować stronę.

   • Daty wpisuj w formacie "RRRR-MM-DD" (np. "2026-11-27").
     Premiera następuje o północy (00:00) czasu polskiego (Europe/Warsaw).
   • Linki wklejaj w całości, razem z "https://".
   • Pusty link ("") = ikona nie zostanie wyświetlona.
   • Kolejność utworów na stronie = kolejność w tablicach SONGS (album) i SINGLES (nowe single).
   • Pusty tytuł ("") w SINGLES = wiersz „w przygotowaniu” z samą datą.
   • desc = krótki opis utworu w dymku po najechaniu na wiersz (pusty = brak dymka).

   Klucze ARTIST_LINKS:
     spotify, youtube        – duże przyciski w sekcji „Słuchaj” i stopka
     youtubeMusic, appleMusic,
     tidal, deezer           – rząd mniejszych ikon w „Słuchaj” i stopka
     tiktok, instagram       – małe ikony social w „Słuchaj” i stopka
   ========================================================================= */

/* Profile artysty — sekcja „Słuchaj” i stopka */
const ARTIST_LINKS = {
  spotify:      "https://open.spotify.com/artist/0JGFNoeDqnC3AvwaSuo7g8",      // profil artysty na Spotify
  youtube:      "https://www.youtube.com/@tyndalla",                           // kanał YouTube
  youtubeMusic: "https://music.youtube.com/channel/UCsPyuC9DOL0tX9XxvUhuzqQ",  // profil w YouTube Music
  appleMusic:   "https://music.apple.com/pl/artist/tyndalla/6834939927",       // profil w Apple Music
  tidal:        "",                                                            // profil w Tidal (ukryty: poprzedni link zwracał 404)
  deezer:       "https://www.deezer.com/artist/428366641",                     // profil w Deezer
  tiktok:       "https://www.tiktok.com/@tyndalla",                            // profil TikTok
  instagram:    "https://www.instagram.com/tyndalla.music/"                    // profil Instagram
};

/* Album — sekcja „Cisza pęka” */
const ALBUM = {
  title: "Cisza pęka",
  releaseDate: "2026-12-25",
  spotify: "https://open.spotify.com/album/4cOXEmnUSQEzosCWiwtHc9",    // link do albumu na Spotify
  youtube: "https://www.youtube.com/playlist?list=PLCw6_T48JoZ8"       // link do playlisty albumu na YouTube
};

/* Utwory — w kolejności na płycie */
const SONGS = [
  { title: "Spirala",         releaseDate: "2026-11-27", spotify: "https://open.spotify.com/track/2rcVaGHnjRom3LKlYak6cn", youtube: "https://www.youtube.com/watch?v=-OW7C6OevY4",
    desc: "Każdy kamień, którym rzucasz, wraca cięższy." },
  { title: "Lepsze jutro",    releaseDate: "2026-11-27", spotify: "https://open.spotify.com/track/1ceauCKpi6QPcYNCYRkhlF", youtube: "https://www.youtube.com/watch?v=OGi4yHfBgeQ",
    desc: "Bezsenna noc, pół życia za mną i jedno pytanie, które wciąż nie daje spać." },
  { title: "Od Zet do Alfy",  releaseDate: "2026-12-04", spotify: "https://open.spotify.com/track/2rHwVoYQPdqTCb9tLtkM8e", youtube: "https://www.youtube.com/watch?v=QI2U0mA1lwA",
    desc: "Tysiąc serc pod zdjęciem i nikt, kto zapyta, o czym marzysz." },
  { title: "Wyprzedzić świt", releaseDate: "2026-12-11", spotify: "https://open.spotify.com/track/35b22QoSvPNydRskEh2o76", youtube: "https://www.youtube.com/watch?v=L3nRglAVHHo",
    desc: "Kilka metrów światła w ciemności – i cały świat na końcu drogi." },
  { title: "Zawsze obok",     releaseDate: "2026-12-18", spotify: "https://open.spotify.com/track/5Z21y6tiss7eotUZ45nwPb", youtube: "https://www.youtube.com/watch?v=7sBXqIIl-V4",
    desc: "Są słowa, które przychodzą za późno. I obecność, która nie odchodzi." },
  { title: "Klepsydra",       releaseDate: "2026-12-25", spotify: "https://open.spotify.com/track/4QgetCVc2dw0y4wkALTayc", youtube: "https://www.youtube.com/watch?v=y57em2BjGnY",
    desc: "Jedna sekunda na mokrym asfalcie i piasek, który zaczął spadać inaczej." },
  { title: "42195",           releaseDate: "2026-12-25", spotify: "https://open.spotify.com/track/6lz0D3W7vOFiuMdbbgfK2t", youtube: "https://www.youtube.com/watch?v=lO4Yuwrnlkg",
    desc: "Na starcie biegniesz nogami. Na mecie – tym, kim jesteś." },
  { title: "Cisza pęka",      releaseDate: "2026-12-25", spotify: "https://open.spotify.com/track/44McBJ0H9gTEWZyWfXbMg2", youtube: "https://www.youtube.com/watch?v=ZaEKkE6mamw",
    desc: "Znam to „nic”. Sam je nosiłem." }
];

/* Nowe single po albumie — premiera w ostatni piątek miesiąca */
const SINGLES = [
  { title: "Zobacz mnie",     releaseDate: "2027-01-29", spotify: "", youtube: "",
    desc: "Sto osób obok i jedno pytanie: kim jestem, kiedy nikt nie patrzy?" },
  { title: "Balast",          releaseDate: "2027-02-26", spotify: "", youtube: "",
    desc: "Im mocniej oddycham, tym mniej mam powietrza – aż w końcu otwieram dłoń." },
  { title: "Wołacz",          releaseDate: "2027-03-26", spotify: "", youtube: "",
    desc: "Ja, mnie, mi, o mnie – a wystarczyło zapytać: jak on miał na imię?" },
  { title: "Dwanaście minut", releaseDate: "2027-04-30", spotify: "", youtube: "",
    desc: "Im dalej od was jestem, tym wyraźniej was widzę – zostawcie światło w kuchni." },
  { title: "",                releaseDate: "2027-05-28", spotify: "", youtube: "", desc: "" },
  { title: "",                releaseDate: "2027-06-25", spotify: "", youtube: "", desc: "" }
];
