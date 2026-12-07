// ==========================================
// Apple Snake - Memory, Math & Match Game
// Designed for Kids Ages 4-10
// ==========================================

const GRID_SIZE = 16;
const CELL_SIZE = 30; // 16 * 30 = 480px canvas

// DOM Elements
const startScreen = document.getElementById("startScreen");
const memoryScreen = document.getElementById("memoryScreen");
const gameScreen = document.getElementById("gameScreen");

const scoreDisplay = document.getElementById("scoreDisplay");
const lengthDisplay = document.getElementById("lengthDisplay");
const bestDisplay = document.getElementById("bestDisplay");
const soundToggleBtn = document.getElementById("soundToggleBtn");

const modeButtons = document.querySelectorAll(".mode-btn");
const startBtn = document.getElementById("startBtn");
const readyToPlayBtn = document.getElementById("readyToPlayBtn");
const pauseBtn = document.getElementById("pauseBtn");
const restartQuickBtn = document.getElementById("restartQuickBtn");

const previewPattern = document.getElementById("previewPattern");
const previewPairs = document.getElementById("previewPairs");
const previewLucky = document.getElementById("previewLucky");
const memoryTimerBar = document.getElementById("memoryTimerBar");
const memoryCountdownText = document.getElementById("memoryCountdownText");

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const resumeOverlay = document.getElementById("resumeOverlay");
const resumeText = document.getElementById("resumeText");
const dpadButtons = document.querySelectorAll(".dpad-btn");

const challengeModal = document.getElementById("challengeModal");
const challengeTypeBadge = document.getElementById("challengeTypeBadge");
const challengeTitle = document.getElementById("challengeTitle");
const challengePromptVisual = document.getElementById("challengePromptVisual");
const challengeCodeBlock = document.getElementById("challengeCodeBlock");
const optionsArea = document.getElementById("optionsArea");
const matchArea = document.getElementById("matchArea");
const matchLeftCol = document.getElementById("matchLeftCol");
const matchRightCol = document.getElementById("matchRightCol");
const challengeFeedback = document.getElementById("challengeFeedback");

const gameOverModal = document.getElementById("gameOverModal");
const gameOverEmoji = document.getElementById("gameOverEmoji");
const gameOverTitle = document.getElementById("gameOverTitle");
const gameOverReason = document.getElementById("gameOverReason");
const correctAnswerReveal = document.getElementById("correctAnswerReveal");
const finalApples = document.getElementById("finalApples");
const finalLength = document.getElementById("finalLength");
const finalBest = document.getElementById("finalBest");
const playAgainBtn = document.getElementById("playAgainBtn");

// Pools for Kid-Friendly Memory & Match Content
const PATTERN_ITEMS = [
    { icon: "🔴", label: "Red Circle" },
    { icon: "🔵", label: "Blue Circle" },
    { icon: "🟡", label: "Yellow Star" },
    { icon: "🟢", label: "Green Circle" },
    { icon: "🐶", label: "Puppy" },
    { icon: "🐱", label: "Kitty" },
    { icon: "🐸", label: "Frog" },
    { icon: "🦋", label: "Butterfly" },
    { icon: "🌸", label: "Flower" },
    { icon: "⭐", label: "Star" },
    { icon: "🍓", label: "Strawberry" },
    { icon: "🌈", label: "Rainbow" }
];

const SECRET_PAIRS_POOL = [
    { left: "🐝 Bee", right: "🍯 Honey" },
    { left: "🐶 Dog", right: "🦴 Bone" },
    { left: "🚀 Rocket", right: "🌙 Moon" },
    { left: "🐸 Frog", right: "🪷 Lily Pad" },
    { left: "🐰 Bunny", right: "🥕 Carrot" },
    { left: "🐒 Monkey", right: "🍌 Banana" },
    { left: "🌧️ Rain", right: "☂️ Umbrella" },
    { left: "🐟 Fish", right: "🌊 Ocean" },
    { left: "🦉 Owl", right: "🌳 Tree" },
    { left: "🦁 Lion", right: "👑 Crown" }
];

const LUCKY_TOYS_POOL = [
    { icon: "🧸", name: "Teddy Bear" },
    { icon: "🎈", name: "Red Balloon" },
    { icon: "🚂", name: "Toy Train" },
    { icon: "🦖", name: "Dino" },
    { icon: "🦄", name: "Unicorn" },
    { icon: "⚽", name: "Soccer Ball" },
    { icon: "🎨", name: "Paint Palette" },
    { icon: "🛸", name: "Spaceship" }
];

const MATH_EMOJIS = ["🍎", "⭐", "🍓", "🍪", "🎈", "🐥"];

// Pools for BTech Majdoor Mode (DSA + Unfiltered Engineering Grind)
const BTECH_PAIRS_POOL = [
    { left: "📚 Stack", right: "LIFO" },
    { left: "🚶 Queue", right: "FIFO" },
    { left: "🔍 Binary Search", right: "O(log n)" },
    { left: "🫧 Bubble Sort", right: "O(n²)" },
    { left: "🗺️ Hash Map", right: "O(1) Avg" },
    { left: "🕸️ DFS", right: "Uses Stack" },
    { left: "🌊 BFS", right: "Uses Queue" },
    { left: "🌲 BST Inorder", right: "Sorted Order" }
];

