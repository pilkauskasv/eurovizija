/* Eurovizijos balsavimo prototipas
   Veikia tiesiogiai atidarius HTML failus naršyklėje (ir per HTTP, ir per file://). */

function commonsPhoto(file) {
  return 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(file) + '?width=500';
}

function commonsHeart(countryEn) {
  return 'https://commons.wikimedia.org/wiki/Special:FilePath/' +
    encodeURIComponent('Eurovision 2026 white heart - ' + countryEn + '.svg');
}

// Dalyviai (Vienna 2026 finalo eiliškumas)
var PARTICIPANTS = [
  { id: 'dk', num: 1,  flag: '🇩🇰', country: 'Danija',             enCountry: 'Denmark',        artist: 'Søren Torpegaard Lund',              song: 'Før vi går hjem',    photo: commonsPhoto('20260510_Søren_Torpegaard_Lund_NZ92533_2.jpg') },
  { id: 'de', num: 2,  flag: '🇩🇪', country: 'Vokietija',          enCountry: 'Germany',        artist: 'Sarah Engels',                       song: 'Fire',               photo: commonsPhoto('20260510_Sarah_Engels_NZ92709.jpg') },
  { id: 'il', num: 3,  flag: '🇮🇱', country: 'Izraelis',           enCountry: 'Israel',         artist: 'Noam Bettan',                        song: 'Michelle',           photo: commonsPhoto('Noam_Bettan_1_(cropped).jpg') },
  { id: 'be', num: 4,  flag: '🇧🇪', country: 'Belgija',            enCountry: 'Belgium',        artist: 'Essyla',                             song: 'Dancing on the Ice', photo: commonsPhoto('ESC2026_BEL_Eesbeeck_02_(cropped).jpg') },
  { id: 'al', num: 5,  flag: '🇦🇱', country: 'Albanija',           enCountry: 'Albania',        artist: 'Alis',                               song: 'Nân',                photo: commonsPhoto('Alis_representing_Albania_on_the_Turquoise_Carpet_at_the_2026_Eurovision_Song_Contest_in_Vienna_2.jpg') },
  { id: 'gr', num: 6,  flag: '🇬🇷', country: 'Graikija',           enCountry: 'Greece',         artist: 'Akylas',                             song: 'Ferto',              photo: commonsPhoto('20260510_Akylas_NZ92780_(cropped).jpg') },
  { id: 'ua', num: 7,  flag: '🇺🇦', country: 'Ukraina',            enCountry: 'Ukraine',        artist: 'Leléka',                             song: 'Ridnym',             photo: commonsPhoto('20260510_Leleka_NZ93558.jpg') },
  { id: 'au', num: 8,  flag: '🇦🇺', country: 'Australija',         enCountry: 'Australia',      artist: 'Delta Goodrem',                      song: 'Eclipse',            photo: commonsPhoto('ESC_2026_Delta_Goodrem_014_(cropped).jpg') },
  { id: 'rs', num: 9,  flag: '🇷🇸', country: 'Serbija',            enCountry: 'Serbia',         artist: 'Lavina',                             song: 'Kraj mene',          photo: commonsPhoto('ESC_2026_Turquoise_Carpet_Event_Lavina_001.jpg') },
  { id: 'mt', num: 10, flag: '🇲🇹', country: 'Malta',              enCountry: 'Malta',          artist: 'Aidan',                              song: 'Bella',              photo: commonsPhoto('20260510_Aidan_NZ93189.jpg') },
  { id: 'cz', num: 11, flag: '🇨🇿', country: 'Čekija',             enCountry: 'Czechia',        artist: 'Daniel Zizka',                       song: 'Crossroads',         photo: commonsPhoto('Daniel_Zizka_representing_Czechia_on_the_Turquoise_Carpet_at_the_2026_Eurovision_Song_Contest_in_Vienna_3_(cropped)2.jpg') },
  { id: 'bg', num: 12, flag: '🇧🇬', country: 'Bulgarija',          enCountry: 'Bulgaria',       artist: 'Dara',                               song: 'Bangaranga',         photo: commonsPhoto('Bulgaria_-_Dara_-_Eurovision_Song_Contest_2026_by_TheTokl_-_82_(cropped).jpg') },
  { id: 'hr', num: 13, flag: '🇭🇷', country: 'Kroatija',           enCountry: 'Croatia',        artist: 'Lelek',                              song: 'Andromeda',          photo: commonsPhoto('Croatia_-_Lelek_-_Eurovision_Song_Contest_2026_by_TheTokl_-_15_(cropped).jpg') },
  { id: 'gb', num: 14, flag: '🇬🇧', country: 'Jungtinė Karalystė', enCountry: 'United Kingdom', artist: 'Look Mum No Computer',               song: 'Eins, Zwei, Drei',   photo: commonsPhoto('LOOK_MUM_NO_COMPUTER_representing_United_Kingdom_on_the_Turquoise_Carpet_at_the_2026_Eurovision_Song_Contest_in_Vienna_3_(cropped).jpg') },
  { id: 'fr', num: 15, flag: '🇫🇷', country: 'Prancūzija',         enCountry: 'France',         artist: 'Monroe',                             song: 'Regarde!',           photo: commonsPhoto('20260510_Monroe_NZ92637.jpg') },
  { id: 'md', num: 16, flag: '🇲🇩', country: 'Moldova',            enCountry: 'Moldova',        artist: 'Satoshi',                            song: 'Viva, Moldova!',     photo: commonsPhoto('Moldova_-_Satoshi_-_Eurovision_Song_Contest_2026_by_TheTokl_-_25_(cropped).jpg') },
  { id: 'fi', num: 17, flag: '🇫🇮', country: 'Suomija',            enCountry: 'Finland',        artist: 'Linda Lampenius and Pete Parkkonen', song: 'Liekinheitin',       photo: commonsPhoto('20260512_Lampenius_Parkkonen_Z09_6455.jpg') },
  { id: 'pl', num: 18, flag: '🇵🇱', country: 'Lenkija',            enCountry: 'Poland',         artist: 'Alicja',                             song: 'Pray',               photo: commonsPhoto('Alicja_Eurovision_DR2-2026-05-11-0026.jpg') },
  { id: 'lt', num: 19, flag: '🇱🇹', country: 'Lietuva',            enCountry: 'Lithuania',      artist: 'Lion Ceccah',                        song: 'Sólo quiero más',    photo: commonsPhoto('20260510_Lion_Ceccah_NZ92963_(cropped).jpg') },
  { id: 'se', num: 20, flag: '🇸🇪', country: 'Švedija',            enCountry: 'Sweden',         artist: 'Felicia',                            song: 'My System',          photo: commonsPhoto('Melodifestivalen_2026,_deltävling_2,_Göteborg,_presskonferens_lördag,_FELICIA_02_(cropped).jpg') },
  { id: 'cy', num: 21, flag: '🇨🇾', country: 'Kipras',             enCountry: 'Cyprus',         artist: 'Antigoni',                           song: 'Jalla',              photo: commonsPhoto('20260510_Antigoni_NZ92462_(cropped).jpg') },
  { id: 'it', num: 22, flag: '🇮🇹', country: 'Italija',            enCountry: 'Italy',          artist: 'Sal Da Vinci',                       song: 'Per sempre sì',      photo: commonsPhoto('20260510_Sal_Da_Vinci_NZ92859.jpg') },
  { id: 'no', num: 23, flag: '🇳🇴', country: 'Norvegija',          enCountry: 'Norway',         artist: 'Jonas Lovv',                         song: 'Ya Ya Ya',           photo: commonsPhoto('Jonas_Lovv_-_United_by_Music_and_Humanity.JPG') },
  { id: 'ro', num: 24, flag: '🇷🇴', country: 'Rumunija',           enCountry: 'Romania',        artist: 'Alexandra Căpitănescu',              song: 'Choke Me',           photo: commonsPhoto('20260510_alexandra_Căpitănescu_NZ93340.jpg') },
  { id: 'at', num: 25, flag: '🇦🇹', country: 'Austrija',           enCountry: 'Austria',        artist: 'Cosmó',                              song: 'Tanzschein',         photo: commonsPhoto('ESC_2026_Turquoise_Carpet_Event_Cosmó_001.jpg') }
].map(function (p) {
  return {
    id: p.id,
    num: p.num,
    flag: p.flag,
    country: p.country,
    enCountry: p.enCountry,
    artist: p.artist,
    song: p.song,
    photo: p.photo,
    heart: commonsHeart(p.enCountry)
  };
});

