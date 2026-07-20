// ===== Config =====
const STORAGE_KEYS = {
    FAVORITES: 'radioFavorites',
    VOLUME: 'radioVolume',
    LAST_STATION: 'radioLastStation',
    THEME: 'radioTheme',
    STATION_HEALTH: 'radioStationHealth'
};

// Initial hint shown to first-time visitors before they've generated any
// playback history of their own on this device. A station keeps this label
// until the device records an actual successful play - after that, real
// experience always wins over this static guess.
const DEFAULT_FLAKY_STATIONS = ['heroradio', 'ghettoradio'];

// How many *consecutive* give-up cycles a previously-unproblematic station
// needs before we warn the user about it. One bad stretch (a server reboot,
// a brief outage) shouldn't earn a station a warning label - two in a row
// is a much stronger signal it's genuinely unreliable right now.
const FLAKY_THRESHOLD = 2;

// Backed-off retry schedule: the first wait is short (catches quick blips
// fast), then each subsequent wait grows so slower-to-recover streams get
// more real time before we give up, capped so a single attempt never waits
// forever. Waits: 5s, 8.5s, 14.5s, 20s, 20s, 20s ≈ 93s total before the
// "please try again" message - long enough to ride out most brief origin
// server hiccups without trapping the user, since the play button stays
// tappable as a cancel button the whole time (see isConnecting below).
const RETRY_BASE_TIMEOUT_MS = 5000;
const RETRY_MAX_TIMEOUT_MS = 20000;
const RETRY_BACKOFF_FACTOR = 1.7;
const MAX_RETRIES = 6;

function nextRetryDelay(attemptNumber) {
    const delay = RETRY_BASE_TIMEOUT_MS * Math.pow(RETRY_BACKOFF_FACTOR, attemptNumber - 1);
    return Math.min(Math.round(delay), RETRY_MAX_TIMEOUT_MS);
}

