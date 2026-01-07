// State
let state = {
    goal: localStorage.getItem('user-small-goal') || '專注於此刻',
    isEditing: false,
    isDarkMode: window.matchMedia('(prefers-color-scheme: dark)').matches,
    isFullscreen: false,
    showStopwatch: false,
    stopwatch: {
        isRunning: false,
        time: 0, // ms
        startTime: 0,
        laps: [],
        timerId: null
    }
};

// DOM Elements
const els = {
    body: document.body,
    themeBtn: document.getElementById('theme-btn'),
    sunIcon: document.querySelector('.sun-icon'),
    moonIcon: document.querySelector('.moon-icon'),
    fullscreenBtn: document.getElementById('fullscreen-btn'),
    maxIcon: document.querySelector('.max-icon'),
    minIcon: document.querySelector('.min-icon'),
    goalInput: document.getElementById('goal-input'),
    goalDisplay: document.getElementById('goal-display'),
    timeText: document.querySelector('.time-text'),
    dateText: document.querySelector('.date-text'),
    swToggleBtn: document.getElementById('stopwatch-toggle-btn'),
    stopwatch: document.getElementById('stopwatch'),
    swCloseBtn: document.getElementById('stopwatch-close-btn'),
    swTime: document.querySelector('.stopwatch-time'),
    swStart: document.getElementById('sw-start'),
    playIcon: document.querySelector('.play-icon'),
    pauseIcon: document.querySelector('.pause-icon'),
    swReset: document.getElementById('sw-reset'),
    swLap: document.getElementById('sw-lap'),
    lapsList: document.getElementById('laps-list'),
    statusDot: document.querySelector('.status-dot')
};

// Initialize
function init() {
    updateThemeUI();
    renderGoal(); // Initial render
    
    // Clock tick
    setInterval(updateClock, 1000);
    updateClock();

    // Event Listeners
    els.themeBtn.addEventListener('click', toggleTheme);
    els.fullscreenBtn.addEventListener('click', toggleFullscreen);
    els.swToggleBtn.addEventListener('click', toggleStopwatch);
    els.swCloseBtn.addEventListener('click', () => { state.showStopwatch = false; updateStopwatchUI(); });
    
    // Goal Interaction
    els.goalDisplay.addEventListener('click', () => {
        state.isEditing = true;
        renderGoal();
        setTimeout(() => els.goalInput.focus(), 0);
    });

    els.goalInput.addEventListener('blur', () => {
        state.isEditing = false;
        if(state.goal.trim() === '') state.goal = '專注於此刻';
        localStorage.setItem('user-small-goal', state.goal);
        renderGoal();
    });

    els.goalInput.addEventListener('keydown', (e) => {
        if(e.key === 'Enter') {
            els.goalInput.blur();
        }
    });

    els.goalInput.addEventListener('input', (e) => {
        state.goal = e.target.value;
    });

    // Stopwatch Listeners
    els.swStart.addEventListener('click', toggleTimer);
    els.swReset.addEventListener('click', resetTimer);
    els.swLap.addEventListener('click', lapTimer);

    // Keyboard
    window.addEventListener('keydown', (e) => {
        if (e.key.toLowerCase() === 'f') toggleFullscreen();
    });

    // Fullscreen change
    document.addEventListener('fullscreenchange', () => {
        state.isFullscreen = !!document.fullscreenElement;
        updateFullscreenUI();
    });

    updateStopwatchUI();
    
    // Initial render of stopwatch time
    els.swTime.innerHTML = formatStopwatchTime(0);
}

// Actions
function toggleTheme() {
    state.isDarkMode = !state.isDarkMode;
    updateThemeUI();
}

function updateThemeUI() {
    if (state.isDarkMode) {
        els.body.classList.remove('light-mode');
        els.body.classList.add('dark-mode');
        els.sunIcon.style.display = 'block';
        els.moonIcon.style.display = 'none';
        els.swToggleBtn.classList.add('btn-dark-active');
    } else {
        els.body.classList.remove('dark-mode');
        els.body.classList.add('light-mode');
        els.sunIcon.style.display = 'none';
        els.moonIcon.style.display = 'block';
    }
    updateStopwatchUI(); // refresh style if needed
}

function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {
            console.error(`Error attempting to enable full-screen mode: ${err.message}`);
        });
    } else {
        document.exitFullscreen();
    }
}

function updateFullscreenUI() {
    if (state.isFullscreen) {
        els.maxIcon.style.display = 'none';
        els.minIcon.style.display = 'block';
    } else {
        els.maxIcon.style.display = 'block';
        els.minIcon.style.display = 'none';
    }
}

function renderGoal() {
    if (state.isEditing) {
        els.goalInput.classList.remove('hidden');
        els.goalDisplay.classList.add('hidden');
        els.goalInput.value = state.goal === '專注於此刻' ? '' : state.goal;
    } else {
        els.goalInput.classList.add('hidden');
        els.goalDisplay.classList.remove('hidden');
        els.goalDisplay.textContent = state.goal;
    }
}