const BTECH_LUCKY_POOL = [
    { icon: "☕", name: "3 AM Cutting Chai" },
    { icon: "💀", name: "75% Attendance" },
    { icon: "📄", name: "Resume_Final_v9.pdf" },
    { icon: "🐞", name: "Semicolon Missing" },
    { icon: "💻", name: "Broken Laptop" },
    { icon: "⚡", name: "TLE on Test 99" }
];

const CPP_DSA_QUESTIONS = [
    {
        title: "Dry run kar bhai! What will this C++ print?",
        code: `vector<int> v = {2, 4, 6};\nv.push_back(8);\nv.pop_back();\nv.push_back(10);\ncout << v.back() + v.size();`,
        options: ["14", "12", "18", "10"],
        answer: "14",
        explain: "v ends as {2, 4, 6, 10}. v.back() is 10 and v.size() is 4, so 10 + 4 = 14."
    },
    {
        title: "Stack check! Output batao warna placement gaya:",
        code: `stack<int> st;\nst.push(5);\nst.push(10);\nst.pop();\nst.push(20);\ncout << st.top();`,
        options: ["20", "10", "5", "15"],
        answer: "20",
        explain: "10 gets popped, then 20 is pushed on top, so st.top() is 20."
    },
    {
        title: "Queue dry run! Line mein kaun aage hai?",
        code: `queue<int> q;\nq.push(1);\nq.push(2);\nq.push(3);\nq.pop();\ncout << q.front();`,
        options: ["2", "1", "3", "0"],
        answer: "2",
        explain: "Queue is FIFO, so pop() removes 1 and q.front() becomes 2."
    },
    {
        title: "Pass by reference vs value! Dhyaan se dry run karo:",
        code: `void fun(int &x, int y) {\n    x = x + 5;\n    y = y + 5;\n}\nint a = 3, b = 4;\nfun(a, b);\ncout << a << " " << b;`,
        options: ["8 4", "8 9", "3 4", "3 9"],
        answer: "8 4",
        explain: "x is a reference (&) so a changes to 8; y is a copy so b stays 4."
    },
    {
        title: "Recursion trace! Stack overflow se pehle answer do:",
        code: `int f(int n) {\n    if (n <= 1) return 1;\n    return n + f(n - 2);\n}\ncout << f(5);`,
        options: ["9", "6", "15", "8"],
        answer: "9",
        explain: "f(5) = 5 + f(3) = 5 + 3 + f(1) = 5 + 3 + 1 = 9."
    },
    {
        title: "Two-pointer array reverse! Kya print hoga?",
        code: `int arr[] = {1, 2, 3, 4};\nint l = 0, r = 3;\nwhile (l < r) {\n    swap(arr[l], arr[r]);\n    l++; r--;\n}\ncout << arr[0] << " " << arr[2];`,
        options: ["4 2", "4 3", "1 3", "2 4"],
        answer: "4 2",
        explain: "Array becomes {4, 3, 2, 1}, so arr[0] = 4 and arr[2] = 2."
    },
    {
        title: "Binary Search loop count! Kitne steps lagenge?",
        code: `int a[] = {10, 20, 30, 40, 50};\nint l = 0, r = 4, steps = 0;\nwhile (l <= r) {\n    steps++;\n    int mid = (l + r) / 2;\n    if (a[mid] == 40) break;\n    else if (a[mid] < 40) l = mid + 1;\n    else r = mid - 1;\n}\ncout << steps;`,
        options: ["2", "1", "3", "4"],
        answer: "2",
        explain: "Step 1: mid=2 (30 < 40) -> l=3. Step 2: mid=3 (40 == 40) -> break! Total 2 steps."
    },
    {
        title: "Classic XOR interview trap! Output?",
        code: `int a[] = {4, 1, 2, 1, 2};\nint ans = 0;\nfor (int x : a) ans ^= x;\ncout << ans;`,
        options: ["4", "0", "2", "10"],
        answer: "4",
        explain: "Duplicate numbers cancel out (1^1=0, 2^2=0), leaving 4."
    },
    {
        title: "Prefix sum dry run! Last element kya banega?",
        code: `int a[] = {2, 5, 1, 4};\nfor (int i = 1; i < 4; i++)\n    a[i] += a[i - 1];\ncout << a[3];`,
        options: ["12", "8", "4", "10"],
        answer: "12",
        explain: "Prefix sums become {2, 7, 8, 12}, so a[3] = 12."
    },
    {
        title: "Post vs Pre increment! Galat hua toh CGPA down:",
        code: `int i = 3;\nint a = i++;\nint b = ++i;\ncout << a + b;`,
        options: ["8", "7", "9", "6"],
        answer: "8",
        explain: "a = 3 (i becomes 4), then b = 5 (i becomes 5), so a + b = 8."
    },
    {
        title: "HashMap frequency check! Output batao:",
        code: `unordered_map<char, int> mp;\nstring s = "btech";\nfor (char c : s) mp[c]++;\nmp['t'] += 2;\ncout << mp['t'] << " " << mp.size();`,
        options: ["3 5", "2 5", "3 6", "1 5"],
        answer: "3 5",
        explain: "'t' starts at 1, +2 makes it 3. There are 5 unique chars in 'btech'."
    },
    {
        title: "Kadane's Algorithm mini dry run! Max sum?",
        code: `int a[] = {-2, 5, -1, 3};\nint cur = 0, best = 0;\nfor (int x : a) {\n    cur = max(0, cur + x);\n    best = max(best, cur);\n}\ncout << best;`,
        options: ["7", "5", "8", "6"],
        answer: "7",
        explain: "Best subarray is [5, -1, 3], giving sum = 7."
    }
];