const stations = {
    classic105: {
        name: 'Classic 105 FM',
        tagline: 'Your Favorite Hits, Live 24/7',
        url: 'https://atunwadigital.streamguys1.com/classic105',
        freq: '105.2 FM',
        icon: '🎵'
    },
    hopefm: {
        name: 'Hope FM',
        tagline: 'Hope FM 93.3 - Inspiring Lives',
        url: 'https://a5.asurahosting.com:7530/radio.mp3',
        freq: '93.3 FM',
        icon: '🙏'
    },
    waumini: {
        name: 'Waumini FM',
        tagline: 'Radio Waumini 88.3 - Inspiring Lives',
        url: 'https://stream.zeno.fm/gvk894g072quv',
        freq: '88.3 FM',
        icon: '✝️'
    },
    kissfm: {
        name: 'Kiss FM',
        tagline: 'Kiss 100 - The Beat of Nairobi',
        url: 'https://atunwadigital.streamguys1.com/kiss100fm',
        freq: '100.3 FM',
        icon: '💋'
    },
    ghettoradio: {
        name: 'Ghetto Radio',
        tagline: 'Ghetto Radio 89.5 - Sauti Ya Mtaa',
        url: 'https://stream.zeno.fm/eghcv7h647zuv.aac',
        freq: '89.5 FM',
        icon: '🎤'
    },
    homeboyz: {
        name: 'Homeboyz Radio',
        tagline: 'HBR 103.5 - Nairobi',
        url: 'https://atunwadigital.streamguys1.com/homeboyzradio',
        freq: '103.5 FM',
        icon: '🎧'
    },
    inooro: {
        name: 'Inooro FM',
        tagline: 'Inooro FM 88.9 - Nairobi',
        url: 'https://inoorofm-atunwadigital.streamguys1.com/inoorofm',
        freq: '88.9 FM',
        icon: '🌾'
    },
    capitalfm: {
        name: 'Capital FM',
        tagline: 'Capital FM 98.4 - Nairobi',
        url: 'https://atunwadigital.streamguys1.com/capitalfm',
        freq: '98.4 FM',
        icon: '💼'
    },
    citizen: {
        name: 'Radio Citizen',
        tagline: 'Radio Citizen 106.7 - Nairobi',
        url: 'https://radiocitizen-atunwadigital.streamguys1.com/radiocitizen',
        freq: '106.7 FM',
        icon: '📰'
    },
    jambo: {
        name: 'Radio Jambo',
        tagline: 'Radio Jambo - Sauti Ya Mwananchi',
        url: 'https://atunwadigital.streamguys1.com/radiojambo',
        freq: 'Live',
        icon: '📣'
    },
    kass: {
        name: 'Kass FM',
        tagline: 'Kass FM 91.0 - Nairobi',
        url: 'https://stream.zeno.fm/mr4w3nu1qzzuv',
        freq: '91.0 FM',
        icon: '🌍'
    },
    ramogi: {
        name: 'Ramogi FM',
        tagline: 'Ramogi FM 101.7 - Nairobi',
        url: 'https://ramogifm-atunwadigital.streamguys1.com/ramogifm',
        freq: '101.7 FM',
        icon: '🎙️'
    },
    family316: {
        name: 'Family Radio 316',
        tagline: 'Family Radio 316 - Nairobi',
        url: 'https://uksoutha.streaming.broadcast.radio:27660/familyradio',
        freq: '103.9 FM',
        icon: '📖'
    },
    musyi: {
        name: 'Musyi FM',
        tagline: 'Musyi FM 102.2 - Nairobi',
        url: 'https://musyifm-atunwadigital.streamguys1.com/musyifm',
        freq: '102.2 FM',
        icon: '🎶'
    },
    truthfm: {
        name: 'Truth FM',
        tagline: 'Truth FM 90.7 - Nairobi',
        url: 'https://atunwadigital.streamguys1.com/truthfm',
        freq: '90.7 FM',
        icon: '⚖️'
    },
    egesa: {
        name: 'Egesa FM',
        tagline: 'Egesa FM 98.6 - Nairobi',
        url: 'https://atunwadigital.streamguys1.com/egesafm',
        freq: '98.6 FM',
        icon: '🌿'
    },
    soundasia: {
        name: 'Sound Asia',
        tagline: 'Sound Asia FM 88.0 - Nairobi',
        url: 'https://stream.zeno.fm/b8axnv3sz6ctv',
        freq: '88.0 FM',
        icon: '🎼'
    },
    radiomaria: {
        name: 'Radio Maria',
        tagline: 'Radio Maria 88.1 - Kenya',
        url: 'https://dreamsiteradiocp5.com/proxy/rmkenyanai?mp=/stream/1/',
        freq: '88.1 FM',
        icon: '🕊️'
    },
    e93: {
        name: 'E 93 FM',
        tagline: 'E 93 FM - Nairobi',
        url: 'https://playerservices.streamtheworld.com/api/livestream-redirect/WEASFM_SC',
        freq: '93.0 FM',
        icon: '🎷'
    },
    chamgei: {
        name: 'Chamgei FM',
        tagline: 'Chamgei FM 90.4 - Nairobi',
        url: 'https://chamgeifm-atunwadigital.streamguys1.com/chamgeifm',
        freq: '90.4 FM',
        icon: '🌄'
    },
    eastfm: {
        name: 'East FM',
        tagline: 'East FM 106.3 - Nairobi',
        url: 'https://eastfm-atunwadigital.streamguys1.com/eastfm',
        freq: '106.3 FM',
        icon: '🌅'
    },
    heroradio: {
        name: 'Hero Radio',
        tagline: 'Hero Radio 99.0 - Nairobi',
        url: 'https://stream.zeno.fm/sekpu50sy2quv',
        freq: '99.0 FM',
        icon: '🦸'
    },
    mulembe: {
        name: 'Mulembe FM',
        tagline: 'Mulembe FM 97.9 - Nairobi',
        url: 'https://atunwadigital.streamguys1.com/mulembefm',
        freq: '97.9 FM',
        icon: '🌻'
    },
    hot96: {
        name: 'Hot 96',
        tagline: 'Hot 96 - Nairobi',
        url: 'https://hot96-atunwadigital.streamguys1.com/hot96',
        freq: '96.0 FM',
        icon: '🔥'
    },
    kbcenglish: {
        name: 'KBC English Service',
        tagline: 'KBC English Service 95.6',
        url: 'https://stream.zeno.fm/c0myzdb71s8uv',
        freq: '95.6 FM',
        icon: '📻'
    },
    nrg: {
        name: 'NRG Radio',
        tagline: 'NRG Radio 97.1 - Nairobi',
        url: 'https://uksouth.streaming.broadcast.radio/nrg',
        freq: '97.1 FM',
        icon: '⚡'
    },
    bahari: {
        name: 'Bahari FM',
        tagline: 'Bahari FM 94.2 - Nairobi',
        url: 'https://atunwadigital.streamguys1.com/baharifm',
        freq: '94.2 FM',
        icon: '🌊'
    },
    sulwe: {
        name: 'Sulwe FM',
        tagline: 'Sulwe FM 89.6 - Nairobi',
        url: 'https://atunwadigital.streamguys1.com/sulwefm',
        freq: '89.6 FM',
        icon: '⭐'
    },
    muuga: {
        name: 'Muuga FM',
        tagline: 'Muuga FM 88.9 - Nairobi',
        url: 'https://atunwadigital.streamguys1.com/muugafm',
        freq: '88.9 FM',
        icon: '🏔️'
    },
    imani: {
        name: 'Imani Radio',
        tagline: 'Imani Radio 88.8 - Kitale',
        url: 'https://stream.zeno.fm/hgaxpnxiqfwuv',
        freq: '88.8 FM',
        icon: '🙌'
    },
    kaya: {
        name: 'Radio Kaya',
        tagline: 'Radio Kaya 93.1',
        url: 'https://usa9-vn.mixstream.net/8084/stream/1/',
        freq: '93.1 FM',
        icon: '🏖️'
    },
    baraka: {
        name: 'Baraka FM',
        tagline: 'Baraka FM 95.5',
        url: 'https://s2.myradiostream.com/5788/stream/1/',
        freq: '95.5 FM',
        icon: '🤲'
    },
    vuuka: {
        name: 'Vuuka FM',
        tagline: 'Vuuka FM - Nairobi',
        url: 'https://atunwadigital.streamguys1.com/vuukafm',
        freq: 'Live',
        icon: '📢'
    },
    wimwaro: {
        name: 'Wimwaro FM',
        tagline: 'Wimwaro FM 93.0 - Nairobi',
        url: 'https://atunwadigital.streamguys1.com/wimwarofm',
        freq: '93.0 FM',
        icon: '🌳'
    },
    kameme: {
        name: 'Kameme FM',
        tagline: 'Kameme FM 101.1 - Nairobi',
        // Stream token extracted from Kameme FM's Zeno.FM page URL
        // (zeno.fm/radio/kameme-fmmn3whr0hx38uv) rather than confirmed by
        // actually hearing audio - the sandbox this was added from can't
        // reach stream.zeno.fm directly to verify. Please do a quick
        // listen-test after this deploys; if it's silent/404s, it's this
        // token that needs correcting, not a station outage.
        url: 'https://stream.zeno.fm/mn3whr0hx38uv',
        freq: '101.1 FM',
        icon: '🗣️'
    }
};