// 1–3 vietos privalomos (12, 10, 8), 4–10 vietos pasirinktinės (7, 6, 5, 4, 3, 2, 1).
var PLACES = [
  { title: 'Pasirinkite savo pirmą vietą',    pts: 12, ptsText: 'Ši daina gaus 12 balų', nextLabel: '1 vieta (12 balų)' },
  { title: 'Pasirinkite savo antrą vietą',    pts: 10, ptsText: 'Ši daina gaus 10 balų', nextLabel: '2 vieta (10 balų)' },
  { title: 'Pasirinkite savo trečią vietą',   pts: 8,  ptsText: 'Ši daina gaus 8 balus', nextLabel: '3 vieta (8 balai)' },
  { title: 'Pasirinkite savo ketvirtą vietą', pts: 7,  ptsText: 'Ši daina gaus 7 balus', nextLabel: '4 vieta (7 balai)' },
  { title: 'Pasirinkite savo penktą vietą',   pts: 6,  ptsText: 'Ši daina gaus 6 balus', nextLabel: '5 vieta (6 balai)' },
  { title: 'Pasirinkite savo šeštą vietą',    pts: 5,  ptsText: 'Ši daina gaus 5 balus', nextLabel: '6 vieta (5 balai)' },
  { title: 'Pasirinkite savo septintą vietą', pts: 4,  ptsText: 'Ši daina gaus 4 balus', nextLabel: '7 vieta (4 balai)' },
  { title: 'Pasirinkite savo aštuntą vietą',  pts: 3,  ptsText: 'Ši daina gaus 3 balus', nextLabel: '8 vieta (3 balai)' },
  { title: 'Pasirinkite savo devintą vietą',  pts: 2,  ptsText: 'Ši daina gaus 2 balus', nextLabel: '9 vieta (2 balai)' },
  { title: 'Pasirinkite savo dešimtą vietą',  pts: 1,  ptsText: 'Ši daina gaus 1 balą',  nextLabel: '10 vieta (1 balas)' }
];
var MIN_PICKS = 3;
var MAX_PICKS = PLACES.length;