// Game State
let selectedMode = "little"; // "little" (4-6), "super" (7-10), or "btech" (DSA C++)
let soundEnabled = true;
let audioCtx = null;

let snake = [];
let direction = { x: 1, y: 0 };
let directionQueue = [];
let apple = { x: 10, y: 8 };
let applesEaten = 0;
let bestScore = Number(localStorage.getItem("appleSnakeBest") || 0);

let gameLoopId = null;
let memoryTimerId = null;
let resumeTimeoutId = null;
let isPaused = false;
let isChallengeOpen = false;
let isGameOver = false;
let particles = [];
let animFrameId = null;

// Memorized items for the current round
let roundMemory = {
    pattern: [],
    pairs: [],
    luckyToy: null
};

bestDisplay.textContent = bestScore;

// ==========================================
// Sound Effects (Web Audio API - No Files Needed)
// ==========================================
function playTone(freq, duration, type = "sine", delay = 0, volume = 0.12) {
    if (!soundEnabled) return;
    try {
        if (!audioCtx) {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            audioCtx = new AudioContextClass();
        }
        if (audioCtx.state === "suspended") {
            audioCtx.resume();
        }
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        const startTime = audioCtx.currentTime + delay;

        osc.type = type;
        osc.frequency.setValueAtTime(freq, startTime);

        gain.gain.setValueAtTime(volume, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start(startTime);
        osc.stop(startTime + duration);
    } catch (_) {
        // Ignore audio errors if blocked by browser policy
    }
}

function playEatSound() {
    playTone(523, 0.1, "triangle", 0);
    playTone(659, 0.12, "triangle", 0.08);
}

function playCorrectSound() {
    playTone(523, 0.12, "sine", 0);
    playTone(659, 0.12, "sine", 0.1);
    playTone(784, 0.2, "sine", 0.2);
}

function playWrongSound() {
    playTone(300, 0.18, "sawtooth", 0, 0.08);
    playTone(220, 0.28, "sawtooth", 0.16, 0.08);
}

function playClickSound() {
    playTone(440, 0.06, "sine", 0, 0.07);
}

// ==========================================
// Utility Helpers
// ==========================================
function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function showScreen(screenEl) {
    [startScreen, memoryScreen, gameScreen].forEach((el) => el.classList.remove("active"));
    screenEl.classList.add("active");
}

// ==========================================
// Mode & Controls Setup
// ==========================================
modeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        playClickSound();
        modeButtons.forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
        selectedMode = btn.dataset.mode;
    });
});

soundToggleBtn.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    soundToggleBtn.textContent = soundEnabled ? "🔊" : "🔇";
    if (soundEnabled) playClickSound();
});

startBtn.addEventListener("click", () => {
    playClickSound();
    beginMemoryPhase();
});

readyToPlayBtn.addEventListener("click", () => {
    playClickSound();
    clearInterval(memoryTimerId);
    startSnakeGame();
});

pauseBtn.addEventListener("click", () => {
    if (isChallengeOpen || isGameOver) return;
    playClickSound();
    isPaused = !isPaused;
    pauseBtn.textContent = isPaused ? "▶️ Resume" : "⏸️ Pause";
    if (isPaused) {
        resumeText.textContent = "Paused ⏸️";
        resumeOverlay.classList.remove("hidden");
    } else {
        resumeOverlay.classList.add("hidden");
    }
});

restartQuickBtn.addEventListener("click", () => {
    playClickSound();
    stopAllLoops();
    beginMemoryPhase();
});

playAgainBtn.addEventListener("click", () => {
    playClickSound();
    gameOverModal.classList.add("hidden");
    beginMemoryPhase();
});

// ==========================================
// Phase 1: Pre-Game Memory Clues
// ==========================================
function generateRoundMemory() {
    const patternPool = shuffle(PATTERN_ITEMS);
    roundMemory.pattern = patternPool.slice(0, 4);

    if (selectedMode === "btech") {
        roundMemory.pairs = shuffle(BTECH_PAIRS_POOL).slice(0, 3);
        roundMemory.luckyToy = shuffle(BTECH_LUCKY_POOL)[0];
    } else {
        roundMemory.pairs = shuffle(SECRET_PAIRS_POOL).slice(0, 3);
        roundMemory.luckyToy = shuffle(LUCKY_TOYS_POOL)[0];
    }
}