// ===== DOM refs =====
const audioPlayer = document.getElementById('audioPlayer');
const playButton = document.getElementById('playButton');
const status = document.getElementById('status');
const volumeSlider = document.getElementById('volume');
const volumeValue = document.getElementById('volumeValue');
const nowPlaying = document.getElementById('nowPlaying');
const stationName = document.getElementById('stationName');
const stationTagline = document.getElementById('stationTagline');
const stationSelector = document.getElementById('stationSelector');
const stationSearchInput = document.getElementById('stationSearch');
const tabButtons = document.querySelectorAll('.tab-btn');
const themeToggle = document.getElementById('themeToggle');

// ===== Dark mode (persisted, falls back to system preference) =====
function loadTheme() {
    try {
        const saved = localStorage.getItem(STORAGE_KEYS.THEME);
        if (saved === 'dark' || saved === 'light') return saved;
    } catch (e) {
        // localStorage unavailable - fall through to system preference
    }
    return (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
}

function applyTheme(theme) {
    if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggle.textContent = '☀️';
    } else {
        document.documentElement.removeAttribute('data-theme');
        themeToggle.textContent = '🌙';
    }
}

let currentTheme = loadTheme();
applyTheme(currentTheme);

themeToggle.addEventListener('click', () => {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(currentTheme);
    try {
        localStorage.setItem(STORAGE_KEYS.THEME, currentTheme);
    } catch (e) {
        // localStorage unavailable - fail silently
    }
});

