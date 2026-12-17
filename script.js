const squads = {
  "O‘zbekiston": [
    "Eldor Shomurodov", "Abdukodir Khusanov", "Abbosbek Fayzullaev",
    "Otabek Shukurov", "Jaloliddin Masharipov", "Server Djeparov",
    "Odil Ahmedov", "Igor Sergeev", "Azizbek Turgunboev",
    "Rustam Ashurmatov", "Husniddin Aliqulov"
  ],
  "Argentina": [
    "Lionel Messi", "Ángel Di María", "Lautaro Martínez",
    "Julián Álvarez", "Paulo Dybala", "Enzo Fernández",
    "Alexis Mac Allister", "Rodrigo De Paul", "Cristian Romero",
    "Emiliano Martínez", "Diego Maradona"
  ],
  "Braziliya": [
    "Neymar", "Vinícius Júnior", "Rodrygo", "Raphinha",
    "Ronaldinho", "Ronaldo Nazário", "Pelé", "Kaká",
    "Thiago Silva", "Alisson Becker", "Cafu"
  ],
  "Fransiya": [
    "Kylian Mbappé", "Ousmane Dembélé", "Antoine Griezmann",
    "Olivier Giroud", "N'Golo Kanté", "Paul Pogba",
    "Zinedine Zidane", "Thierry Henry", "Karim Benzema",
    "William Saliba", "Mike Maignan"
  ],
  "Ispaniya": [
    "Lamine Yamal", "Pedri", "Gavi", "Rodri",
    "Dani Olmo", "Nico Williams", "Álvaro Morata",
    "Sergio Ramos", "Andrés Iniesta", "Xavi", "Iker Casillas"
  ],
  "Portugaliya": [
    "Cristiano Ronaldo", "Bruno Fernandes", "Bernardo Silva",
    "Rafael Leão", "João Félix", "Rúben Dias",
    "Diogo Jota", "Vitinha", "Pepe", "Luís Figo", "Deco"
  ],
  "Angliya": [
    "Harry Kane", "Jude Bellingham", "Bukayo Saka",
    "Phil Foden", "Cole Palmer", "Declan Rice",
    "Wayne Rooney", "David Beckham", "Steven Gerrard",
    "Frank Lampard", "John Terry"
  ],
  "Germaniya": [
    "Jamal Musiala", "Florian Wirtz", "Kai Havertz",
    "Toni Kroos", "Thomas Müller", "Manuel Neuer",
    "Miroslav Klose", "Mesut Özil", "Leroy Sané",
    "Joshua Kimmich", "Philipp Lahm"
  ],
  "Italiya": [
    "Gianluigi Donnarumma", "Federico Chiesa", "Nicolò Barella",
    "Alessandro Del Piero", "Francesco Totti", "Andrea Pirlo",
    "Gennaro Gattuso", "Paolo Maldini", "Gianluigi Buffon",
    "Fabio Cannavaro", "Roberto Baggio"
  ],
  "Niderlandiya": [
    "Virgil van Dijk", "Frenkie de Jong", "Memphis Depay",
    "Cody Gakpo", "Arjen Robben", "Robin van Persie",
    "Ruud Gullit", "Marco van Basten", "Dennis Bergkamp",
    "Clarence Seedorf", "Edwin van der Sar"
  ],
  "Xorvatiya": [
    "Luka Modrić", "Ivan Rakitić", "Mateo Kovačić",
    "Joško Gvardiol", "Ivan Perišić", "Mario Mandžukić",
    "Davor Šuker", "Marcelo Brozović", "Dejan Lovren",
    "Vedran Ćorluka", "Darijo Srna"
  ],
  "Belgiya": [
    "Kevin De Bruyne", "Romelu Lukaku", "Eden Hazard",
    "Thibaut Courtois", "Jérémy Doku", "Youri Tielemans",
    "Vincent Kompany", "Jan Vertonghen", "Dries Mertens",
    "Axel Witsel", "Toby Alderweireld"
  ],
  "Urugvay": [
    "Luis Suárez", "Darwin Núñez", "Federico Valverde",
    "Edinson Cavani", "Ronald Araújo", "Diego Forlán",
    "Diego Godín", "José María Giménez", "Rodrigo Bentancur",
    "Giorgian de Arrascaeta", "Fernando Muslera"
  ],
  "Kolumbiya": [
    "James Rodríguez", "Luis Díaz", "Radamel Falcao",
    "Juan Cuadrado", "David Ospina", "Jhon Durán",
    "Carlos Valderrama", "Freddy Rincón", "Yerry Mina",
    "Juan Fernando Quintero", "Richard Ríos"
  ],
  "Marokash": [
    "Achraf Hakimi", "Hakim Ziyech", "Youssef En-Nesyri",
    "Brahim Díaz", "Sofyan Amrabat", "Noussair Mazraoui",
    "Yassine Bounou", "Nayef Aguerd", "Amine Harit",
    "Hakim Ziyech", "Mehdi Benatia"
  ],
  "Yaponiya": [
    "Takefusa Kubo", "Kaoru Mitoma", "Takehiro Tomiyasu",
    "Wataru Endo", "Daichi Kamada", "Shinji Kagawa",
    "Hidetoshi Nakata", "Keisuke Honda", "Takumi Minamino",
    "Maya Yoshida", "Shinji Okazaki"
  ],
  "Janubiy Koreya": [
    "Son Heung-min", "Kim Min-jae", "Lee Kang-in",
    "Hwang Hee-chan", "Park Ji-sung", "Lee Chung-yong",
    "Hwang Ui-jo", "Cho Gue-sung", "Ki Sung-yueng",
    "Cha Bum-kun", "Hong Myung-bo"
  ],
  "AQSH": [
    "Christian Pulisic", "Weston McKennie", "Tim Weah",
    "Tyler Adams", "Clint Dempsey", "Landon Donovan",
    "Tim Howard", "Michael Bradley", "Jozy Altidore",
    "Sergiño Dest", "Gio Reyna"
  ],
  "Senegal": [
    "Sadio Mané", "Kalidou Koulibaly", "Nicolas Jackson",
    "Édouard Mendy", "Ismaïla Sarr", "Idrissa Gueye",
    "El Hadji Diouf", "Papiss Cissé", "Habib Diallo",
    "Pape Matar Sarr", "Boulaye Dia"
  ],
  "Misr": [
    "Mohamed Salah", "Mohamed Elneny", "Omar Marmoush",
    "Ahmed Hegazi", "Mohamed Aboutrika", "Essam El Hadary",
    "Hossam Hassan", "Ahmed Hassan", "Trézéguet",
    "Mostafa Mohamed", "Ramadan Sobhi"
  ]
};