// Demonstraciniai vartotojai
var DEMO_USERS = [
  { email: 'vartotojas1@pvz.lt', password: 'slaptazodis1', country: 'lt' },
  { email: 'vartotojas2@pvz.lt', password: 'slaptazodis2', country: 'se' }
];

/* ---------- Saugyklos adapteris (su file:// palaikymu) ---------- */
var SESSION_PREFIX = 'EUROVISION_USER:';

function readWindowNameUser() {
  try {
    if (typeof window.name === 'string' && window.name.indexOf(SESSION_PREFIX) === 0) {
      return window.name.slice(SESSION_PREFIX.length) || null;
    }
  } catch (e) {}
  return null;
}

function writeWindowNameUser(email) {
  try {
    window.name = email ? SESSION_PREFIX + email : '';
  } catch (e) {}
}

function storageGet(type, key) {
  try {
    var s = type === 'local' ? window.localStorage : window.sessionStorage;
    return s.getItem(key);
  } catch (e) {
    return null;
  }
}

function storageSet(type, key, val) {
  try {
    var s = type === 'local' ? window.localStorage : window.sessionStorage;
    s.setItem(key, val);
  } catch (e) {}
}

function storageRemove(type, key) {
  try {
    var s = type === 'local' ? window.localStorage : window.sessionStorage;
    s.removeItem(key);
  } catch (e) {}
}

function getUsers() {
  var stored = [];
  try {
    var raw = storageGet('local', 'users');
    if (raw) {
      var parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) stored = parsed;
    }
  } catch (e) {}
  return DEMO_USERS.concat(stored);
}

function getUserRecord(email) {
  return getUsers().find(function (u) {
    return u.email === email;
  });
}

function registerUser(user) {
  var stored = [];
  try {
    var raw = storageGet('local', 'users');
    if (raw) {
      var parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) stored = parsed;
    }
  } catch (e) {}
  stored.push(user);
  storageSet('local', 'users', JSON.stringify(stored));
}

