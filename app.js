// ===== Config =====
const STORAGE_KEYS = {
    FAVORITES: 'radioFavorites',
    VOLUME: 'radioVolume',
    LAST_STATION: 'radioLastStation',
    THEME: 'radioTheme'
};

const MAX_RETRIES = 4;
const RETRY_TIMEOUT_MS = 5000; // if stream isn't healthy within 5s, auto-retry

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
// Seeded with stations currently confirmed flaky/offline so users see a label
// before clicking, not just after waiting through 4 failed retries. Remove a
// key here (or wait for it to auto-clear on a successful play) once it's
// reliably back up.
let failedStations = new Set(['heroradio', 'ghettoradio']);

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

        const star = document.createElement('span');
        star.className = 'favorite-star' + (isFav ? ' active' : '');
        star.textContent = isFav ? '★' : '☆';
        star.title = isFav ? 'Remove from favorites' : 'Add to favorites';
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
            ${failedStations.has(key) ? '<span class="station-status-note">⚠️ May be down</span>' : ''}
        `;

        btn.appendChild(star);
        btn.appendChild(icon);
        btn.appendChild(details);

        if (failedStations.has(key)) {
            btn.title = 'This station has been unreliable recently - it may take a few tries to connect';
        }

        btn.addEventListener('click', () => selectStation(key));

        stationSelector.appendChild(btn);
    });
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

    stopWatchdog();
    retryCount = 0;
    streamHealthy = false;

    if (isPlaying) {
        audioPlayer.pause();
        isPlaying = false;
    }

    // Make sure the button isn't stuck disabled from a prior retry cycle
    playButton.disabled = false;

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

    // Auto-play the newly selected station
    setTimeout(() => playButton.click(), 300);
}

// ===== Play / pause =====
playButton.addEventListener('click', () => {
    if (isPlaying) {
        stopWatchdog();
        retryCount = 0;
        audioPlayer.pause();
        playButton.textContent = '▶️';
        playButton.classList.remove('playing');
        updateStatus('Paused', '');
        nowPlaying.textContent = 'Paused';
        isPlaying = false;
        return;
    }
    startPlayback();
});

function startPlayback() {
    const data = stations[currentStation];
    retryCount = 0;
    streamHealthy = false;

    updateStatus('Connecting to stream...', 'loading');
    playButton.disabled = true;
    nowPlaying.textContent = 'Connecting...';

    armWatchdog();

    audioPlayer.play().catch(error => {
        console.error('Playback error:', error);
        retryOrGiveUp();
    });
}

// ===== Buffering watchdog =====
// If the stream doesn't reach a healthy "playing" state within RETRY_TIMEOUT_MS,
// automatically reconnect instead of leaving the user stuck on an endless buffer.
function armWatchdog() {
    stopWatchdog();
    watchdogTimer = setTimeout(() => {
        retryOrGiveUp();
    }, RETRY_TIMEOUT_MS);
}

function stopWatchdog() {
    if (watchdogTimer) {
        clearTimeout(watchdogTimer);
        watchdogTimer = null;
    }
}

function retryOrGiveUp() {
    if (streamHealthy) return; // already recovered on its own

    retryCount++;
    const data = stations[currentStation];

    if (retryCount > MAX_RETRIES) {
        stopWatchdog();
        updateStatus('⚠️ Stream is slow to respond right now. Please try again.', 'error');
        nowPlaying.textContent = 'Connection Error';
        playButton.disabled = false;
        playButton.textContent = '▶️';
        playButton.classList.remove('playing');
        isPlaying = false;
        retryCount = 0;
        if (!failedStations.has(currentStation)) {
            failedStations.add(currentStation);
            renderStations();
        }
        return;
    }

    updateStatus(`Reconnecting to ${data.name}... (${retryCount}/${MAX_RETRIES})`, 'loading');
    playButton.disabled = true;

    audioPlayer.pause();
    audioPlayer.src = data.url;
    audioPlayer.load();
    audioPlayer.play().catch(() => {
        // swallowed - the watchdog timer re-checks health regardless
    });

    armWatchdog();
}

// ===== Volume control (persisted) =====
function loadVolume() {
    const raw = localStorage.getItem(STORAGE_KEYS.VOLUME);
    const value = raw !== null ? parseInt(raw, 10) : 70;
    return Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : 70;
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
    updateStatus('Buffering...', 'loading');
    armWatchdog();
});

audioPlayer.addEventListener('playing', () => {
    const data = stations[currentStation];
    streamHealthy = true;
    retryCount = 0;
    stopWatchdog();

    playButton.textContent = '⏸️';
    playButton.classList.add('playing');
    playButton.disabled = false;
    updateStatus(`🎵 Live - ${data.name} is playing!`, 'playing');
    nowPlaying.textContent = `${data.name} Live`;
    isPlaying = true;

    if (failedStations.has(currentStation)) {
        failedStations.delete(currentStation);
        renderStations();
    }
});

audioPlayer.addEventListener('error', (e) => {
    console.error('Stream error:', e);
    streamHealthy = false;

    if (playButton.disabled) {
        // We were mid-connect/retry - let the watchdog handle it
        retryOrGiveUp();
    } else {
        updateStatus('❌ Stream error - Please try again', 'error');
        playButton.disabled = false;
        playButton.textContent = '▶️';
        playButton.classList.remove('playing');
        nowPlaying.textContent = 'Connection Error';
        isPlaying = false;
    }
});

audioPlayer.addEventListener('ended', () => {
    stopWatchdog();
    playButton.textContent = '▶️';
    playButton.classList.remove('playing');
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
    if (e.code === 'Space') {
        e.preventDefault();
        playButton.click();
    }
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