const countryTranslations = {
  uz: {
    "O‘zbekiston": "O‘zbekiston", "Argentina": "Argentina",
    "Braziliya": "Braziliya", "Fransiya": "Fransiya",
    "Ispaniya": "Ispaniya", "Portugaliya": "Portugaliya",
    "Angliya": "Angliya", "Germaniya": "Germaniya",
    "Italiya": "Italiya", "Niderlandiya": "Niderlandiya",
    "Xorvatiya": "Xorvatiya", "Belgiya": "Belgiya",
    "Urugvay": "Urugvay", "Kolumbiya": "Kolumbiya",
    "Marokash": "Marokash", "Yaponiya": "Yaponiya",
    "Janubiy Koreya": "Janubiy Koreya", "AQSH": "AQSH",
    "Senegal": "Senegal", "Misr": "Misr"
  },
  ru: {
    "O‘zbekiston": "Узбекистан", "Argentina": "Аргентина",
    "Braziliya": "Бразилия", "Fransiya": "Франция",
    "Ispaniya": "Испания", "Portugaliya": "Португалия",
    "Angliya": "Англия", "Germaniya": "Германия",
    "Italiya": "Италия", "Niderlandiya": "Нидерланды",
    "Xorvatiya": "Хорватия", "Belgiya": "Бельгия",
    "Urugvay": "Уругвай", "Kolumbiya": "Колумбия",
    "Marokash": "Марокко", "Yaponiya": "Япония",
    "Janubiy Koreya": "Южная Корея", "AQSH": "США",
    "Senegal": "Сенегал", "Misr": "Египет"
  },
  en: {
    "O‘zbekiston": "Uzbekistan", "Argentina": "Argentina",
    "Braziliya": "Brazil", "Fransiya": "France",
    "Ispaniya": "Spain", "Portugaliya": "Portugal",
    "Angliya": "England", "Germaniya": "Germany",
    "Italiya": "Italy", "Niderlandiya": "Netherlands",
    "Xorvatiya": "Croatia", "Belgiya": "Belgium",
    "Urugvay": "Uruguay", "Kolumbiya": "Colombia",
    "Marokash": "Morocco", "Yaponiya": "Japan",
    "Janubiy Koreya": "South Korea", "AQSH": "USA",
    "Senegal": "Senegal", "Misr": "Egypt"
  }
};