function getUser() {
  return storageGet('session', 'user') || readWindowNameUser() || storageGet('local', 'activeUser');
}

function setUser(email) {
  storageSet('session', 'user', email);
  storageSet('local', 'activeUser', email);
  writeWindowNameUser(email);
}

function clearUser() {
  storageRemove('session', 'user');
  storageRemove('local', 'activeUser');
  writeWindowNameUser('');
}

function getVotes() {
  try {
    return JSON.parse(storageGet('local', 'votes')) || {};
  } catch (e) {
    return {};
  }
}

function saveVote(email, voteMap) {
  var votes = getVotes();
  votes[email] = voteMap;
  storageSet('local', 'votes', JSON.stringify(votes));
}

function findParticipant(id) {
  return PARTICIPANTS.find(function (p) {
    return p.id === id;
  });
}

function formatOrder(num) {
  return String(num).padStart(2, '0');
}

function getInitials(artist) {
  return artist
    .split(/\s+/)
    .slice(0, 2)
    .map(function (part) {
      return part.charAt(0).toUpperCase();
    })
    .join('');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function logout() {
  clearUser();
  window.location.href = 'index.html';
}

function resetDemo() {
  storageRemove('local', 'votes');
  storageRemove('local', 'users');
  clearUser();
  window.location.href = 'index.html';
}

/* ---------- Paveikslėlių atsarginiai variantai (be interneto / klaidos atveju) ---------- */
function attachMediaFallbacks(root) {
  if (!root) return;
  root.querySelectorAll('img.card-photo').forEach(function (img) {
    img.addEventListener('error', function () {
      var wrap = img.parentElement;
      if (!wrap || wrap.querySelector('.photo-fallback')) return;
      var initials = img.getAttribute('data-initials') || '';
      var country = img.getAttribute('data-country') || '';
      img.style.display = 'none';
      var fb = document.createElement('div');
      fb.className = 'photo-fallback';
      fb.innerHTML =
        '<span class="photo-fallback-initials">' + escapeHtml(initials) + '</span>' +
        '<span class="photo-fallback-country">' + escapeHtml(country) + '</span>';
      wrap.appendChild(fb);
    });
  });

  root.querySelectorAll('img.heart-flag').forEach(function (img) {
    img.addEventListener('error', function () {
      var flag = img.getAttribute('data-flag') || '';
      var span = document.createElement('span');
      span.className = 'flag-fallback';
      span.setAttribute('aria-hidden', 'true');
      span.textContent = flag;
      if (img.parentNode) {
        img.parentNode.replaceChild(span, img);
      }
    });
  });
}

function heartHtml(p) {
  return '<img class="heart-flag" src="' + p.heart + '" data-flag="' + escapeHtml(p.flag) + '" alt="" referrerpolicy="no-referrer">';
}

/* ---------- Bendra antraštė ir apačia ---------- */
function setupLayout() {
  var user = getUser();
  var info = document.getElementById('userInfo');
  var loginLink = document.getElementById('loginLink');
  var logoutBtn = document.getElementById('logoutBtn');

  if (user) {
    if (info) info.textContent = user;
    if (loginLink) loginLink.classList.add('hidden');
    if (logoutBtn) logoutBtn.classList.remove('hidden');
  } else {
    if (info) info.textContent = '';
    if (loginLink) loginLink.classList.remove('hidden');
    if (logoutBtn) logoutBtn.classList.add('hidden');
  }

  if (logoutBtn) logoutBtn.onclick = logout;

  var resetBtn = document.getElementById('resetBtn');
  if (resetBtn) resetBtn.onclick = resetDemo;
}

/* ---------- 1. Pradžios puslapis (index.html) ---------- */
function initHome() {
  var box = document.getElementById('participants');
  if (!box) return;

  var countEl = document.getElementById('participantsCount');
  if (countEl) {
    countEl.textContent = PARTICIPANTS.length + ' finalo dainos';
  }

  box.innerHTML = PARTICIPANTS.map(function (p) {
    return (
      '<article class="card participant">' +
        '<div class="card-media">' +
          '<span class="order-badge">' + formatOrder(p.num) + '</span>' +
          '<img class="card-photo" src="' + p.photo + '" alt="' + escapeHtml(p.artist + ' – ' + p.country) + '" data-initials="' + escapeHtml(getInitials(p.artist)) + '" data-country="' + escapeHtml(p.country) + '" loading="lazy" referrerpolicy="no-referrer">' +
        '</div>' +
        '<div class="card-body">' +
          '<div class="country-row">' +
            heartHtml(p) +
            '<span class="country">' + escapeHtml(p.country) + '</span>' +
          '</div>' +
          '<div class="artist">' + escapeHtml(p.artist) + '</div>' +
          '<div class="song">' + escapeHtml(p.song) + '</div>' +
        '</div>' +
      '</article>'
    );
  }).join('');

  attachMediaFallbacks(box);
}

/* ---------- 2. Prisijungimo puslapis (login.html) ---------- */
function initLogin() {
  var form = document.getElementById('loginForm');
  if (!form) return;

  var errorBox = document.getElementById('loginError');
  var okBox = document.getElementById('registerOk');
  var params = new URLSearchParams(window.location.search);
  if (okBox && params.has('registered')) {
    okBox.classList.remove('hidden');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    errorBox.classList.add('hidden');

    var email = document.getElementById('loginEmail').value.trim().toLowerCase();
    var password = document.getElementById('loginPassword').value;

    if (!email || !password) {
      errorBox.textContent = 'Užpildykite visus laukus.';
      errorBox.classList.remove('hidden');
      return;
    }

    var ok = getUsers().some(function (u) {
      return u.email === email && u.password === password;
    });

    if (!ok) {
      errorBox.textContent = 'Neteisingi prisijungimo duomenys. Bandykite dar kartą.';
      errorBox.classList.remove('hidden');
      return;
    }

    setUser(email);
    window.location.href = 'vote.html';
  });
}