// ===== State =====
let currentStation = loadLastStation();
let isPlaying = false;
let streamHealthy = false;
let retryCount = 0;
let watchdogTimer = null;
let favorites = loadFavorites();
let activeTab = 'all';
let searchQuery = '';
// Bumped every time a new playback attempt starts (station switch, manual
// pause, manual replay). Async callbacks (play() rejections, watchdog
// timers) capture the token that was live when they were scheduled and
// no-op if it no longer matches - this stops a stale attempt for a station
// the user has since switched away from from mutating current state.
let playToken = 0;
// Bumped every single time audio.play() is actually called (finer-grained
// than playToken, which only changes on station switch/pause). Needed
// because retryOrGiveUp() itself calls play() again when the watchdog
// fires - that reassigns pendingPlayReject-style promise state under the
// hood, and the *original* play() call's own .catch would otherwise still
// be live with a matching playToken and fire a second, duplicate retry
// cycle on top of the watchdog's own. Only the .catch belonging to the
// most recently issued play() call is allowed to act.
let currentAttempt = 0;
// True while a connect attempt or retry cycle is in flight (as opposed to
// fully idle or actively playing). Drives the "tap to cancel" affordance on
// the play button during long backed-off retries, and lets the error
// handler tell a real in-progress failure apart from a stray idle event.
let isConnecting = false;
let stationHealth = loadStationHealth();

// ===== Favorites (persisted) =====
function loadFavorites() {
    try {
        const raw = localStorage.getItem(STORAGE_KEYS.FAVORITES);
        return raw ? JSON.parse(raw) : [];
    } catch (e) {
        return [];
    }
}

function saveFavorites() {
    try {
        localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
    } catch (e) {
        // localStorage unavailable (private browsing etc) - fail silently
    }
}

function toggleFavorite(key) {
    const idx = favorites.indexOf(key);
    if (idx === -1) {
        favorites.push(key);
    } else {
        favorites.splice(idx, 1);
    }
    saveFavorites();
    renderStations();
}

// ===== Flaky-station flags (persisted, learned from real playback outcomes) =====
// Per-station: { consecutiveFailures, lastFailureAt, lastSuccessAt }
function loadStationHealth() {
    try {
        const raw = localStorage.getItem(STORAGE_KEYS.STATION_HEALTH);
        if (raw !== null) return JSON.parse(raw);
    } catch (e) {
        // localStorage unavailable - fall through to a blank slate
    }
    return {};
}

function saveStationHealth() {
    try {
        localStorage.setItem(STORAGE_KEYS.STATION_HEALTH, JSON.stringify(stationHealth));
    } catch (e) {
        // localStorage unavailable - fail silently
    }
}

function recordStationSuccess(key) {
    const entry = stationHealth[key] || { consecutiveFailures: 0, lastFailureAt: null, lastSuccessAt: null };
    entry.consecutiveFailures = 0;
    entry.lastSuccessAt = Date.now();
    stationHealth[key] = entry;
    saveStationHealth();
}

function recordStationFailure(key) {
    const entry = stationHealth[key] || { consecutiveFailures: 0, lastFailureAt: null, lastSuccessAt: null };
    entry.consecutiveFailures += 1;
    entry.lastFailureAt = Date.now();
    stationHealth[key] = entry;
    saveStationHealth();
}

function isFlakyStation(key) {
    const entry = stationHealth[key];
    if (entry && entry.lastSuccessAt) {
        // We've confirmed this station works on this device at some point -
        // trust real experience over the shipped guess from here on.
        return entry.consecutiveFailures >= FLAKY_THRESHOLD;
    }
    if (entry && entry.consecutiveFailures >= FLAKY_THRESHOLD) return true;
    // No confirmed success yet on this device - fall back to the shipped
    // hint for stations known to be flaky at release time.
    return DEFAULT_FLAKY_STATIONS.includes(key);
}

// Re-renders only if the flaky flag for this station actually changed, so a
// routine successful play doesn't force an unnecessary list rebuild.
function handleStationSuccess(key) {
    const wasFlaky = isFlakyStation(key);
    recordStationSuccess(key);
    if (wasFlaky !== isFlakyStation(key)) renderStations();
}

function handleStationFailure(key) {
    const wasFlaky = isFlakyStation(key);
    recordStationFailure(key);
    if (wasFlaky !== isFlakyStation(key)) renderStations();
}

// ===== Last-played station (persisted) =====
function loadLastStation() {
    try {
        const saved = localStorage.getItem(STORAGE_KEYS.LAST_STATION);
        return (saved && stations[saved]) ? saved : 'classic105';
    } catch (e) {
        return 'classic105';
    }
}