function renderMemoryScreen() {
    previewPattern.innerHTML = "";
    roundMemory.pattern.forEach((item) => {
        const chip = document.createElement("div");
        chip.className = "pattern-chip";
        chip.textContent = item.icon;
        chip.title = item.label;
        previewPattern.appendChild(chip);
    });

    previewPairs.innerHTML = "";
    roundMemory.pairs.forEach((pair) => {
        const row = document.createElement("div");
        row.className = "pair-chip";
        row.innerHTML = `<span>${pair.left}</span> <span>➡️</span> <span>${pair.right}</span>`;
        previewPairs.appendChild(row);
    });

    previewLucky.innerHTML = `
        <span class="lucky-emoji">${roundMemory.luckyToy.icon}</span>
        <span class="lucky-name">${roundMemory.luckyToy.name}</span>
    `;
}

function beginMemoryPhase() {
    stopAllLoops();
    generateRoundMemory();
    renderMemoryScreen();
    showScreen(memoryScreen);

    const totalSeconds = selectedMode === "little" ? 12 : selectedMode === "super" ? 9 : 8;
    let remaining = totalSeconds;

    memoryTimerBar.style.width = "100%";
    memoryCountdownText.textContent = `Memorize! Starting in ${remaining}s...`;

    clearInterval(memoryTimerId);
    memoryTimerId = setInterval(() => {
        remaining -= 1;
        const pct = Math.max(0, (remaining / totalSeconds) * 100);
        memoryTimerBar.style.width = `${pct}%`;

        if (remaining <= 0) {
            clearInterval(memoryTimerId);
            startSnakeGame();
        } else {
            memoryCountdownText.textContent = `Memorize! Starting in ${remaining}s...`;
        }
    }, 1000);
}

// ==========================================
// Phase 2: Snake Gameplay
// ==========================================
function stopAllLoops() {
    clearInterval(gameLoopId);
    clearInterval(memoryTimerId);
    clearTimeout(resumeTimeoutId);
    cancelAnimationFrame(animFrameId);
    gameLoopId = null;
}

function startSnakeGame() {
    stopAllLoops();
    showScreen(gameScreen);

    snake = [
        { x: 5, y: 8 },
        { x: 4, y: 8 },
        { x: 3, y: 8 }
    ];
    direction = { x: 1, y: 0 };
    directionQueue = [];
    applesEaten = 0;
    isPaused = false;
    isChallengeOpen = false;
    isGameOver = false;
    particles = [];
    pauseBtn.textContent = "⏸️ Pause";
    resumeOverlay.classList.add("hidden");

    updateScoreUI();
    spawnApple();

    const tickMs = selectedMode === "little" ? 210 : selectedMode === "super" ? 145 : 120;
    gameLoopId = setInterval(gameTick, tickMs);
    renderLoop();
}

function updateScoreUI() {
    scoreDisplay.textContent = applesEaten;
    lengthDisplay.textContent = snake.length;
    if (applesEaten > bestScore) {
        bestScore = applesEaten;
        localStorage.setItem("appleSnakeBest", String(bestScore));
    }
    bestDisplay.textContent = bestScore;
}

function spawnApple() {
    const occupied = new Set(snake.map((seg) => `${seg.x},${seg.y}`));
    const freeCells = [];
    for (let x = 0; x < GRID_SIZE; x++) {
        for (let y = 0; y < GRID_SIZE; y++) {
            if (!occupied.has(`${x},${y}`)) {
                freeCells.push({ x, y });
            }
        }
    }

    if (freeCells.length === 0) {
        triggerGameOver("You filled the whole garden with the snake! Amazing! 🏆", null, true);
        return;
    }

    apple = freeCells[Math.floor(Math.random() * freeCells.length)];
}

function queueDirection(dirName) {
    if (isPaused || isChallengeOpen || isGameOver) return;

    const map = {
        UP: { x: 0, y: -1 },
        DOWN: { x: 0, y: 1 },
        LEFT: { x: -1, y: 0 },
        RIGHT: { x: 1, y: 0 }
    };
    const nextDir = map[dirName];
    if (!nextDir) return;

    const lastPlanned = directionQueue.length > 0
        ? directionQueue[directionQueue.length - 1]
        : direction;

    // Prevent 180-degree reversal
    if (nextDir.x + lastPlanned.x === 0 && nextDir.y + lastPlanned.y === 0) {
        return;
    }
    if (nextDir.x === lastPlanned.x && nextDir.y === lastPlanned.y) {
        return;
    }

    if (directionQueue.length < 2) {
        directionQueue.push(nextDir);
    }
}

document.addEventListener("keydown", (e) => {
    if (!gameScreen.classList.contains("active")) return;
    if (isChallengeOpen || isGameOver) return;

    const keyMap = {
        ArrowUp: "UP",
        w: "UP",
        W: "UP",
        ArrowDown: "DOWN",
        s: "DOWN",
        S: "DOWN",
        ArrowLeft: "LEFT",
        a: "LEFT",
        A: "LEFT",
        ArrowRight: "RIGHT",
        d: "RIGHT",
        D: "RIGHT"
    };

    const dir = keyMap[e.key];
    if (dir) {
        e.preventDefault();
        queueDirection(dir);
    }
});

dpadButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        playClickSound();
        queueDirection(btn.dataset.dir);
    });
});