function updateClock() {
    const now = new Date();
    // Time: HH:MM:SS
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const s = String(now.getSeconds()).padStart(2, '0');
    els.timeText.textContent = `${h}:${m}:${s}`;

    // Date
    const days = ['日', '一', '二', '三', '四', '五', '六'];
    const month = now.getMonth() + 1;
    const date = now.getDate();
    const day = days[now.getDay()];
    // Original: 1月1日 星期一
    // React requested: Month Day Weekday (No Year).
    els.dateText.textContent = `${month}月${date}日 星期${day}`;
}

function toggleStopwatch() {
    state.showStopwatch = !state.showStopwatch;
    updateStopwatchUI();
}

function updateStopwatchUI() {
    if (state.showStopwatch) {
        els.stopwatch.classList.remove('hidden');
        els.swToggleBtn.classList.add('btn-active');
    } else {
        els.stopwatch.classList.add('hidden');
        els.swToggleBtn.classList.remove('btn-active');
    }
}

// Stopwatch Logic
function toggleTimer() {
    if (state.stopwatch.isRunning) {
        // Pause
        clearInterval(state.stopwatch.timerId);
        state.stopwatch.isRunning = false;
    } else {
        // Start
        state.stopwatch.isRunning = true;
        // Adjust startTime to account for accumulated time if paused previously
        // Actually simpler: just store accumulated time and increment
        // But for precision, we usually track start timestamp.
        // Let's stick to the 10ms interval adding approach matching React version simplicity
        state.stopwatch.timerId = setInterval(() => {
            state.stopwatch.time += 10;
            renderStopwatchTime();
        }, 10);
    }
    updateTimerControls();
}

function resetTimer() {
    clearInterval(state.stopwatch.timerId);
    state.stopwatch.isRunning = false;
    state.stopwatch.time = 0;
    state.stopwatch.laps = [];
    renderStopwatchTime();
    renderLaps();
    updateTimerControls();
}

function lapTimer() {
    if (!state.stopwatch.isRunning && state.stopwatch.time === 0) return;
    
    state.stopwatch.laps.push(state.stopwatch.time);
    renderLaps();
    
    // Auto scroll
    els.lapsList.scrollTop = els.lapsList.scrollHeight;
}

function updateTimerControls() {
    if (state.stopwatch.isRunning) {
        els.playIcon.classList.add('hidden');
        els.pauseIcon.classList.remove('hidden');
        els.swStart.classList.remove('start-mode');
        els.swStart.classList.add('pause-mode');
        els.statusDot.classList.add('active');
        els.swLap.disabled = false;
    } else {
        els.playIcon.classList.remove('hidden');
        els.pauseIcon.classList.add('hidden');
        els.swStart.classList.add('start-mode');
        els.swStart.classList.remove('pause-mode');
        els.statusDot.classList.remove('active');
        if (state.stopwatch.time === 0) {
             els.swLap.disabled = true;
        } else {
             els.swLap.disabled = false;
        }
    }
}

function renderStopwatchTime() {
    els.swTime.innerHTML = formatStopwatchTime(state.stopwatch.time);
}

function formatStopwatchTime(ms) {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const centiseconds = Math.floor((ms % 1000) / 10);
    
    // Using simple string for now, but to match React layout we could use spans
    // Matching the format: 00:00.00
    // If minutes > 0, show minutes.
    // Actually the React version showed minutes always
    return `
        <span style="font-weight:400">${minutes}</span><span style="opacity:0.5; margin:0 2px">:</span><span>${String(seconds).padStart(2, '0')}</span><span style="opacity:0.5; margin:0 2px">.</span><span style="font-size:0.8em; opacity:0.8">${String(centiseconds).padStart(2, '0')}</span>
    `;
}

function formatLapTime(ms) {
     const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const centiseconds = Math.floor((ms % 1000) / 10);
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(centiseconds).padStart(2, '0')}`;
}

function renderLaps() {
    if (state.stopwatch.laps.length === 0) {
        els.lapsList.classList.add('hidden');
        els.lapsList.innerHTML = '';
        return;
    }
    
    els.lapsList.classList.remove('hidden');
    els.lapsList.innerHTML = state.stopwatch.laps.map((lap, index) => {
        const prevLap = index > 0 ? state.stopwatch.laps[index - 1] : 0;
        const duration = lap - prevLap;
        return `
            <div class="lap-item">
                <span class="lap-idx">#${index + 1}</span>
                <div style="display:flex; gap:12px; align-items:center;">
                     <span style="font-size:0.75em; opacity:0.5;">+${formatLapTime(duration)}</span>
                     <span>${formatLapTime(lap)}</span>
                </div>
            </div>
        `;
    }).join('');
}

// Start
init();