/* ---------- 3. Registracijos puslapis (register.html) ---------- */
function initRegister() {
  var form = document.getElementById('registerForm');
  if (!form) return;

  var errorBox = document.getElementById('registerError');
  var select = document.getElementById('country');

  select.innerHTML =
    '<option value="">Pasirinkite savo šalį</option>' +
    PARTICIPANTS.map(function (p) {
      return '<option value="' + p.id + '">' + p.flag + ' ' + escapeHtml(p.country) + '</option>';
    }).join('');

  function showError(msg) {
    errorBox.textContent = msg;
    errorBox.classList.remove('hidden');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    errorBox.classList.add('hidden');

    var email = document.getElementById('registerEmail').value.trim().toLowerCase();
    var password = document.getElementById('registerPassword').value;
    var country = select.value;

    if (!email || !password || !country) {
      showError('Užpildykite visus laukus ir pasirinkite savo šalį.');
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      showError('Įveskite teisingą el. pašto adresą.');
      return;
    }
    if (password.length < 6) {
      showError('Slaptažodį turi sudaryti bent 6 simboliai.');
      return;
    }
    if (getUserRecord(email)) {
      showError('Toks el. paštas jau užregistruotas.');
      return;
    }

    registerUser({ email: email, password: password, country: country });
    window.location.href = 'login.html?registered=1';
  });
}

/* ---------- 4. Balsavimo puslapis (vote.html) ---------- */
function summaryHtml(vote) {
  return Object.entries(vote)
    .sort(function (a, b) {
      return b[1] - a[1];
    })
    .map(function (entry, idx) {
      var id = entry[0];
      var pts = entry[1];
      var p = findParticipant(id);
      if (!p) return '';
      return (
        '<li>' +
          '<span>' +
            '<strong class="summary-place">' + (idx + 1) + '.</strong>' +
            heartHtml(p) +
            ' <span><strong>' + escapeHtml(p.country) + '</strong> – ' + escapeHtml(p.artist) + ' („' + escapeHtml(p.song) + '“)</span>' +
          '</span>' +
          '<strong class="summary-pts">' + pts + ' bal.</strong>' +
        '</li>'
      );
    })
    .join('');
}