function saveLastStation(key) {
    try {
        localStorage.setItem(STORAGE_KEYS.LAST_STATION, key);
    } catch (e) {
        // localStorage unavailable - fail silently
    }
}

// ===== Station rendering =====
function visibleStationKeys() {
    const keys = Object.keys(stations);
    const query = searchQuery.trim().toLowerCase();

    const filtered = keys.filter(key => {
        if (activeTab === 'favorites' && !favorites.includes(key)) return false;
        if (query) {
            const data = stations[key];
            const haystack = (data.name + ' ' + data.freq).toLowerCase();
            if (!haystack.includes(query)) return false;
        }
        return true;
    });

    return filtered.sort((a, b) => {
        const aFav = favorites.includes(a) ? 0 : 1;
        const bFav = favorites.includes(b) ? 0 : 1;
        if (aFav !== bFav) return aFav - bFav;
        return keys.indexOf(a) - keys.indexOf(b);
    });
}

function renderStations() {
    // Rebuilding via innerHTML wipes scroll position - save it and restore
    // after, so starring a station or switching stations while scrolled
    // down doesn't yank the list back to the top.
    const previousScrollTop = stationSelector.scrollTop;

    stationSelector.innerHTML = '';
    const keys = visibleStationKeys();

    if (keys.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'station-empty';
        if (activeTab === 'favorites' && favorites.length === 0) {
            empty.textContent = 'No favorites yet — tap ☆ on any station to pin it here.';
        } else {
            empty.textContent = `No stations match "${searchQuery}".`;
        }
        stationSelector.appendChild(empty);
        return;
    }

    keys.forEach(key => {
        const data = stations[key];
        const isFav = favorites.includes(key);

        const btn = document.createElement('button');
        btn.className = 'station-btn' + (key === currentStation ? ' active' : '');
        btn.dataset.station = key;
        btn.setAttribute('aria-label', `Play ${data.name}`);

        const star = document.createElement('button');
        star.type = 'button';
        star.className = 'favorite-star' + (isFav ? ' active' : '');
        star.textContent = isFav ? '★' : '☆';
        const starLabel = isFav ? `Remove ${data.name} from favorites` : `Add ${data.name} to favorites`;
        star.title = starLabel;
        star.setAttribute('aria-label', starLabel);
        star.setAttribute('aria-pressed', String(isFav));
        star.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleFavorite(key);
        });

        const icon = document.createElement('span');
        icon.className = 'station-icon';
        icon.textContent = data.icon;

        const details = document.createElement('span');
        details.className = 'station-details';
        details.innerHTML = `
            <span class="station-btn-name">${data.name}</span>
            <span class="station-btn-freq">${data.freq}</span>
            ${isFlakyStation(key) ? '<span class="station-status-note">⚠️ May be down</span>' : ''}
        `;

        btn.appendChild(star);
        btn.appendChild(icon);
        btn.appendChild(details);

        if (isFlakyStation(key)) {
            btn.title = 'This station has been unreliable recently - it may take a few tries to connect';
        }

        btn.addEventListener('click', () => selectStation(key));

        stationSelector.appendChild(btn);
    });

    stationSelector.scrollTop = previousScrollTop;
}

// ===== Search & tabs =====
stationSearchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderStations();
});

tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        activeTab = btn.dataset.tab;
        tabButtons.forEach(b => b.classList.toggle('active', b === btn));
        renderStations();
    });
});

function selectStation(key) {
    if (key === currentStation) return;

    // Invalidate any in-flight play() promise / watchdog timer from the
    // previous station right away, before touching the audio element.
    // Without this, pausing/reassigning src below can reject a pending
    // play() from the old station *after* currentStation has already
    // changed, causing its stale .catch(retryOrGiveUp) to run a reconnect
    // cycle against the new station instead - see the race-condition
    // writeup for the reproduction.
    playToken++;
    stopWatchdog();
    retryCount = 0;
    streamHealthy = false;
    isConnecting = false;

    if (isPlaying) {
        audioPlayer.pause();
        isPlaying = false;
    }

    playButton.classList.remove('connecting');
    playButton.title = 'Play/Pause';

    currentStation = key;
    const data = stations[key];
    saveLastStation(key);

    stationName.textContent = data.name;
    stationTagline.textContent = data.tagline;
    audioPlayer.src = data.url;

    playButton.textContent = '▶️';
    playButton.classList.remove('playing');
    updateStatus(`Ready to play ${data.name}`, '');
    nowPlaying.textContent = data.name;

    renderStations();

    // Auto-play the newly selected station immediately (synchronously,
    // still inside the click handler's call stack) rather than via
    // setTimeout - some mobile browsers only allow audio autoplay when
    // play() is called directly within the user-gesture chain, and an
    // artificial delay can silently break that.
    startPlayback();
}