const translations = {
  uz: {
    eyebrow: "JAHON FUTBOLI OLAMI",
    title: "Futbol yulduzlarini kashf et",
    subtitle: "20 ta davlatning 220 nafar futbolchisi bir joyda.",
    search: "Futbolchi ismini qidirish...",
    all: "Barcha davlatlar",
    results: "Futbolchilar",
    view: "Profilni ko‘rish",
    more: "Yana ko‘rsatish",
    empty: "Futbolchi topilmadi.",
    profile: "FUTBOLCHI PROFILI",
    country: "Davlat",
    about: "Futbolchi haqida",
    loading: "Ma’lumot yuklanmoqda...",
    noBio: "Hozircha qo‘shimcha ma’lumot topilmadi.",
    wiki: "Wikipedia’da ko‘rish",
    footer: "Futbol — butun dunyoni birlashtiradi.",
    themeLight: "☀️",
    themeDark: "🌙"
  },
  ru: {
    eyebrow: "МИР МИРОВОГО ФУТБОЛА",
    title: "Открой футбольных звёзд",
    subtitle: "220 футболистов из 20 стран в одном месте.",
    search: "Поиск футболиста...",
    all: "Все страны",
    results: "Футболисты",
    view: "Открыть профиль",
    more: "Показать ещё",
    empty: "Футболист не найден.",
    profile: "ПРОФИЛЬ ФУТБОЛИСТА",
    country: "Страна",
    about: "О футболисте",
    loading: "Загрузка информации...",
    noBio: "Дополнительная информация пока не найдена.",
    wiki: "Открыть в Wikipedia",
    footer: "Футбол объединяет весь мир.",
    themeLight: "☀️",
    themeDark: "🌙"
  },
  en: {
    eyebrow: "THE WORLD OF FOOTBALL",
    title: "Discover football stars",
    subtitle: "220 footballers from 20 countries in one place.",
    search: "Search for a footballer...",
    all: "All countries",
    results: "Footballers",
    view: "View profile",
    more: "Show more",
    empty: "No players found.",
    profile: "PLAYER PROFILE",
    country: "Country",
    about: "About the player",
    loading: "Loading information...",
    noBio: "No additional information found yet.",
    wiki: "View on Wikipedia",
    footer: "Football brings the world together.",
    themeLight: "☀️",
    themeDark: "🌙"
  }
};

const flags = {
  "O‘zbekiston": "🇺🇿",
  "Argentina": "🇦🇷",
  "Braziliya": "🇧🇷",
  "Fransiya": "🇫🇷",
  "Ispaniya": "🇪🇸",
  "Portugaliya": "🇵🇹",
  "Angliya": "🏴",
  "Germaniya": "🇩🇪",
  "Italiya": "🇮🇹",
  "Niderlandiya": "🇳🇱",
  "Xorvatiya": "🇭🇷",
  "Belgiya": "🇧🇪",
  "Urugvay": "🇺🇾",
  "Kolumbiya": "🇨🇴",
  "Marokash": "🇲🇦",
  "Yaponiya": "🇯🇵",
  "Janubiy Koreya": "🇰🇷",
  "AQSH": "🇺🇸",
  "Senegal": "🇸🇳",
  "Misr": "🇪🇬"
};

// Har bir davlatdan 11 tadan futbolchi yaratamiz.
const players = Object.entries(squads).flatMap(([country, names]) =>
  names.map(name => ({
    name,
    country,
    flag: flags[country] || "⚽"
  }))
);