function initVote() {
  var voteSection = document.getElementById('voteSection');
  if (!voteSection) return;

  var user = getUser();
  if (!user) {
    window.location.href = 'login.html';
    return;
  }

  var alreadyBox = document.getElementById('alreadyVoted');
  var confirmBox = document.getElementById('confirmBox');
  var resultBox = document.getElementById('resultBox');
  var list = document.getElementById('voteList');
  var morePrompt = document.getElementById('morePrompt');
  var morePromptHint = document.getElementById('morePromptHint');
  var moreYesBtn = document.getElementById('moreYesBtn');
  var moreNoBtn = document.getElementById('moreNoBtn');
  var placeTitle = document.getElementById('placeTitle');
  var placePoints = document.getElementById('placePoints');
  var prevStepBtn = document.getElementById('prevStepBtn');
  var nextStepBtn = document.getElementById('nextStepBtn');
  var stepStatus = document.getElementById('stepStatus');

  var existing = getVotes()[user];
  if (existing) {
    voteSection.classList.add('hidden');
    alreadyBox.classList.remove('hidden');
    document.getElementById('alreadyText').textContent =
      'Jūs jau balsavote. Pakartotinai balsuoti negalima.';
    if (typeof existing === 'object') {
      var alreadyList = document.getElementById('alreadyList');
      alreadyList.innerHTML = summaryHtml(existing);
      attachMediaFallbacks(alreadyList);
    }
    return;
  }

  var record = getUserRecord(user);
  var ownId = record ? record.country : null;
  var own = findParticipant(ownId);
  var ownInfo = document.getElementById('ownInfo');
  if (own && ownInfo) {
    ownInfo.innerHTML =
      '<span>Jūsų šalis:</span> ' +
      heartHtml(own) +
      ' <span>' + escapeHtml(own.country) + '. Už ją balsuoti negalima.</span>';
    attachMediaFallbacks(ownInfo);
  } else if (ownInfo) {
    ownInfo.textContent = '';
  }

  // Pasirinktų šalių masyvas pagal vietas (0 = 1 vieta ... 9 = 10 vieta)
  var picks = [];
  var stepIndex = 0;
  var askingMore = false;

  function buildVoteMap() {
    var voteMap = {};
    picks.forEach(function (id, idx) {
      if (id && idx < PLACES.length) voteMap[id] = PLACES[idx].pts;
    });
    return voteMap;
  }

  function openConfirm() {
    var confirmList = document.getElementById('confirmList');
    confirmList.innerHTML = summaryHtml(buildVoteMap());
    attachMediaFallbacks(confirmList);
    voteSection.classList.add('hidden');
    confirmBox.classList.remove('hidden');
    window.scrollTo(0, 0);
  }

  function advanceAfterPick() {
    // 10-oji vieta (indeksas 9) – balsavimo procesas nutraukiamas automatiškai
    if (stepIndex === MAX_PICKS - 1) {
      askingMore = false;
      openConfirm();
      return;
    }
    // Nuo 3-ios vietos (indeksas >= 2) klausiama, ar balsuoti už dar daugiau šalių
    if (stepIndex >= MIN_PICKS - 1) {
      askingMore = true;
      renderStep();
      window.scrollTo(0, 0);
      return;
    }
    // 1-a ir 2-a vietos iškart pereina prie kitos vietos
    stepIndex += 1;
    askingMore = false;
    renderStep();
    window.scrollTo(0, 0);
  }

  function renderStep() {
    var place = PLACES[stepIndex];
    placeTitle.textContent = place.title;
    placePoints.textContent = place.ptsText;

    if (askingMore) {
      list.classList.add('hidden');
      morePrompt.classList.remove('hidden');
      var nextPlace = PLACES[stepIndex + 1];
      morePromptHint.textContent =
        'Šiuo metu pasirinkote ' + (stepIndex + 1) + ' iš ' + MAX_PICKS + ' šalių. ' +
        'Pasirinkus „Taip“, kita bus ' + nextPlace.nextLabel + '.';
      prevStepBtn.disabled = false;
      nextStepBtn.disabled = true;
      stepStatus.textContent = 'Pasirinkta vietų: ' + picks.length + ' iš ' + MAX_PICKS;
      return;
    }

    morePrompt.classList.add('hidden');
    list.classList.remove('hidden');

    // Anksčiau pasirinktos dainos (ankstesnėse vietose) šiame sąraše nebepasirodo
    var earlierPicks = new Set(picks.slice(0, stepIndex));
    var available = PARTICIPANTS.filter(function (p) {
      return !earlierPicks.has(p.id);
    });
    var currentPick = picks[stepIndex] || null;

    list.innerHTML = available.map(function (p) {
      var isOwn = p.id === ownId;
      var isSelected = !isOwn && p.id === currentPick;
      return (
        '<button type="button"' +
          ' class="vote-item' + (isOwn ? ' own' : '') + (isSelected ? ' selected' : '') + '"' +
          ' data-id="' + p.id + '"' + (isOwn ? ' disabled' : '') + '>' +
          '<div class="card-media">' +
            '<span class="order-badge">' + formatOrder(p.num) + '</span>' +
            (isOwn ? '<span class="own-badge">Jūsų šalis</span>' : '') +
            (isSelected ? '<span class="picked-badge">Pasirinkta</span>' : '') +
            '<img class="card-photo" src="' + p.photo + '" alt="' + escapeHtml(p.artist + ' – ' + p.country) + '" data-initials="' + escapeHtml(getInitials(p.artist)) + '" data-country="' + escapeHtml(p.country) + '" loading="lazy" referrerpolicy="no-referrer">' +
          '</div>' +
          '<div class="card-body">' +
            '<div class="country-row">' +
              heartHtml(p) +
              '<span class="country">' + escapeHtml(p.country) + '</span>' +
            '</div>' +
            '<span class="artist">' + escapeHtml(p.artist) + '</span>' +
            '<span class="song">' + escapeHtml(p.song) + '</span>' +
          '</div>' +
        '</button>'
      );
    }).join('');

    attachMediaFallbacks(list);

    prevStepBtn.disabled = stepIndex === 0;
    nextStepBtn.disabled = !currentPick;
    stepStatus.textContent =
      (stepIndex + 1) + ' vieta iš ' + MAX_PICKS +
      (currentPick ? ' · Pasirinkta' : ' · Pasirinkite dainą');
  }

  list.onclick = function (e) {
    var card = e.target.closest('.vote-item');
    if (!card || card.classList.contains('own') || card.disabled) return;
    var id = card.getAttribute('data-id');

    // Jei keičiamas ankstesnis pasirinkimas ir ši daina buvo vėlesnėse vietose, pašaliname dublikatą
    for (var i = picks.length - 1; i > stepIndex; i--) {
      if (picks[i] === id) picks.splice(i, 1);
    }
    picks[stepIndex] = id;
    advanceAfterPick();
  };

  prevStepBtn.onclick = function () {
    if (askingMore) {
      askingMore = false;
      renderStep();
      return;
    }
    if (stepIndex > 0) {
      stepIndex -= 1;
      askingMore = false;
      renderStep();
      window.scrollTo(0, 0);
    }
  };

  nextStepBtn.onclick = function () {
    if (askingMore || !picks[stepIndex]) return;
    advanceAfterPick();
  };

  moreYesBtn.onclick = function () {
    askingMore = false;
    if (stepIndex < MAX_PICKS - 1) {
      stepIndex += 1;
    }
    renderStep();
    window.scrollTo(0, 0);
  };

  moreNoBtn.onclick = function () {
    askingMore = false;
    picks = picks.slice(0, stepIndex + 1);
    openConfirm();
  };

  document.getElementById('cancelBtn').onclick = function () {
    confirmBox.classList.add('hidden');
    voteSection.classList.remove('hidden');
    askingMore = false;
    stepIndex = Math.max(0, picks.length - 1);
    renderStep();
    window.scrollTo(0, 0);
  };

  document.getElementById('confirmBtn').onclick = function () {
    var voteMap = buildVoteMap();
    saveVote(user, voteMap);
    var resultList = document.getElementById('resultList');
    resultList.innerHTML = summaryHtml(voteMap);
    attachMediaFallbacks(resultList);
    confirmBox.classList.add('hidden');
    resultBox.classList.remove('hidden');
    window.scrollTo(0, 0);
  };

  renderStep();
}

/* ---------- Paleidimas ---------- */
document.addEventListener('DOMContentLoaded', function () {
  setupLayout();
  initHome();
  initLogin();
  initRegister();
  initVote();
});