// ===== Play / pause =====
playButton.addEventListener('click', () => {
    if (isPlaying) {
        playToken++; // invalidate any in-flight watchdog/retry for this attempt
        stopWatchdog();
        retryCount = 0;
        isConnecting = false;
        audioPlayer.pause();
        playButton.textContent = '▶️';
        playButton.classList.remove('playing', 'connecting');
        playButton.title = 'Play/Pause';
        updateStatus('Paused', '');
        nowPlaying.textContent = 'Paused';
        isPlaying = false;
        return;
    }

    if (isConnecting) {
        // The button stays tappable during a long backed-off retry cycle
        // specifically so the user isn't stuck waiting - treat a click here
        // as "cancel" rather than piling a fresh attempt on top.
        playToken++;
        stopWatchdog();
        retryCount = 0;
        isConnecting = false;
        audioPlayer.pause();
        playButton.classList.remove('connecting');
        playButton.textContent = '▶️';
        playButton.title = 'Play/Pause';
        updateStatus(`Ready to play ${stations[currentStation].name}`, '');
        nowPlaying.textContent = stations[currentStation].name;
        return;
    }

    startPlayback();
});

function startPlayback() {
    const data = stations[currentStation];
    const myToken = ++playToken;
    retryCount = 0;
    streamHealthy = false;
    isConnecting = true;

    updateStatus('Connecting to stream...', 'loading');
    playButton.classList.add('connecting');
    playButton.title = 'Connecting - tap to cancel';
    nowPlaying.textContent = 'Connecting...';

    armWatchdog(myToken, RETRY_BASE_TIMEOUT_MS);

    const myAttempt = ++currentAttempt;
    audioPlayer.play().catch(error => {
        if (myToken !== playToken) return; // superseded by a station switch/pause - ignore
        if (myAttempt !== currentAttempt) return; // a newer play() call has since been issued - ignore
        console.error('Playback error:', error);
        retryOrGiveUp(myToken);
    });
}

// ===== Buffering watchdog =====
// If the stream doesn't reach a healthy "playing" state within the current
// wait window, automatically reconnect instead of leaving the user stuck on
// an endless buffer. Every timer/promise callback carries the token that
// was active when it was scheduled, so a callback that resolves after the
// user has switched stations (or paused/cancelled) becomes a no-op instead
// of mutating the wrong station's state.
function armWatchdog(token, delay) {
    stopWatchdog();
    watchdogTimer = setTimeout(() => {
        retryOrGiveUp(token);
    }, delay);
}

function stopWatchdog() {
    if (watchdogTimer) {
        clearTimeout(watchdogTimer);
        watchdogTimer = null;
    }
}

function retryOrGiveUp(token) {
    if (token !== playToken) return; // this attempt has been superseded
    if (streamHealthy) return; // already recovered on its own

    retryCount++;
    const data = stations[currentStation];

    if (retryCount > MAX_RETRIES) {
        stopWatchdog();
        isConnecting = false;
        updateStatus('⚠️ Stream is slow to respond right now. Please try again.', 'error');
        nowPlaying.textContent = 'Connection Error';
        playButton.classList.remove('playing', 'connecting');
        playButton.textContent = '▶️';
        playButton.title = 'Play/Pause';
        isPlaying = false;
        retryCount = 0;
        handleStationFailure(currentStation);
        return;
    }

    updateStatus(`Reconnecting to ${data.name}... (${retryCount}/${MAX_RETRIES})`, 'loading');
    isConnecting = true;
    playButton.classList.add('connecting');

    audioPlayer.pause();
    audioPlayer.src = data.url;
    audioPlayer.load();
    currentAttempt++; // invalidate any still-pending play() promise from the previous attempt
    audioPlayer.play().catch(() => {
        // swallowed - the watchdog timer re-checks health regardless
    });

    armWatchdog(token, nextRetryDelay(retryCount));
}