const playersGrid = document.getElementById("playersGrid");
const searchInput = document.getElementById("searchInput");
const countryFilter = document.getElementById("countryFilter");
const resultsCount = document.getElementById("resultsCount");
const resultsText = document.getElementById("resultsText");
const emptyMessage = document.getElementById("emptyMessage");
const loadMoreBtn = document.getElementById("loadMoreBtn");
const languageSelect = document.getElementById("language");
const themeBtn = document.getElementById("themeBtn");
const modalBody = document.getElementById("modalBody");

let currentLanguage = "uz";
let visibleCount = 24;
let filteredPlayers = [...players];
let playerImages = {};
let playerSummaries = {};

const playerModal = new bootstrap.Modal(
  document.getElementById("playerModal")
);

function getText(key) {
  return translations[currentLanguage][key];
}

function getCountryName(country) {
  return countryTranslations[currentLanguage][country] || country;
}

function getInitials(name) {
  return name
    .split(" ")
    .map(part => part[0] || "")
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function getWikiTitle(name) {
  return name.replaceAll(" ", "_");
}

function getWikiUrl(name) {
  return `https://en.wikipedia.org/wiki/${encodeURIComponent(getWikiTitle(name))}`;
}

// Wikipedia’dan haqiqiy futbolchi rasmi va qisqa ma’lumotni oladi.
async function loadWikipediaInfo(player) {
  if (playerSummaries[player.name]) {
    return playerSummaries[player.name];
  }

  const url =
    "https://en.wikipedia.org/api/rest_v1/page/summary/" +
    encodeURIComponent(getWikiTitle(player.name));

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Wikipedia ma’lumoti topilmadi");
    }

    const data = await response.json();

    const info = {
      image: data.thumbnail?.source || "",
      bio: data.extract || "",
      url: data.content_urls?.desktop?.page || getWikiUrl(player.name)
    };

    playerSummaries[player.name] = info;
    playerImages[player.name] = info.image;

    return info;
  } catch (error) {
    const info = {
      image: "",
      bio: "",
      url: getWikiUrl(player.name)
    };

    playerSummaries[player.name] = info;
    return info;
  }
}

function createPlayerCard(player) {
  const card = document.createElement("article");
  card.className = "player-card";
  card.tabIndex = 0;

  const photoWrap = document.createElement("div");
  photoWrap.className = "player-photo-wrap";

  const photo = document.createElement("img");
  photo.className = "player-photo";
  photo.alt = player.name;
  photo.loading = "lazy";
  photo.src = playerImages[player.name] || "";

  if (!photo.src || photo.src === window.location.href) {
    photoWrap.style.background =
      "linear-gradient(145deg, #e9f5cb, #dbe3f1)";
  }

  photo.onerror = () => {
    photo.removeAttribute("src");
    photoWrap.innerHTML = "";

    const initials = document.createElement("div");
    initials.textContent = getInitials(player.name);
    initials.style.cssText = `
      height: 100%;
      display: grid;
      place-items: center;
      font-size: 52px;
      font-weight: 900;
      color: #42551b;
    `;

    photoWrap.appendChild(initials);
    photoWrap.style.background =
      "linear-gradient(145deg, #e9f5cb, #dbe3f1)";
  };

  photoWrap.appendChild(photo);

  const chip = document.createElement("span");
  chip.className = "country-chip";
  chip.textContent = `${player.flag} ${getCountryName(player.country)}`;
  photoWrap.appendChild(chip);

  const info = document.createElement("div");
  info.className = "player-info";

  const name = document.createElement("h3");
  name.textContent = player.name;

  const country = document.createElement("p");
  country.className = "player-country";
  country.textContent = `${player.flag} ${getCountryName(player.country)}`;

  const button = document.createElement("button");
  button.className = "view-profile";
  button.type = "button";
  button.textContent = getText("view");

  button.addEventListener("click", () => openPlayerProfile(player));
  card.addEventListener("click", event => {
    if (event.target !== button) {
      openPlayerProfile(player);
    }
  });

  card.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      openPlayerProfile(player);
    }
  });

  info.append(name, country, button);
  card.append(photoWrap, info);

  // Rasmni fon rejimida yuklaymiz.
  if (!playerImages[player.name] && !playerSummaries[player.name]) {
    loadWikipediaInfo(player).then(data => {
      if (data.image && photo.isConnected) {
        photo.src = data.image;
      }
    });
  }

  return card;
}