function createSparkles(gridX, gridY) {
    const cx = gridX * CELL_SIZE + CELL_SIZE / 2;
    const cy = gridY * CELL_SIZE + CELL_SIZE / 2;
    const colors = ["#ff6b6b", "#ffd43b", "#51cf66", "#4dabf7", "#ffffff"];

    for (let i = 0; i < 14; i++) {
        const angle = (Math.PI * 2 * i) / 14;
        const speed = 1.5 + Math.random() * 2.5;
        particles.push({
            x: cx,
            y: cy,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 1,
            color: colors[i % colors.length],
            size: 3 + Math.random() * 3
        });
    }
}

function gameTick() {
    if (isPaused || isChallengeOpen || isGameOver) return;

    if (directionQueue.length > 0) {
        direction = directionQueue.shift();
    }

    let nextX = snake[0].x + direction.x;
    let nextY = snake[0].y + direction.y;

    // Safe wrap-around walls for Little Explorer (ages 4-6), standard walls for Super Kid
    if (selectedMode === "little") {
        nextX = (nextX + GRID_SIZE) % GRID_SIZE;
        nextY = (nextY + GRID_SIZE) % GRID_SIZE;
    } else {
        if (nextX < 0 || nextX >= GRID_SIZE || nextY < 0 || nextY >= GRID_SIZE) {
            playWrongSound();
            const wallMsg = selectedMode === "btech"
                ? "Wall mein thok diya bhai! Real-life Segmentation Fault! 💀"
                : "Oops! The snake bumped into the wall!";
            triggerGameOver(wallMsg);
            return;
        }
    }

    const willEat = nextX === apple.x && nextY === apple.y;

    // Check self collision (ignore tail tip if not growing)
    const bodyToCheck = willEat ? snake : snake.slice(0, -1);
    const hitSelf = bodyToCheck.some((seg) => seg.x === nextX && seg.y === nextY);
    if (hitSelf) {
        playWrongSound();
        const selfMsg = selectedMode === "btech"
            ? "Khud ko hi kaat liya! Infinite loop mein phas gaya snake! 💀"
            : "Oops! The snake bumped into itself!";
        triggerGameOver(selfMsg);
        return;
    }

    const newHead = { x: nextX, y: nextY };
    snake.unshift(newHead);

    if (willEat) {
        applesEaten += 1;
        playEatSound();
        createSparkles(apple.x, apple.y);
        updateScoreUI();
        openRandomChallenge();
    } else {
        snake.pop();
    }
}

// ==========================================
// Canvas Drawing (Cute Snake & Shiny Apple)
// ==========================================
function renderLoop() {
    drawBoard();
    animFrameId = requestAnimationFrame(renderLoop);
}

function drawBoard() {
    // Grassy checkerboard
    for (let x = 0; x < GRID_SIZE; x++) {
        for (let y = 0; y < GRID_SIZE; y++) {
            ctx.fillStyle = (x + y) % 2 === 0 ? "#d8f5a2" : "#cceb91";
            ctx.fillRect(x * CELL_SIZE, y * CELL_SIZE, CELL_SIZE, CELL_SIZE);
        }
    }

    drawApple();
    drawSnake();
    drawParticles();
}

function drawApple() {
    const cx = apple.x * CELL_SIZE + CELL_SIZE / 2;
    const cy = apple.y * CELL_SIZE + CELL_SIZE / 2 + 1;
    const pulse = Math.sin(Date.now() / 220) * 1.3;
    const r = CELL_SIZE * 0.4 + pulse;

    // Soft shadow
    ctx.fillStyle = "rgba(0,0,0,0.12)";
    ctx.beginPath();
    ctx.ellipse(cx, cy + r * 0.9, r * 0.7, r * 0.25, 0, 0, Math.PI * 2);
    ctx.fill();

    // Red apple body
    ctx.fillStyle = "#ff3b3b";
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();

    // Shine
    ctx.fillStyle = "rgba(255,255,255,0.45)";
    ctx.beginPath();
    ctx.arc(cx - r * 0.35, cy - r * 0.35, r * 0.25, 0, Math.PI * 2);
    ctx.fill();

    // Stem
    ctx.strokeStyle = "#6c3f1d";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, cy - r + 2);
    ctx.lineTo(cx + 2, cy - r - 5);
    ctx.stroke();

    // Leaf
    ctx.fillStyle = "#2ecc71";
    ctx.beginPath();
    ctx.ellipse(cx + 6, cy - r - 2, 5, 3, -0.4, 0, Math.PI * 2);
    ctx.fill();
}

function drawSnake() {
    for (let i = snake.length - 1; i >= 0; i--) {
        const seg = snake[i];
        const cx = seg.x * CELL_SIZE + CELL_SIZE / 2;
        const cy = seg.y * CELL_SIZE + CELL_SIZE / 2;
        const isHead = i === 0;
        const radius = isHead ? CELL_SIZE * 0.48 : Math.max(8, CELL_SIZE * 0.42 - i * 0.15);

        ctx.fillStyle = isHead ? "#2b8a3e" : i % 2 === 0 ? "#40c057" : "#51cf66";
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fill();

        // Subtle outline
        ctx.strokeStyle = "#237032";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        if (isHead) {
            drawSnakeFace(cx, cy, radius);
        }
    }
}