// ===== Volume control (persisted) =====
function loadVolume() {
    try {
        const raw = localStorage.getItem(STORAGE_KEYS.VOLUME);
        const value = raw !== null ? parseInt(raw, 10) : 70;
        return Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : 70;
    } catch (e) {
        // localStorage unavailable (private browsing, sandboxed iframe, etc.)
        // - fall back instead of throwing, which would otherwise abort the
        // rest of this script and leave the station list unrendered.
        return 70;
    }
}

const initialVolume = loadVolume();
volumeSlider.value = initialVolume;
volumeValue.textContent = initialVolume + '%';
audioPlayer.volume = initialVolume / 100;

volumeSlider.addEventListener('input', (e) => {
    const volume = e.target.value;
    audioPlayer.volume = volume / 100;
    volumeValue.textContent = volume + '%';
    try {
        localStorage.setItem(STORAGE_KEYS.VOLUME, volume);
    } catch (e) {
        // localStorage unavailable - fail silently
    }
});

// ===== Audio element events =====
audioPlayer.addEventListener('waiting', () => {
    streamHealthy = false;
    isConnecting = true;
    playButton.classList.add('connecting');
    updateStatus('Buffering...', 'loading');
    armWatchdog(playToken, RETRY_BASE_TIMEOUT_MS);
});

audioPlayer.addEventListener('playing', () => {
    const data = stations[currentStation];
    streamHealthy = true;
    retryCount = 0;
    isConnecting = false;
    stopWatchdog();

    playButton.textContent = '⏸️';
    playButton.classList.add('playing');
    playButton.classList.remove('connecting');
    playButton.title = 'Play/Pause';
    updateStatus(`🎵 Live - ${data.name} is playing!`, 'playing');
    nowPlaying.textContent = `${data.name} Live`;
    isPlaying = true;

    handleStationSuccess(currentStation);
});

// Unified with the watchdog/retry path (rather than only retrying while
// "mid-connect") so a stream that drops after it was already playing
// successfully also gets auto-reconnected, matching the advertised
// "auto-retry buffering" behavior instead of just showing an error and
// requiring a manual replay click.
audioPlayer.addEventListener('error', (e) => {
    console.error('Stream error:', e);
    streamHealthy = false;

    // Ignore errors while genuinely idle (nothing playing, no attempt in
    // flight) - e.g. a stray event tied to the initial unset <audio> src
    // before the user has ever pressed play.
    if (!isPlaying && !isConnecting) return;

    retryOrGiveUp(playToken);
});

audioPlayer.addEventListener('ended', () => {
    stopWatchdog();
    isConnecting = false;
    playButton.textContent = '▶️';
    playButton.classList.remove('playing', 'connecting');
    playButton.title = 'Play/Pause';
    updateStatus('Stream ended', 'error');
    nowPlaying.textContent = 'Stream Ended';
    isPlaying = false;
});

function updateStatus(message, type = '') {
    status.textContent = message;
    status.className = `status ${type}`;
}

// ===== Keyboard support =====
document.addEventListener('keydown', (e) => {
    if (e.code !== 'Space') return;

    // Don't hijack space when the user is typing into a field (e.g. the
    // station search box) or interacting with a focused button/link that
    // has its own default space behavior.
    const tag = document.activeElement && document.activeElement.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'BUTTON' || tag === 'A') return;

    e.preventDefault();
    playButton.click();
});

// ===== PWA: register service worker =====
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch((err) => {
            console.warn('Service worker registration failed:', err);
        });
    });
}

// ===== Init =====
// Handle app shortcut launches (?view=favorites or ?station=key) so the
// manifest shortcuts actually do something rather than just opening the app.
const launchParams = new URLSearchParams(window.location.search);
const launchStation = launchParams.get('station');
const launchView = launchParams.get('view');

if (launchStation && stations[launchStation]) {
    currentStation = launchStation;
    saveLastStation(launchStation);
}

if (launchView === 'favorites') {
    activeTab = 'favorites';
    tabButtons.forEach(b => b.classList.toggle('active', b.dataset.tab === 'favorites'));
}

renderStations();
stationName.textContent = stations[currentStation].name;
stationTagline.textContent = stations[currentStation].tagline;
nowPlaying.textContent = stations[currentStation].name;
audioPlayer.src = stations[currentStation].url; // fixes: play button previously failed on first click (no src set)