function renderPlayers() {
  playersGrid.innerHTML = "";

  const visiblePlayers = filteredPlayers.slice(0, visibleCount);

  visiblePlayers.forEach(player => {
    playersGrid.appendChild(createPlayerCard(player));
  });

  resultsCount.textContent = filteredPlayers.length;
  resultsText.textContent = getText("results");

  emptyMessage.classList.toggle("d-none", filteredPlayers.length !== 0);
  loadMoreBtn.classList.toggle(
    "d-none",
    visibleCount >= filteredPlayers.length
  );
  loadMoreBtn.textContent = getText("more");
}

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();
  const selectedCountry = countryFilter.value;

  filteredPlayers = players.filter(player => {
    const matchesName = player.name.toLowerCase().includes(query);
    const matchesCountry =
      selectedCountry === "all" || player.country === selectedCountry;

    return matchesName && matchesCountry;
  });

  visibleCount = 24;
  renderPlayers();
}

function populateCountries() {
  const previousValue = countryFilter.value || "all";

  countryFilter.innerHTML = "";

  const allOption = document.createElement("option");
  allOption.value = "all";
  allOption.textContent = getText("all");
  countryFilter.appendChild(allOption);

  Object.keys(squads).forEach(country => {
    const option = document.createElement("option");
    option.value = country;
    option.textContent =
      `${flags[country]} ${getCountryName(country)}`;

    countryFilter.appendChild(option);
  });

  countryFilter.value =
    previousValue === "all" ||
    Object.hasOwn(squads, previousValue)
      ? previousValue
      : "all";
}

async function openPlayerProfile(player) {
  modalBody.innerHTML = `
    <div class="modal-player">
      <div>
        <img
          id="modalPlayerImage"
          src="${playerImages[player.name] || ""}"
          alt="${player.name}"
        >
      </div>
      <div>
        <span class="modal-label">${getText("profile")}</span>
        <h2>${player.name}</h2>
        <p class="modal-country">
          ${getText("country")}: ${player.flag} ${getCountryName(player.country)}
        </p>
        <h6>${getText("about")}</h6>
        <p class="modal-bio">${getText("loading")}</p>
      </div>
    </div>
  `;

  playerModal.show();

  const data = await loadWikipediaInfo(player);

  const image = document.getElementById("modalPlayerImage");
  const bio = modalBody.querySelector(".modal-bio");

  if (data.image) {
    image.src = data.image;
  } else {
    image.style.display = "none";
  }

  bio.textContent = data.bio || getText("noBio");

  const wikiLink = document.createElement("a");
  wikiLink.className = "wiki-link";
  wikiLink.href = data.url;
  wikiLink.target = "_blank";
  wikiLink.rel = "noopener noreferrer";
  wikiLink.textContent = getText("wiki");

  bio.insertAdjacentElement("afterend", wikiLink);
}

function updateLanguage() {
  const t = getText("title");

  document.documentElement.lang = currentLanguage;
  document.getElementById("eyebrow").textContent = getText("eyebrow");
  document.getElementById("mainTitle").textContent = t;
  document.getElementById("subtitle").textContent = getText("subtitle");
  document.getElementById("footerText").textContent = getText("footer");
  searchInput.placeholder = getText("search");

  populateCountries();
  applyFilters();
}

searchInput.addEventListener("input", applyFilters);
countryFilter.addEventListener("change", applyFilters);

loadMoreBtn.addEventListener("click", () => {
  visibleCount += 24;
  renderPlayers();
});

languageSelect.addEventListener("change", () => {
  currentLanguage = languageSelect.value;
  updateLanguage();
});

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");
  themeBtn.textContent = isDark
    ? translations[currentLanguage].themeLight
    : translations[currentLanguage].themeDark;
});

populateCountries();
renderPlayers();
updateLanguage();