function drawSnakeFace(cx, cy, radius) {
    // Offset eyes depending on direction
    const dx = direction.x;
    const dy = direction.y;

    let eye1, eye2;
    if (dx !== 0) {
        eye1 = { x: cx + dx * 4, y: cy - 6 };
        eye2 = { x: cx + dx * 4, y: cy + 6 };
    } else {
        eye1 = { x: cx - 6, y: cy + dy * 4 };
        eye2 = { x: cx + 6, y: cy + dy * 4 };
    }

    // White of eyes
    ctx.fillStyle = "#ffffff";
    [eye1, eye2].forEach((eye) => {
        ctx.beginPath();
        ctx.arc(eye.x, eye.y, 4.5, 0, Math.PI * 2);
        ctx.fill();
    });

    // Pupils
    ctx.fillStyle = "#111111";
    [eye1, eye2].forEach((eye) => {
        ctx.beginPath();
        ctx.arc(eye.x + dx * 1.5, eye.y + dy * 1.5, 2.2, 0, Math.PI * 2);
        ctx.fill();
    });

    // Cute tongue flick
    if (Math.floor(Date.now() / 350) % 2 === 0) {
        ctx.strokeStyle = "#ff4d6d";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx + dx * radius, cy + dy * radius);
        ctx.lineTo(cx + dx * (radius + 7), cy + dy * (radius + 7));
        ctx.stroke();
    }
}

function drawParticles() {
    for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.04;

        if (p.life <= 0) {
            particles.splice(i, 1);
            continue;
        }

        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
    }
}

// ==========================================
// Phase 3: Random Twist Challenges
// ==========================================
function openRandomChallenge() {
    isChallengeOpen = true;
    challengeFeedback.classList.add("hidden");
    challengeFeedback.className = "challenge-feedback hidden";
    challengePromptVisual.classList.remove("hidden");
    challengeCodeBlock.classList.add("hidden");
    challengeCodeBlock.querySelector("code").textContent = "";

    if (selectedMode === "btech") {
        // BTech Majdoor: 50% C++ DSA Dry Run, 25% Memory, 25% DSA Match
        const roll = Math.random();
        if (roll < 0.5) {
            setupCppDsaQuestion();
        } else if (roll < 0.75) {
            setupMemoryQuestion();
        } else {
            setupMatchQuestion();
        }
    } else {
        // Kids modes: Memory, Basic Math, and Match the Following
        const challengeTypes = ["memory", "math", "match"];
        const picked = challengeTypes[Math.floor(Math.random() * challengeTypes.length)];

        if (picked === "memory") {
            setupMemoryQuestion();
        } else if (picked === "math") {
            setupMathQuestion();
        } else {
            setupMatchQuestion();
        }
    }

    challengeModal.classList.remove("hidden");
}

function renderMultipleChoice(options, correctValue, revealLabel) {
    matchArea.classList.add("hidden");
    optionsArea.classList.remove("hidden");
    optionsArea.innerHTML = "";

    options.forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";
        btn.textContent = opt.display;
        btn.addEventListener("click", () => {
            if (btn.disabled) return;
            const allBtns = optionsArea.querySelectorAll(".option-btn");
            allBtns.forEach((b) => (b.disabled = true));

            if (opt.value === correctValue) {
                btn.classList.add("correct");
                handleCorrectAnswer();
            } else {
                btn.classList.add("wrong");
                playWrongSound();
                setTimeout(() => {
                    challengeModal.classList.add("hidden");
                    const wrongMsg = selectedMode === "btech"
                        ? "Galat dry run bhai! OA reject ho gaya! 💀"
                        : "Oops! That wasn't the right answer!";
                    triggerGameOver(
                        wrongMsg,
                        `The right answer was: ${revealLabel}`
                    );
                }, 650);
            }
        });
        optionsArea.appendChild(btn);
    });
}

function handleCorrectAnswer() {
    playCorrectSound();
    if (selectedMode === "btech") {
        const btechPraises = [
            "Sahi jawab! OA clear ho gaya! 🔥",
            "Dry run king! CGPA bach gayi! 💪",
            "Ek number bhai! Offer letter loading... 🚀",
            "No TLE, pure AC! Chal aage badh! ✅"
        ];
        challengeFeedback.textContent = btechPraises[randomInt(0, btechPraises.length - 1)];
    } else {
        challengeFeedback.textContent = "Yay! You got it right! 🌟";
    }
    challengeFeedback.className = "challenge-feedback good";

    setTimeout(() => {
        challengeModal.classList.add("hidden");
        isChallengeOpen = false;
        spawnApple();
        resumeWithBriefPause();
    }, 850);
}

function resumeWithBriefPause() {
    isPaused = true;
    resumeText.textContent = "Get Ready! 🐍";
    resumeOverlay.classList.remove("hidden");

    clearTimeout(resumeTimeoutId);
    resumeTimeoutId = setTimeout(() => {
        if (!isGameOver && !isChallengeOpen) {
            isPaused = false;
            resumeOverlay.classList.add("hidden");
        }
    }, 950);
}

// --- Type 1: Memory Question (Tests Pre-Game Clues!) ---
function setupMemoryQuestion() {
    challengeTypeBadge.textContent = "🧠 Memory Quiz!";
    const variant = randomInt(1, 3);

    if (variant === 1) {
        // Missing piece in the Secret Pattern
        const missingIdx = randomInt(0, roundMemory.pattern.length - 1);
        const answerItem = roundMemory.pattern[missingIdx];

        challengeTitle.textContent = "Which picture is missing from your Secret Pattern?";
        challengePromptVisual.innerHTML = roundMemory.pattern
            .map((item, idx) => (idx === missingIdx ? "❓" : item.icon))
            .join(" ➡️ ");

        const distractors = shuffle(
            PATTERN_ITEMS.filter((p) => p.icon !== answerItem.icon)
        ).slice(0, 3);

        const options = shuffle([answerItem, ...distractors]).map((item) => ({
            display: `${item.icon} ${item.label}`,
            value: item.icon
        }));

        renderMultipleChoice(options, answerItem.icon, `${answerItem.icon} ${answerItem.label}`);
    } else if (variant === 2) {
        // Lucky Toy / Majdoor Item recall
        const answerToy = roundMemory.luckyToy;
        const toyPool = selectedMode === "btech" ? BTECH_LUCKY_POOL : LUCKY_TOYS_POOL;
        challengeTitle.textContent = selectedMode === "btech"
            ? "Bhai 3 AM ko kya yaad rakhne bola tha?"
            : "Which one was your Lucky Toy?";
        challengePromptVisual.textContent = selectedMode === "btech" ? "☕ ❓ 💻" : "🧸 ❓ 🎈";

        const distractors = shuffle(
            toyPool.filter((t) => t.name !== answerToy.name)
        ).slice(0, 3);

        const options = shuffle([answerToy, ...distractors]).map((t) => ({
            display: `${t.icon} ${t.name}`,
            value: t.name
        }));

        renderMultipleChoice(options, answerToy.name, `${answerToy.icon} ${answerToy.name}`);
    } else {
        // Secret Pair recall
        const targetPair = roundMemory.pairs[randomInt(0, roundMemory.pairs.length - 1)];
        const pairsPool = selectedMode === "btech" ? BTECH_PAIRS_POOL : SECRET_PAIRS_POOL;
        challengeTitle.textContent = selectedMode === "btech"
            ? "DSA Memory Check! Iske saath kya tha?"
            : "Who was friends with this?";
        challengePromptVisual.textContent = `${targetPair.left} ➡️ ❓`;

        const otherPartners = shuffle(
            pairsPool.filter((p) => p.right !== targetPair.right)
        ).slice(0, 3);

        const options = shuffle([targetPair, ...otherPartners]).map((p) => ({
            display: p.right,
            value: p.right
        }));

        renderMultipleChoice(options, targetPair.right, `${targetPair.left} ➡️ ${targetPair.right}`);
    }
}

// --- Type 2B: Basic DSA in C++ Dry Run (BTech Majdoor Mode) ---
function setupCppDsaQuestion() {
    challengeTypeBadge.textContent = "💀 C++ DSA Dry Run!";
    const q = CPP_DSA_QUESTIONS[randomInt(0, CPP_DSA_QUESTIONS.length - 1)];

    challengeTitle.textContent = q.title;
    challengePromptVisual.classList.add("hidden");
    challengeCodeBlock.classList.remove("hidden");
    challengeCodeBlock.querySelector("code").textContent = q.code;

    const options = shuffle(q.options).map((opt) => ({
        display: opt,
        value: opt
    }));

    renderMultipleChoice(options, q.answer, `${q.answer} — (${q.explain})`);
}

// --- Type 2: Very Basic Kid Math Question ---
function setupMathQuestion() {
    challengeTypeBadge.textContent = "🔢 Fun Math!";
    const emoji = MATH_EMOJIS[randomInt(0, MATH_EMOJIS.length - 1)];
    const isLittle = selectedMode === "little";

    const op = Math.random() < 0.6 ? "+" : "-";
    let a, b, answer, visualText;

    if (op === "+") {
        a = randomInt(1, isLittle ? 5 : 9);
        b = randomInt(1, isLittle ? 5 : 9);
        answer = a + b;
        challengeTitle.textContent = `What is ${a} + ${b}?`;
        visualText = `${emoji.repeat(a)}  +  ${emoji.repeat(b)}  =  ❓`;
    } else {
        a = randomInt(isLittle ? 2 : 5, isLittle ? 7 : 14);
        b = randomInt(1, a - 1);
        answer = a - b;
        challengeTitle.textContent = `What is ${a} - ${b}?`;
        visualText = `${emoji.repeat(a)}  (take away ${b})  =  ❓`;
    }

    challengePromptVisual.textContent = visualText;

    // Build 4 distinct number options around the answer
    const optionSet = new Set([answer]);
    while (optionSet.size < 4) {
        const offset = randomInt(-3, 4);
        const candidate = Math.max(0, answer + offset);
        optionSet.add(candidate);
    }

    const options = shuffle([...optionSet]).map((num) => ({
        display: String(num),
        value: String(num)
    }));

    renderMultipleChoice(options, String(answer), String(answer));
}

// --- Type 3: Match the Following ---
function setupMatchQuestion() {
    challengeTypeBadge.textContent = "🔗 Match the Following!";
    optionsArea.classList.add("hidden");
    matchArea.classList.remove("hidden");

    // Half the time use the memorized Secret Friends; half the time use Number-to-Dots or Fun Kid Pairs!
    const useMemoryPairs = Math.random() < 0.55;
    let pairsToMatch;

    if (selectedMode === "btech") {
        challengeTitle.textContent = "DSA Match the Following!";
        challengePromptVisual.textContent = "💻 Bina Google kiye match kar!";
        const pool = Math.random() < 0.5 ? roundMemory.pairs : shuffle(BTECH_PAIRS_POOL).slice(0, 3);
        pairsToMatch = pool.map((p, idx) => ({
            id: idx,
            left: p.left,
            right: p.right
        }));
    } else if (useMemoryPairs) {
        challengeTitle.textContent = "Match your Secret Friends!";
        challengePromptVisual.textContent = "🧠 Remember who goes together!";
        pairsToMatch = roundMemory.pairs.map((p, idx) => ({
            id: idx,
            left: p.left,
            right: p.right
        }));
    } else {
        challengeTitle.textContent = "Match the Number to the Apples!";
        challengePromptVisual.textContent = "🍎 Count carefully and match!";
        const nums = shuffle([1, 2, 3, 4, 5, 6]).slice(0, 3);
        pairsToMatch = nums.map((n, idx) => ({
            id: idx,
            left: `Number ${n}`,
            right: "🍎".repeat(n)
        }));
    }

    const leftItems = shuffle(pairsToMatch.map((p) => ({ id: p.id, text: p.left })));
    const rightItems = shuffle(pairsToMatch.map((p) => ({ id: p.id, text: p.right })));

    let selectedLeftBtn = null;
    let matchedCount = 0;

    matchLeftCol.innerHTML = "";
    matchRightCol.innerHTML = "";

    leftItems.forEach((item) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "match-item-btn";
        btn.textContent = item.text;
        btn.dataset.id = String(item.id);

        btn.addEventListener("click", () => {
            if (btn.classList.contains("matched")) return;
            playClickSound();
            matchLeftCol.querySelectorAll(".match-item-btn").forEach((b) => b.classList.remove("selected"));
            btn.classList.add("selected");
            selectedLeftBtn = btn;
        });

        matchLeftCol.appendChild(btn);
    });

    rightItems.forEach((item) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "match-item-btn";
        btn.textContent = item.text;
        btn.dataset.id = String(item.id);

        btn.addEventListener("click", () => {
            if (btn.classList.contains("matched")) return;
            if (!selectedLeftBtn) {
                // Gently remind kid to pick left side first
                btn.classList.add("selected");
                setTimeout(() => btn.classList.remove("selected"), 250);
                return;
            }

            if (selectedLeftBtn.dataset.id === btn.dataset.id) {
                playEatSound();
                selectedLeftBtn.classList.remove("selected");
                selectedLeftBtn.classList.add("matched");
                btn.classList.add("matched");
                selectedLeftBtn = null;
                matchedCount += 1;

                if (matchedCount === pairsToMatch.length) {
                    handleCorrectAnswer();
                }
            } else {
                btn.classList.add("wrong");
                playWrongSound();
                const expectedPair = pairsToMatch.find(
                    (p) => String(p.id) === selectedLeftBtn.dataset.id
                );
                setTimeout(() => {
                    challengeModal.classList.add("hidden");
                    triggerGameOver(
                        "Oops! Those two didn't match!",
                        `${expectedPair.left} goes with ${expectedPair.right}`
                    );
                }, 600);
            }
        });

        matchRightCol.appendChild(btn);
    });
}

// ==========================================
// Phase 4: Game Over
// ==========================================
function triggerGameOver(reasonText, correctInfo = null, isVictory = false) {
    isGameOver = true;
    isChallengeOpen = false;
    stopAllLoops();
    challengeModal.classList.add("hidden");

    if (isVictory) {
        gameOverEmoji.textContent = "🏆";
        gameOverTitle.textContent = selectedMode === "btech" ? "FAANG Offer Confirmed! 🏆" : "You Won, Superstar!";
    } else if (selectedMode === "btech") {
        gameOverEmoji.textContent = "💀";
        gameOverTitle.textContent = "Placement Cancelled, Majdoor!";
    } else {
        gameOverEmoji.textContent = "🌟";
        gameOverTitle.textContent = "Good Try, Superstar!";
    }
    gameOverReason.textContent = reasonText;

    if (correctInfo) {
        correctAnswerReveal.textContent = correctInfo;
        correctAnswerReveal.classList.remove("hidden");
    } else {
        correctAnswerReveal.classList.add("hidden");
    }

    finalApples.textContent = applesEaten;
    finalLength.textContent = snake.length;
    finalBest.textContent = bestScore;

    gameOverModal.classList.remove("hidden");
}
