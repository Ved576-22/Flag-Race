const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
const confettiCanvas = document.getElementById('confetti-canvas');
const cCtx = confettiCanvas.getContext('2d');
const meteorCanvas = document.getElementById('meteor-canvas');
const mCtx = meteorCanvas.getContext('2d');

// UI Elements
const startOverlay = document.getElementById('start-overlay');
const startBtn = document.getElementById('start-btn');
const roundDisplay = document.getElementById('round-display');
const aliveDisplay = document.getElementById('alive-display');
const timerDisplay = document.getElementById('timer-display');
const countdownEl = document.getElementById('countdown');
const tickerPill = document.getElementById('ticker-pill');
const leaderboardList = document.getElementById('leaderboard-list');
const playerLeaderboardList = document.getElementById('player-leaderboard-list');
const chaosOverlay = document.getElementById('chaos-overlay');
const chaosTitle = document.getElementById('chaos-title');
const chaosSub = document.getElementById('chaos-sub');
const chaosTimerPill = document.getElementById('chaos-timer-pill');
const finalTwoBanner = document.getElementById('final-two-banner');
const f2Left = document.getElementById('f2-left');
const f2Right = document.getElementById('f2-right');
const winnerBanner = document.getElementById('winner-banner');
const winnerFlagEl = document.getElementById('winner-flag');
const winnerPlayerEl = document.getElementById('winner-player');
const winnerSubEl = document.getElementById('winner-sub');
const winnerStatsEl = document.getElementById('winner-stats');
const bgMusic = document.getElementById('bg-music');

// Country Pool (65 countries; 50 randomly picked each round)
const COUNTRIES = [
  { code: 'us', name: 'USA', emoji: '🇺🇸' },
  { code: 'in', name: 'India', emoji: '🇮🇳' },
  { code: 'br', name: 'Brazil', emoji: '🇧🇷' },
  { code: 'jp', name: 'Japan', emoji: '🇯🇵' },
  { code: 'gb', name: 'England', emoji: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
  { code: 'de', name: 'Germany', emoji: '🇩🇪' },
  { code: 'fr', name: 'France', emoji: '🇫🇷' },
  { code: 'it', name: 'Italy', emoji: '🇮🇹' },
  { code: 'ca', name: 'Canada', emoji: '🇨🇦' },
  { code: 'au', name: 'Australia', emoji: '🇦🇺' },
  { code: 'kr', name: 'South Korea', emoji: '🇰🇷' },
  { code: 'ru', name: 'Russia', emoji: '🇷🇺' },
  { code: 'mx', name: 'Mexico', emoji: '🇲🇽' },
  { code: 'es', name: 'Spain', emoji: '🇪🇸' },
  { code: 'ar', name: 'Argentina', emoji: '🇦🇷' },
  { code: 'tr', name: 'Turkey', emoji: '🇹🇷' },
  { code: 'sa', name: 'Saudi Arabia', emoji: '🇸🇦' },
  { code: 'id', name: 'Indonesia', emoji: '🇮🇩' },
  { code: 'za', name: 'South Africa', emoji: '🇿🇦' },
  { code: 'ng', name: 'Nigeria', emoji: '🇳🇬' },
  { code: 'eg', name: 'Egypt', emoji: '🇪🇬' },
  { code: 'pk', name: 'Pakistan', emoji: '🇵🇰' },
  { code: 'bd', name: 'Bangladesh', emoji: '🇧🇩' },
  { code: 'vn', name: 'Vietnam', emoji: '🇻🇳' },
  { code: 'th', name: 'Thailand', emoji: '🇹🇭' },
  { code: 'ph', name: 'Philippines', emoji: '🇵🇭' },
  { code: 'my', name: 'Malaysia', emoji: '🇲🇾' },
  { code: 'sg', name: 'Singapore', emoji: '🇸🇬' },
  { code: 'se', name: 'Sweden', emoji: '🇸🇪' },
  { code: 'no', name: 'Norway', emoji: '🇳🇴' },
  { code: 'fi', name: 'Finland', emoji: '🇫🇮' },
  { code: 'dk', name: 'Denmark', emoji: '🇩🇰' },
  { code: 'nl', name: 'Netherlands', emoji: '🇳🇱' },
  { code: 'be', name: 'Belgium', emoji: '🇧🇪' },
  { code: 'ch', name: 'Switzerland', emoji: '🇨🇭' },
  { code: 'pl', name: 'Poland', emoji: '🇵🇱' },
  { code: 'ua', name: 'Ukraine', emoji: '🇺🇦' },
  { code: 'pt', name: 'Portugal', emoji: '🇵🇹' },
  { code: 'gr', name: 'Greece', emoji: '🇬🇷' },
  { code: 'ie', name: 'Ireland', emoji: '🇮🇪' },
  { code: 'nz', name: 'New Zealand', emoji: '🇳🇿' },
  { code: 'co', name: 'Colombia', emoji: '🇨🇴' },
  { code: 'cl', name: 'Chile', emoji: '🇨🇱' },
  { code: 'pe', name: 'Peru', emoji: '🇵🇪' },
  { code: 've', name: 'Venezuela', emoji: '🇻🇪' },
  { code: 'ae', name: 'UAE', emoji: '🇦🇪' },
  { code: 'qa', name: 'Qatar', emoji: '🇶🇦' },
  { code: 'il', name: 'Israel', emoji: '🇮🇱' },
  { code: 'ir', name: 'Iran', emoji: '🇮🇷' },
  { code: 'iq', name: 'Iraq', emoji: '🇮🇶' },
  { code: 'ke', name: 'Kenya', emoji: '🇰🇪' },
  { code: 'gh', name: 'Ghana', emoji: '🇬🇭' },
  { code: 'ma', name: 'Morocco', emoji: '🇲🇦' },
  { code: 'dz', name: 'Algeria', emoji: '🇩🇿' },
  { code: 'cz', name: 'Czechia', emoji: '🇨🇿' },
  { code: 'at', name: 'Austria', emoji: '🇦🇹' },
  { code: 'hu', name: 'Hungary', emoji: '🇭🇺' },
  { code: 'ro', name: 'Romania', emoji: '🇷🇴' },
  { code: 'hr', name: 'Croatia', emoji: '🇭🇷' },
  { code: 'rs', name: 'Serbia', emoji: '🇷🇸' },
  { code: 'is', name: 'Iceland', emoji: '🇮🇸' },
  { code: 'np', name: 'Nepal', emoji: '🇳🇵' },
  { code: 'lk', name: 'Sri Lanka', emoji: '🇱🇰' },
  { code: 'jm', name: 'Jamaica', emoji: '🇯🇲' },
  { code: 'cu', name: 'Cuba', emoji: '🇨🇺' }
];

// Viewer Handles Displayed Under Flags
const VIEWER_NAMES = [
  'NCASIE', 'FilipJastrz...', 'julianvila2...', 'ivanUS856', 'matthewfost...',
  'rajahahafiz9...', 'Tungtungchr...', 'GamerPro99', 'AaravPlays', 'RohanLive',
  'ShadowKing', 'NovaStriker', 'KaranYT', 'PixelVortex', 'AstroBoy',
  'ZoyaQueen', 'Vihaan_07', 'BlazeHunter', 'NikhilOp', 'SkyWalker',
  'DragonSlayer', 'TurboMax', 'LuckyCharm', 'OmegaWolf', 'CyberNinja',
  'RajuBhai_IN', 'KabirLive', 'Ananya_X', 'DevGaming', 'StormRider',
  'FalconEye', 'NeonGhost', 'Titan_99', 'ApexPlayer', 'StarLord',
  'VelocityX', 'PhoenixFire', 'ArcticFox', 'SonicBoom', 'ThunderBolt',
  'ZeroGravity', 'CosmicRay', 'IronClad', 'ViperStrike', 'HyperNova',
  'ShadowFox', 'AlphaWolf', 'KingSlayer', 'MysticAce', 'EliteGamer'
];

// Preload Flag Images
const flagImages = {};
COUNTRIES.forEach(c => {
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.src = `https://flagcdn.com/w160/${c.code}.png`;
  flagImages[c.code] = img;
});

// ================= AUDIO SYSTEM =================
let audioCtx = null;

function initAudio() {
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (bgMusic) {
    bgMusic.volume = 0.18;
    bgMusic.play().catch(() => {});
  }
}

// ================= INTERACTIVE VOICE COMMENTARY (EXPANDED) =================
const ROUND_START_LINES = [
  r => `Round ${r}! 50 countries enter the arena! Who takes the crown?`,
  r => `Here we go, round ${r} is live! Type your country in chat!`,
  r => `Round ${r}! 50 flags, only one survivor! Let's go!`,
  r => `Welcome to round ${r}! Drop your flag in the chat right now!`,
  r => `Round ${r} begins! Who is surviving the black hole today?`,
  r => `It's round ${r} and 50 countries are ready to fight! Let the battle begin!`,
  r => `Round ${r} incoming! 50 flags, 49 eliminations, one champion!`,
  r => `Alright chat, round ${r} is here! Pick your country and let's go!`,
  r => `The arena is set! Round ${r} with 50 fresh flags! Who's your pick?`,
  r => `Round ${r}! The black hole is hungry and 50 countries just walked in!`,
  r => `Let's goooo! Round ${r}! Which country will be the last one standing?`,
  r => `Brand new round! Number ${r}! All 50 flags are bouncing! Who do you got?`,
  r => `Round ${r} has officially started! Place your bets in the chat!`
];

const BLACKHOLE_LOCK_LINES = [
  c => `Uh oh, the black hole is locking onto ${c}!`,
  c => `Hold on! ${c} is getting pulled into the void!`,
  c => `Look out ${c}! That gravity beam has you!`,
  c => `Time is up! ${c} is in serious trouble!`,
  c => `The vortex wants ${c}! Can they hold on?`,
  c => `Say goodbye! ${c} is caught in the tractor beam!`,
  c => `Oh no! The black hole is dragging ${c} to the center!`,
  c => `${c} is targeted! There's no escape from the vortex!`,
  c => `The gravity beam locks on! ${c} is in danger!`,
  c => `Brace yourself ${c}! The black hole is coming for you!`,
  c => `And the black hole picks... ${c}! This could be the end!`,
  c => `${c} has been selected! The void is pulling them in!`,
  c => `No way! ${c} is the target! Can anybody save them?`,
  c => `The cosmic void wants ${c}! Hold on tight!`,
  c => `Gravitational lock confirmed! ${c}, it was nice knowing you!`
];

const ELIM_QUIPS = [
  "That's gonna hurt their feelings!",
  'Swallowed into the void!',
  'Bye bye!',
  'See you later!',
  'Gone in a flash!',
  'Not their lucky round!',
  'Another one down!',
  'Nobody is safe in the arena!',
  'Pack your bags!',
  'Right into the black hole!',
  'Tough break right there!',
  'Oof, that was brutal!',
  'Better luck next round!',
  'Clean out of the arena!',
  'They never stood a chance!',
  'Absolutely demolished!',
  'Eliminated without mercy!',
  'The void shows no sympathy!',
  'Ripped right out of the arena!',
  'That was savage!',
  'No survivors there!',
  'Into the abyss!',
  'Vaporized in an instant!',
  'The black hole is eating well today!',
  'They got absolutely cooked!',
  'What a way to go!',
  'Zero hesitation from the black hole!',
  'That flag just got deleted!',
  'Straight to the shadow realm!',
  'And just like that, gone forever!',
  'Completely obliterated!',
  'The arena claims another victim!',
  'Wiped off the map!',
  'That was ice cold!',
  'Erased from existence!'
];

const LEADER_ELIM_LINES = [
  c => `Bye bye ${c}! The leader is out! Everybody else has a chance now!`,
  c => `Massive upset! ${c}, the number one leader, has been eliminated!`,
  c => `No way! Leader ${c} is out! The leaderboard is wide open now!`,
  c => `The mighty ${c} has fallen! The leader is eliminated! What an upset!`,
  c => `I can't believe it! ${c} was leading the whole tournament and now they're gone!`,
  c => `History is made! The reigning champion ${c} has been swallowed!`
];

const GIANT_ELIM_LINES = [
  c => `Even the giant ${c} could not escape the black hole!`,
  c => `Down goes giant ${c}! Size could not save them!`,
  c => `Giant ${c} gets swallowed! Being big doesn't protect you from the void!`,
  c => `Even mega-sized ${c} couldn't resist the pull! Down they go!`
];

const MILESTONE_LINES = {
  40: 'We just lost 10 countries! 40 remain! The arena is thinning out!',
  30: '30 countries left! One third of the field is gone!',
  25: 'Halfway there! 25 countries remain!',
  20: 'Down to 20! We are in the top 20 now! The pressure is on!',
  15: 'Down to 15! Things are heating up!',
  10: 'Top 10 remaining! Who are you rooting for?',
  8: 'Only 8 flags left! Every elimination matters now!',
  7: '7 remain! The tension is unreal right now!',
  6: 'Just 6 countries remain! We are approaching the finale!',
  5: 'Only 5 remain! Who is taking this home?',
  4: '4 remain! Who is next?',
  3: '3 left! One more elimination before the final two!'
};

const FINAL_TWO_LINES = [
  (a, b) => `Ah! Final two! I can't take this! ${a} versus ${b}!`,
  (a, b) => `It is down to the final two! ${a} versus ${b}! Who do you got?`,
  (a, b) => `Final two showdown! ${a} against ${b}! Drop your winner in chat!`,
  (a, b) => `Only two flags left standing! ${a} versus ${b}!`,
  (a, b) => `This is it! The grand finale! ${a} versus ${b}! Who takes it all?`,
  (a, b) => `Two countries remain! ${a} and ${b}! The crowd goes wild!`,
  (a, b) => `We have our finalists! ${a} versus ${b}! Type your winner now!`,
  (a, b) => `Oh my! It's ${a} versus ${b} in the final showdown! This is insane!`,
  (a, b) => `Final two! ${a} against ${b}! One flag will fall, one will be crowned!`,
  (a, b) => `The ultimate battle! ${a} versus ${b}! Chat, who do you believe in?`
];

const IDLE_HYPE_LINES = [
  'Who are you rooting for? Type your country in the chat!',
  'So many close calls right now! Nobody wants to get sucked in!',
  'Comment your country to represent in the next round!',
  'Like and subscribe for more non-stop flag battles!',
  'Watch that bounce! One wrong move and the black hole gets you!',
  'Who survives this round? Let us know in chat!',
  'The black hole is getting hungrier! Who will be next?',
  'I love how unpredictable this is! Anything can happen!',
  'Some of these flags are living dangerously near the edge!',
  'The arena is getting smaller and the pressure is building!',
  'Subscribe and turn on notifications! We go 24 7!',
  'Look at them all bouncing around! Who is your favorite?',
  'Chat is going crazy right now! Type your country!',
  'The vortex is waiting patiently for its next meal!',
  'Every bounce could be someone is last! Who is nervous?',
  'What a battle! These flags are fighting for their lives!',
  'The energy in this arena is absolutely electric right now!',
  'Which country has the best luck today? Comment below!',
  'Share this stream with your friends! Let them join the fun!',
  'The black hole does not discriminate! Everyone is at risk!'
];

const WINNER_LINES = [
  (c, p, w) => `${c} wins! Shoutout to ${p} for taking win number ${w}!`,
  (c, p, w) => `And the champion is ${c}! ${p} takes the victory! ${w} wins total!`,
  (c, p) => `${c} wins it all! Congrats to ${p}! Next round starting soon!`,
  (c, p) => `Victory for ${c}! ${p} is the last one standing!`,
  (c, p) => `What a finish! ${c} and ${p} take the crown! Next round in 8 seconds!`,
  (c, p, w) => `Incredible! ${c} has won again! That's ${w} wins! ${p}, you are on fire!`,
  (c, p) => `The last flag standing is ${c}! Congratulations ${p}! Legendary performance!`,
  (c, p) => `${c} survives it all! ${p} dodged every black hole! What a champion!`,
  (c, p, w) => `${c} takes the victory royale! ${p} now has ${w} wins! Can they keep going?`,
  (c, p) => `And the winner is ${c}! ${p} outlasted 49 other countries! Absolute beast!`,
  (c, p) => `${c} is the champion! ${p}, take a bow! That was incredible to watch!`,
  (c, p, w) => `Nobody can stop ${c}! ${p} wins again, that's ${w} total! Dominant!`,
  (c, p) => `Against all odds, ${c} survives! ${p} is the ultimate champion this round!`
];

// ======= NEW: Close Call / Near-Miss Lines =======
const CLOSE_CALL_LINES = [
  c => `Whoa! ${c} just barely dodged the edge! That was way too close!`,
  c => `${c} with the near miss! Inches away from elimination!`,
  c => `Did you see that? ${c} almost went out! Heart-stopping moment!`,
  c => `${c} is living on the edge! One more bounce and they're done!`,
  c => `Incredible escape by ${c}! The crowd goes wild!`,
  c => `${c} was this close to the void! They got lucky there!`,
  c => `Ohhh! ${c} just scraped the wall! So close to being eliminated!`
];

// ======= NEW: Collision Commentary Lines =======
const COLLISION_LINES = [
  (a, b) => `${a} and ${b} just collided! What a crash!`,
  (a, b) => `Boom! ${a} smashes into ${b}! That's gonna leave a mark!`,
  (a, b) => `${a} and ${b} bounce off each other! Intense!`,
  (a, b) => `Look at that! ${a} just rammed into ${b}! Chaos in the arena!`,
  (a, b) => `${a} versus ${b} in a mid-arena collision! Neither one is backing down!`
];

// ======= NEW: Speed Commentary Lines =======
const SPEED_LINES = [
  c => `Look at ${c} go! They are flying across the arena!`,
  c => `${c} has got some serious speed right now! Watch out!`,
  c => `${c} is zooming! That flag is on a mission!`
];

// ======= NEW: Survival Streak Lines =======
const SURVIVAL_LINES = [
  (c, alive) => `${c} has survived multiple rounds now! Only ${alive} flags left!`,
  (c, alive) => `${c} is still in it! Down to ${alive} countries!`,
  (c, alive) => `Against all odds, ${c} is hanging on! ${alive} remain!`
];

// ======= NEW: Chaos Event End Lines =======
const CHAOS_END_LINES = [
  'Chaos is over! Back to normal! But the black hole is still hungry!',
  'The chaos event has ended! Did anyone survive that madness?',
  'Things are calming down... for now! The vortex never sleeps!',
  'That was wild! Chaos mode is off! But the eliminations continue!',
  'The storm has passed! But how many flags are still standing?'
];

// ======= NEW: Pre-Round Hype Lines =======
const PRE_ROUND_LINES = [
  'Get ready! A new round is about to begin!',
  'The arena is resetting! 50 fresh flags incoming!',
  'Preparing the battlefield! Next round starts now!',
  'Clear the arena! New countries are entering!',
  'Fresh round loading! Who will dominate this time?'
];

// ======= NEW: Arena Shrink Commentary =======
const ARENA_SHRINK_LINES = [
  'The arena is shrinking! Less room to hide!',
  'The walls are closing in! Space is getting tight!',
  'The arena just got smaller! The pressure increases!',
  'Less space, more chaos! The arena shrinks again!'
];

// ======= NEW: Viewer Engagement Lines =======
const ENGAGEMENT_LINES = [
  'If you are enjoying this, smash that like button!',
  'Subscribe for 24 7 non-stop flag battle royale action!',
  'Tag a friend who needs to see this chaos!',
  'Hit the bell icon so you never miss a round!',
  'Share this in your group chat! Let everyone join!',
  'Drop a fire emoji if your country is still alive!',
  'New here? Welcome! Type your country to join the battle!',
  'Follow the channel for the most insane flag battles on the internet!'
];

// ======= NEW: Comeback / Underdog Lines =======
const UNDERDOG_LINES = [
  c => `${c} is the underdog here! Can they pull off the upset?`,
  c => `Nobody expected ${c} to make it this far! What a run!`,
  c => `${c} is proving everyone wrong! What an incredible journey!`,
  c => `The dark horse ${c} is still alive! This is a Cinderella story!`
];

// ======= NEW: Consecutive Round Winner Lines =======
const STREAK_WINNER_LINES = [
  (c, streak) => `${c} wins again! That's ${streak} rounds in a row! Absolutely dominant!`,
  (c, streak) => `Unstoppable! ${c} takes round number ${streak} in a row! Who can beat them?`,
  (c, streak) => `${c} is on a ${streak} win streak! Is anyone going to challenge this dynasty?`
];

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function cleanPlayerName(name) {
  return name.replace(/\.+$/, '').replace(/_/g, ' ');
}

function getLeaderCountryCode() {
  let topCode = null;
  let topScore = -1;
  for (const [code, score] of Object.entries(countryWins)) {
    if (score > topScore) {
      topScore = score;
      topCode = code;
    }
  }
  return topCode;
}

let preferredVoice = null;
function loadPreferredVoice() {
  if (!('speechSynthesis' in window)) return;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return;
  preferredVoice =
    voices.find(v => /en[-_]US/i.test(v.lang) && /natural|google|david|guy|aria|jenny/i.test(v.name)) ||
    voices.find(v => /^en/i.test(v.lang)) ||
    voices[0];
}
if ('speechSynthesis' in window) {
  loadPreferredVoice();
  window.speechSynthesis.onvoiceschanged = loadPreferredVoice;
}

let speechQueue = [];
let isSpeaking = false;
let lastSpeechTime = 0;

function processSpeechQueue() {
  if (!('speechSynthesis' in window) || isSpeaking || speechQueue.length === 0) return;
  const nextText = speechQueue.shift();
  const utterance = new SpeechSynthesisUtterance(nextText);
  if (preferredVoice) utterance.voice = preferredVoice;
  utterance.rate = 1.14;
  utterance.pitch = 1.06;
  utterance.volume = 1.0;

  isSpeaking = true;
  lastSpeechTime = Date.now();
  utterance.onend = () => {
    isSpeaking = false;
    processSpeechQueue();
  };
  utterance.onerror = () => {
    isSpeaking = false;
    processSpeechQueue();
  };
  window.speechSynthesis.speak(utterance);
}

function speak(text, priority = 'normal') {
  if (!('speechSynthesis' in window) || !text) return;

  if (priority === 'high') {
    window.speechSynthesis.cancel();
    speechQueue = [text];
    isSpeaking = false;
    processSpeechQueue();
    return;
  }

  if (priority === 'low') {
    if (isSpeaking || speechQueue.length > 0 || Date.now() - lastSpeechTime < 4500) return;
    speechQueue.push(text);
    processSpeechQueue();
    return;
  }

  // Normal priority: replace stale queued normal lines so commentary stays fresh without abruptly cutting off active speech
  if (isSpeaking) {
    speechQueue = [text];
  } else {
    speechQueue = [text];
    processSpeechQueue();
  }
}

// ================= GAME & ANIMATION STATE =================
const CENTER_X = canvas.width / 2;
const CENTER_Y = canvas.height / 2 - 10;
const BASE_ARENA_RADIUS = 435;

let arenaRadius = BASE_ARENA_RADIUS;
let targetArenaRadius = BASE_ARENA_RADIUS;
let ringPulse = 0;
let roundNumber = 1;
let balls = [];
let targetBall = null;
let blackHoleActive = false;
let blackHoleAngle = 0;
let bhCurrentRadius = 38;
let timer = 20;
let eliminationsInRound = 0;
let speedMultiplier = 1;
let ghostModeActive = false;
let lockdownActive = false;
let chaosIndex = 0;
let roundActive = false;
let timerInterval = null;
let chaosCountdownInterval = null;
let runnerUpBall = null;
let lastWinnerCode = null;
let winStreak = 0;

// Animated Background: Twinkling Stars + Drifting Constellation Nodes + Soft Nebula Orbs
let stars = Array.from({ length: 85 }, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  r: 1 + Math.random() * 2.1,
  alpha: Math.random(),
  speed: 0.015 + Math.random() * 0.03
}));

let bgNodes = Array.from({ length: 24 }, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  vx: (-0.35 + Math.random() * 0.7),
  vy: (-0.35 + Math.random() * 0.7),
  r: 2.2 + Math.random() * 2.2
}));

let nebulaOrbs = [
  { x: 200, y: 260, r: 210, vx: 0.25, vy: 0.18, color: 'rgba(0, 242, 254, 0.07)' },
  { x: 880, y: 420, r: 240, vx: -0.22, vy: 0.2, color: 'rgba(255, 0, 127, 0.07)' },
  { x: 540, y: 920, r: 260, vx: 0.18, vy: -0.16, color: 'rgba(157, 78, 221, 0.08)' }
];

// Gameplay FX Arrays
let particles = [];
let shockwaves = [];
let floatingTexts = [];
let confetti = [];
let shakeIntensity = 0;

function spawnParticles(x, y, color, count = 12, speedScale = 1) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = (1.5 + Math.random() * 4.5) * speedScale;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      radius: 2.5 + Math.random() * 3.5,
      color,
      life: 1.0,
      decay: 0.025 + Math.random() * 0.03
    });
  }
}

function spawnShockwave(x, y, color = '#ff007f') {
  shockwaves.push({
    x,
    y,
    radius: 25,
    maxRadius: 430,
    color,
    alpha: 0.95
  });
}

function spawnFloatingText(x, y, text, color = '#ff4769') {
  floatingTexts.push({ x, y, text, color, life: 1.0 });
}

function launchConfetti() {
  const colors = ['#00f2fe', '#ff007f', '#ffd000', '#00ff88', '#9d4edd', '#ffffff'];
  confetti = Array.from({ length: 180 }, () => ({
    x: Math.random() * confettiCanvas.width,
    y: -20 - Math.random() * 400,
    w: 10 + Math.random() * 10,
    h: 16 + Math.random() * 14,
    color: colors[Math.floor(Math.random() * colors.length)],
    vx: -2 + Math.random() * 4,
    vy: 4 + Math.random() * 6,
    rot: Math.random() * Math.PI * 2,
    vRot: -0.15 + Math.random() * 0.3
  }));
}

// Persistent Country & Player Leaderboards
let countryWins = JSON.parse(localStorage.getItem('flagBattleWins')) || {
  us: 36, my: 15, mx: 15, jp: 12, tr: 12
};
let playerWins = JSON.parse(localStorage.getItem('flagPlayerWins')) || {
  NCASIE: 25, 'FilipJastrz...': 20, 'julianvila2...': 18, ivanUS856: 18, 'matthewfost...': 17
};

function updateLeaderboardsUI() {
  const topCountries = Object.entries(countryWins)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  leaderboardList.innerHTML = topCountries
    .map(([code, wins], i) => {
      const c = COUNTRIES.find(x => x.code === code) || { emoji: '🏳️', name: code };
      return `<li><span>${i + 1}. ${c.emoji} ${c.name}</span><span>${wins}</span></li>`;
    })
    .join('');

  const topPlayers = Object.entries(playerWins)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  playerLeaderboardList.innerHTML = topPlayers
    .map(([player, wins], i) => {
      return `<li><span>${i + 1}. 👤 ${player}</span><span>${wins}</span></li>`;
    })
    .join('');
}

function setTicker(text, styleClass = 'ticker-neutral') {
  tickerPill.textContent = text;
  tickerPill.className = styleClass;
}

// ================= ROUND & CHAOS LOGIC =================
function startNewRound() {
  winnerBanner.classList.add('hidden');
  chaosOverlay.classList.add('hidden');
  finalTwoBanner.classList.add('hidden');
  timerDisplay.classList.remove('urgent');
  confetti = [];

  arenaRadius = BASE_ARENA_RADIUS;
  targetArenaRadius = BASE_ARENA_RADIUS;
  speedMultiplier = 1;
  ghostModeActive = false;
  lockdownActive = false;
  chaosIndex = 0;
  eliminationsInRound = 0;
  targetBall = null;
  blackHoleActive = false;
  runnerUpBall = null;
  timer = 20;
  roundActive = true;

  roundDisplay.textContent = `ROUND ${roundNumber}`;
  countdownEl.textContent = timer;

  const selectedCountries = [...COUNTRIES].sort(() => Math.random() - 0.5).slice(0, 50);
  const shuffledPlayers = [...VIEWER_NAMES].sort(() => Math.random() - 0.5);

  balls = selectedCountries.map((country, i) => {
    const angle = (i / 50) * Math.PI * 2;
    const dist = 110 + (i % 5) * 54;
    const speed = 3.3 + Math.random() * 1.8;
    const moveAngle = Math.random() * Math.PI * 2;

    return {
      country,
      player: shuffledPlayers[i % shuffledPlayers.length],
      x: CENTER_X + Math.cos(angle) * dist,
      y: CENTER_Y + Math.sin(angle) * dist,
      vx: Math.cos(moveAngle) * speed,
      vy: Math.sin(moveAngle) * speed,
      radius: 26,
      baseRadius: 26,
      targetRadius: 26,
      scale: 0.05,
      spin: 0,
      isGiant: false,
      trail: []
    };
  });

  spawnShockwave(CENTER_X, CENTER_Y, '#00f2fe');
  playSound('whoosh');
  aliveDisplay.textContent = `${balls.length} / 50 ALIVE`;
  setTicker(`🔥 ROUND ${roundNumber}: 50 FLAGS ENTER THE ARENA!`, 'ticker-neutral');
  speak(pickRandom(ROUND_START_LINES)(roundNumber), 'high');

  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    if (!roundActive || blackHoleActive) return;
    timer--;
    countdownEl.textContent = timer;

    if (timer === 11 && balls.length > 3) {
      speak(pickRandom(IDLE_HYPE_LINES), 'low');
    }

    // Extra engagement commentary at various moments
    if (timer === 16 && balls.length > 15 && Math.random() < 0.4) {
      speak(pickRandom(ENGAGEMENT_LINES), 'low');
    }

    if (timer === 7 && balls.length <= 10 && balls.length > 3 && Math.random() < 0.5) {
      const randomBall = pickRandom(balls);
      speak(pickRandom(SURVIVAL_LINES)(randomBall.country.name, balls.length), 'low');
    }

    if (timer <= 5 && timer > 0) {
      timerDisplay.classList.add('urgent');
      playSound('tick');
      if (timer <= 3) playSound('countdown_beep');
      if (timer === 3 && balls.length <= 6) {
        speak('3, 2, 1...', 'low');
      }
    } else {
      timerDisplay.classList.remove('urgent');
    }

    if (timer <= 0) {
      timerDisplay.classList.remove('urgent');
      triggerBlackHole();
    }
  }, 1000);
}

function triggerBlackHole() {
  if (balls.length <= 1) return;
  blackHoleActive = true;
  targetBall = balls[Math.floor(Math.random() * balls.length)];
  shakeIntensity = 10;
  spawnShockwave(CENTER_X, CENTER_Y, '#9d4edd');
  playSound('blackhole');
  playSound('lockon');

  if (Math.random() < 0.7 || balls.length <= 6) {
    speak(pickRandom(BLACKHOLE_LOCK_LINES)(targetBall.country.name));
  }
}

function triggerChaosEvent() {
  const events = [
    {
      name: 'LOCKDOWN',
      sub: 'All exits closed. Breathe!',
      voices: [
        'Lockdown! All exits are closed. Breathe!',
        'Lockdown activated! Nobody is getting out!',
        'Total lockdown! The arena is sealed! No escape!',
        'Lockdown mode engaged! Every exit is blocked! Survive in place!'
      ],
      duration: 6
    },
    {
      name: 'GHOST MODE',
      sub: 'They fly right through each other!',
      voices: [
        'Ghost mode! Everyone is see through!',
        'Ghost mode! They fly right through each other!',
        'Spooky! Ghost mode is on! No collisions allowed!',
        'Ghost mode activated! Flags are phasing through each other!'
      ],
      duration: 6
    },
    {
      name: 'SPEED SURGE',
      sub: '2.4x Hyper Velocity!',
      voices: [
        'Speed surge! Maximum velocity!',
        'Hyper speed! Hold onto your flags!',
        'Speed surge activated! Everything just went turbo!',
        'Warp speed engaged! The flags are flying!'
      ],
      duration: 8
    },
    {
      name: 'GIANT CHAOS',
      sub: 'Mega flags smash the arena!',
      voices: [
        'Giant chaos! Watch out for those mega flags!',
        'Giant mode! Look at the size of those flags!',
        'Giant chaos! Some flags just grew three times their size!',
        'Mega flags incoming! The giants are taking over the arena!'
      ],
      duration: 10
    },
    {
      name: 'GRAVITY FLIP',
      sub: 'Reverse pull from the edges!',
      voices: [
        'Gravity flip! Everything is being pulled to the edges!',
        'Gravity reversed! The flags are fleeing the center!',
        'Gravity flip activated! The arena physics just went crazy!'
      ],
      duration: 7
    },
    {
      name: 'EARTHQUAKE',
      sub: 'The whole arena is shaking!',
      voices: [
        'Earthquake! The arena is shaking violently!',
        'Seismic event! Hold on everybody! The ground is moving!',
        'Earthquake mode! Flags are bouncing everywhere!'
      ],
      duration: 6
    }
  ];

  const ev = events[chaosIndex % events.length];
  chaosIndex++;

  playSound('chaos');
  shakeIntensity = 12;
  chaosTitle.textContent = ev.name;
  chaosSub.textContent = ev.sub;
  let secLeft = ev.duration;
  chaosTimerPill.textContent = `${secLeft}s`;
  chaosOverlay.classList.remove('hidden');
  speak(pickRandom(ev.voices), 'high');

  if (ev.name === 'LOCKDOWN') {
    lockdownActive = true;
    spawnShockwave(CENTER_X, CENTER_Y, '#ffd000');
  } else if (ev.name === 'GHOST MODE') {
    ghostModeActive = true;
    spawnShockwave(CENTER_X, CENTER_Y, '#00f2fe');
  } else if (ev.name === 'SPEED SURGE') {
    speedMultiplier = 2.4;
    spawnShockwave(CENTER_X, CENTER_Y, '#ff007f');
    if (balls.length > 0) {
      setTimeout(() => {
        if (roundActive && speedMultiplier > 1.5 && balls.length > 1) {
          speak(pickRandom(SPEED_LINES)(pickRandom(balls).country.name), 'low');
        }
      }, 2200);
    }
  } else if (ev.name === 'GIANT CHAOS') {
    const giants = [...balls].sort(() => Math.random() - 0.5).slice(0, 4);
    giants.forEach(b => {
      b.targetRadius = 52;
      b.isGiant = true;
      spawnParticles(b.x, b.y, '#ffd000', 20, 1.4);
    });
    setTimeout(() => {
      giants.forEach(b => {
        b.targetRadius = b.baseRadius;
        b.isGiant = false;
      });
    }, ev.duration * 1000);
  } else if (ev.name === 'GRAVITY FLIP') {
    // Push all balls outward from center
    balls.forEach(b => {
      const dx = b.x - CENTER_X;
      const dy = b.y - CENTER_Y;
      const dist = Math.hypot(dx, dy) || 1;
      b.vx += (dx / dist) * 4;
      b.vy += (dy / dist) * 4;
    });
    spawnShockwave(CENTER_X, CENTER_Y, '#9d4edd');
  } else if (ev.name === 'EARTHQUAKE') {
    shakeIntensity = 25;
    balls.forEach(b => {
      b.vx += (Math.random() - 0.5) * 8;
      b.vy += (Math.random() - 0.5) * 8;
      spawnParticles(b.x, b.y, '#ffd000', 4, 0.6);
    });
    spawnShockwave(CENTER_X, CENTER_Y, '#ff4769');
  }

  clearInterval(chaosCountdownInterval);
  chaosCountdownInterval = setInterval(() => {
    secLeft--;
    if (secLeft > 0) {
      chaosTimerPill.textContent = `${secLeft}s`;
    } else {
      clearInterval(chaosCountdownInterval);
      chaosOverlay.classList.add('hidden');
      lockdownActive = false;
      ghostModeActive = false;
      speedMultiplier = 1;
      if (roundActive && balls.length > 2) {
        speak(pickRandom(CHAOS_END_LINES), 'low');
      }
    }
  }, 1000);
}

function handleElimination(eliminatedBall) {
  if (balls.length === 2) {
    runnerUpBall = eliminatedBall;
  }

  const leaderCode = getLeaderCountryCode();
  const wasLeader = eliminatedBall.country.code === leaderCode;
  const wasGiant = eliminatedBall.isGiant;

  balls = balls.filter(b => b !== eliminatedBall);
  blackHoleActive = false;
  targetBall = null;
  eliminationsInRound++;

  shakeIntensity = 18;
  spawnShockwave(CENTER_X, CENTER_Y, '#ff007f');
  spawnParticles(CENTER_X, CENTER_Y, '#ff007f', 36, 1.8);
  spawnParticles(CENTER_X, CENTER_Y, '#00f2fe', 20, 1.4);
  spawnFloatingText(CENTER_X, CENTER_Y - 55, `💀 ${eliminatedBall.country.name.toUpperCase()} SWALLOWED!`);

  playSound('eliminate');
  aliveDisplay.textContent = `${balls.length} / 50 ALIVE`;
  setTicker(
    `💥 ${eliminatedBall.player} (${eliminatedBall.country.name}) was swallowed!`,
    'ticker-out'
  );

  targetArenaRadius = Math.max(255, BASE_ARENA_RADIUS - eliminationsInRound * 3.2);

  // Arena shrink commentary (every 8 eliminations)
  if (eliminationsInRound % 8 === 0 && eliminationsInRound > 0 && balls.length > 5) {
    setTimeout(() => speak(pickRandom(ARENA_SHRINK_LINES), 'low'), 2500);
  }

  if (balls.length === 1) {
    endRound(balls[0]);
    return;
  }

  if (balls.length === 2) {
    f2Left.textContent = balls[0].country.name.toUpperCase();
    f2Right.textContent = balls[1].country.name.toUpperCase();
    finalTwoBanner.classList.remove('hidden');
    playSound('finaltwo');
    speak(pickRandom(FINAL_TWO_LINES)(balls[0].country.name, balls[1].country.name), 'high');
  } else if (wasLeader) {
    speak(pickRandom(LEADER_ELIM_LINES)(eliminatedBall.country.name), 'high');
  } else if (MILESTONE_LINES[balls.length]) {
    speak(`${eliminatedBall.country.name} is out! ${MILESTONE_LINES[balls.length]}`);
  } else if (wasGiant) {
    speak(pickRandom(GIANT_ELIM_LINES)(eliminatedBall.country.name));
  } else if (balls.length <= 8 && Math.random() < 0.35) {
    // Underdog / survival commentary for remaining flags
    const survivorBall = pickRandom(balls);
    speak(`${eliminatedBall.country.name} is out! ${pickRandom(ELIM_QUIPS)} ${pickRandom(UNDERDOG_LINES)(survivorBall.country.name)} ${balls.length} remain.`);
  } else {
    const quip = pickRandom(ELIM_QUIPS);
    const includePlayer = Math.random() < 0.28;
    const prefix = includePlayer
      ? `Sorry ${cleanPlayerName(eliminatedBall.player)}, ${eliminatedBall.country.name} is out!`
      : `${eliminatedBall.country.name} is out!`;
    speak(`${prefix} ${quip} ${balls.length} remain.`);
  }

  if (eliminationsInRound % 4 === 0 && balls.length > 2) {
    setTimeout(triggerChaosEvent, 1400);
  }

  timer = balls.length <= 5 ? 10 : 20;
  countdownEl.textContent = timer;
}

function endRound(winnerBall) {
  roundActive = false;
  clearInterval(timerInterval);
  clearInterval(chaosCountdownInterval);
  chaosOverlay.classList.add('hidden');
  finalTwoBanner.classList.add('hidden');

  playSound('win');
  launchConfetti();

  const c = winnerBall.country;
  const p = winnerBall.player;
  countryWins[c.code] = (countryWins[c.code] || 0) + 1;
  playerWins[p] = (playerWins[p] || 0) + 1;

  localStorage.setItem('flagBattleWins', JSON.stringify(countryWins));
  localStorage.setItem('flagPlayerWins', JSON.stringify(playerWins));
  updateLeaderboardsUI();

  winnerFlagEl.textContent = c.emoji;
  winnerPlayerEl.textContent = p;
  winnerSubEl.textContent = `wins for ${c.name}!`;
  const runnerText = runnerUpBall
    ? ` • Runner-up: ${runnerUpBall.player} (${runnerUpBall.country.name})`
    : '';
  winnerStatsEl.textContent = `${countryWins[c.code]} wins total${runnerText}`;
  winnerBanner.classList.remove('hidden');

  if (lastWinnerCode === c.code) {
    winStreak++;
  } else {
    lastWinnerCode = c.code;
    winStreak = 1;
  }

  setTicker(`🏆 ${p} WINS FOR ${c.name.toUpperCase()}!`, 'ticker-join');
  speak(
    pickRandom(WINNER_LINES)(c.name, cleanPlayerName(p), countryWins[c.code]),
    'high'
  );
  if (winStreak >= 2) {
    speak(pickRandom(STREAK_WINNER_LINES)(c.name, winStreak), 'high');
  } else {
    speak(
      pickRandom(WINNER_LINES)(c.name, cleanPlayerName(p), countryWins[c.code]),
      'high'
    );
  }

  roundNumber++;
  setTimeout(() => {
    speak(pickRandom(PRE_ROUND_LINES), 'normal');
    setTimeout(startNewRound, 2000);
  }, 6000);
}

// ================= PHYSICS & ANIMATION LOOP =================
function updatePhysics() {
  arenaRadius += (targetArenaRadius - arenaRadius) * 0.08;
  // Black hole swells noticeably larger when triggered
  const targetBhRadius = blackHoleActive ? 172 : 38;
  bhCurrentRadius += (targetBhRadius - bhCurrentRadius) * 0.11;
  ringPulse += 0.05;

  // Animate background stars, constellation nodes & nebula orbs
  stars.forEach(s => {
    s.alpha += s.speed;
    if (s.alpha > 1 || s.alpha < 0.15) s.speed *= -1;
  });

  bgNodes.forEach(n => {
    n.x += n.vx;
    n.y += n.vy;
    if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
    if (n.y < 0 || n.y > canvas.height) n.vy *= -1;
  });

  nebulaOrbs.forEach(orb => {
    orb.x += orb.vx;
    orb.y += orb.vy;
    if (orb.x < 120 || orb.x > canvas.width - 120) orb.vx *= -1;
    if (orb.y < 140 || orb.y > canvas.height - 140) orb.vy *= -1;
  });

  if (shakeIntensity > 0) {
    shakeIntensity *= 0.88;
    if (shakeIntensity < 0.3) shakeIntensity = 0;
  }

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vx *= 0.96;
    p.vy *= 0.96;
    p.life -= p.decay;
    if (p.life <= 0) particles.splice(i, 1);
  }

  for (let i = shockwaves.length - 1; i >= 0; i--) {
    const sw = shockwaves[i];
    sw.radius += 14;
    sw.alpha -= 0.025;
    if (sw.alpha <= 0 || sw.radius >= sw.maxRadius) shockwaves.splice(i, 1);
  }

  for (let i = floatingTexts.length - 1; i >= 0; i--) {
    const ft = floatingTexts[i];
    ft.y -= 1.8;
    ft.life -= 0.016;
    if (ft.life <= 0) floatingTexts.splice(i, 1);
  }

  confetti.forEach(c => {
    c.x += c.vx;
    c.y += c.vy;
    c.rot += c.vRot;
  });

  if (!roundActive) return;

  for (let i = 0; i < balls.length; i++) {
    const b = balls[i];

    b.radius += (b.targetRadius - b.radius) * 0.12;
    if (!blackHoleActive || b !== targetBall) {
      b.scale += (1.0 - b.scale) * 0.12;
    }

    b.trail.push({ x: b.x, y: b.y });
    if (b.trail.length > (b === targetBall ? 16 : 6)) {
      b.trail.shift();
    }

    // Black Hole Swallow Animation: spirals inward, spins, shrinks & gets swallowed at core
    if (blackHoleActive && b === targetBall) {
      const dx = CENTER_X - b.x;
      const dy = CENTER_Y - b.y;
      const dist = Math.hypot(dx, dy);

      const angleToCenter = Math.atan2(dy, dx);
      const swirlAngle = angleToCenter + 0.58;
      const acceleration = Math.max(1.1, (arenaRadius - dist) / 130);
      const pullSpeed = 9.5 * acceleration;

      b.x += Math.cos(swirlAngle) * pullSpeed;
      b.y += Math.sin(swirlAngle) * pullSpeed;
      b.spin += 0.38;
      b.scale = Math.max(0.05, Math.min(1, dist / 215));

      if (Math.random() < 0.8) {
        spawnParticles(b.x, b.y, '#ff007f', 2, 0.75);
      }

      if (dist < 28) {
        handleElimination(b);
        return;
      }
      continue;
    }

    b.x += b.vx * speedMultiplier;
    b.y += b.vy * speedMultiplier;

    // Bounce off outer circular arena wall (No exits)
    const dx = b.x - CENTER_X;
    const dy = b.y - CENTER_Y;
    const distFromCenter = Math.hypot(dx, dy);

    if (distFromCenter + b.radius > arenaRadius) {
      const nx = dx / distFromCenter;
      const ny = dy / distFromCenter;
      b.x = CENTER_X + nx * (arenaRadius - b.radius);
      b.y = CENTER_Y + ny * (arenaRadius - b.radius);

      const dot = b.vx * nx + b.vy * ny;
      b.vx -= 2 * dot * nx;
      b.vy -= 2 * dot * ny;

      if (speedMultiplier > 1.2 || Math.random() < 0.25) {
        spawnParticles(b.x + nx * b.radius, b.y + ny * b.radius, '#00f2fe', 5, 0.7);
      }

      // Close call commentary (ball nearly at edge, low frequency)
      if (distFromCenter + b.radius > arenaRadius - 8 && Math.random() < 0.012 && balls.length <= 15) {
        speak(pickRandom(CLOSE_CALL_LINES)(b.country.name), 'low');
      }
    }
  }

  // Ball-to-Ball Collisions (Skipped when GHOST MODE is active)
  if (!ghostModeActive) {
    for (let i = 0; i < balls.length; i++) {
      for (let j = i + 1; j < balls.length; j++) {
        const b1 = balls[i];
        const b2 = balls[j];
        if (blackHoleActive && (b1 === targetBall || b2 === targetBall)) continue;

        const dx = b2.x - b1.x;
        const dy = b2.y - b1.y;
        const dist = Math.hypot(dx, dy);
        const minDist = b1.radius + b2.radius;

        if (dist < minDist && dist > 0) {
          const nx = dx / dist;
          const ny = dy / dist;
          const overlap = (minDist - dist) / 2;

          b1.x -= nx * overlap;
          b1.y -= ny * overlap;
          b2.x += nx * overlap;
          b2.y += ny * overlap;

          const dvx = b2.vx - b1.vx;
          const dvy = b2.vy - b1.vy;
          const dot = dvx * nx + dvy * ny;

          if (dot < 0) {
            b1.vx += dot * nx;
            b1.vy += dot * ny;
            b2.vx -= dot * nx;
            b2.vy -= dot * ny;

            if (Math.random() < 0.14) {
              const hitX = (b1.x + b2.x) / 2;
              const hitY = (b1.y + b2.y) / 2;
              spawnParticles(hitX, hitY, '#ffffff', 5, 0.6);
              playSound('bounce');
            }

            // Collision commentary (rare, only when few balls remain)
            if (balls.length <= 10 && Math.random() < 0.008) {
              speak(pickRandom(COLLISION_LINES)(b1.country.name, b2.country.name), 'low');
            }
          }
        }
      }
    }
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // 1. Soft Drifting Nebula Orbs
  nebulaOrbs.forEach(orb => {
    const grad = ctx.createRadialGradient(orb.x, orb.y, 10, orb.x, orb.y, orb.r);
    grad.addColorStop(0, orb.color);
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
    ctx.fill();
  });

  // 2. Twinkling Stars
  stars.forEach(s => {
    ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  });

  // 3. Soft Drifting Ambient Glow Motes & Subtle Outer Radar Ring
  ctx.save();
  bgNodes.forEach((a, idx) => {
    ctx.fillStyle = idx % 2 === 0 ? 'rgba(0, 242, 254, 0.28)' : 'rgba(255, 78, 205, 0.22)';
    ctx.beginPath();
    ctx.arc(a.x, a.y, a.r * 0.85, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.translate(CENTER_X, CENTER_Y);
  ctx.rotate(ringPulse * 0.08);
  ctx.beginPath();
  ctx.arc(0, 0, arenaRadius + 22, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(0, 242, 254, 0.16)';
  ctx.lineWidth = 2;
  ctx.setLineDash([12, 18]);
  ctx.stroke();
  ctx.restore();

  // Apply Screen Shake
  ctx.save();
  if (shakeIntensity > 0) {
    const sx = (Math.random() - 0.5) * shakeIntensity * 2;
    const sy = (Math.random() - 0.5) * shakeIntensity * 2;
    ctx.translate(sx, sy);
  }

  // 4. Shockwaves
  shockwaves.forEach(sw => {
    ctx.save();
    ctx.beginPath();
    ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
    ctx.strokeStyle = sw.color;
    ctx.globalAlpha = Math.max(0, sw.alpha);
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.restore();
  });

  // 5. Clean Continuous Neon Arena Ring (Cyan-to-Pink Gradient Like Reference Video)
  ctx.save();
  const pulseGlow = 26 + Math.sin(ringPulse) * 10;
  ctx.beginPath();
  ctx.arc(CENTER_X, CENTER_Y, arenaRadius, 0, Math.PI * 2);
  if (lockdownActive) {
    ctx.strokeStyle = '#ffd000';
    ctx.shadowColor = '#ffd000';
  } else {
    const ringGrad = ctx.createLinearGradient(
      CENTER_X,
      CENTER_Y - arenaRadius,
      CENTER_X,
      CENTER_Y + arenaRadius
    );
    ringGrad.addColorStop(0, '#00f2fe');
    ringGrad.addColorStop(0.55, '#6a7bff');
    ringGrad.addColorStop(1, '#ff2a85');
    ctx.strokeStyle = ringGrad;
    ctx.shadowColor = '#00f2fe';
  }
  ctx.lineWidth = 13;
  ctx.shadowBlur = pulseGlow;
  ctx.stroke();
  ctx.restore();

  // 6. Black Hole Vortex (Swells Big When Triggered)
  blackHoleAngle += blackHoleActive ? 0.18 : 0.04;
  ctx.save();
  ctx.translate(CENTER_X, CENTER_Y);
  ctx.rotate(blackHoleAngle);

  const bhGrad = ctx.createRadialGradient(0, 0, 10, 0, 0, bhCurrentRadius);
  bhGrad.addColorStop(0, '#000000');
  bhGrad.addColorStop(0.45, '#240046');
  bhGrad.addColorStop(0.78, blackHoleActive ? '#ff007f' : 'rgba(157, 78, 221, 0.35)');
  bhGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

  ctx.fillStyle = bhGrad;
  ctx.beginPath();
  ctx.arc(0, 0, bhCurrentRadius, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = blackHoleActive ? 'rgba(0, 242, 254, 0.85)' : 'rgba(157, 78, 221, 0.35)';
  ctx.lineWidth = blackHoleActive ? 4.5 : 2;
  for (let arm = 0; arm < 3; arm++) {
    ctx.rotate((Math.PI * 2) / 3);
    ctx.beginPath();
    ctx.arc(bhCurrentRadius * 0.28, 0, bhCurrentRadius * 0.35, 0, Math.PI * 1.15);
    ctx.stroke();
  }

  ctx.fillStyle = '#000';
  ctx.beginPath();
  ctx.arc(0, 0, blackHoleActive ? 46 : 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 7. Gravity Tractor Beam to Target Flag
  if (blackHoleActive && targetBall) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(CENTER_X, CENTER_Y);
    ctx.lineTo(targetBall.x, targetBall.y);
    ctx.strokeStyle = 'rgba(255, 0, 127, 0.85)';
    ctx.lineWidth = 7;
    ctx.setLineDash([14, 10]);
    ctx.lineDashOffset = -blackHoleAngle * 42;
    ctx.stroke();
    ctx.restore();
  }

  // 8. Flag Balls + Viewer Name Tags Below Each Flag
  balls.forEach(b => {
    const r = b.radius * b.scale;

    ctx.save();
    if (ghostModeActive) {
      ctx.globalAlpha = 0.48;
    }

    if (b.trail.length > 1 && (speedMultiplier > 1.1 || b === targetBall)) {
      for (let t = 0; t < b.trail.length; t++) {
        const pt = b.trail[t];
        const ratio = t / b.trail.length;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, r * ratio * 0.8, 0, Math.PI * 2);
        ctx.fillStyle =
          b === targetBall
            ? `rgba(255, 0, 127, ${ratio * 0.38})`
            : `rgba(0, 242, 254, ${ratio * 0.25})`;
        ctx.fill();
      }
    }

    // Clip & Spin Flag While Swallowed
    ctx.save();
    ctx.beginPath();
    ctx.arc(b.x, b.y, r, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();

    ctx.translate(b.x, b.y);
    ctx.rotate(b.spin || 0);

    const img = flagImages[b.country.code];
    if (img && img.complete && img.naturalWidth > 0) {
      ctx.drawImage(img, -r * 1.25, -r, r * 2.5, r * 2);
    } else {
      ctx.fillStyle = '#2b2d42';
      ctx.fillRect(-r, -r, r * 2, r * 2);
    }
    ctx.restore();

    ctx.beginPath();
    ctx.arc(b.x, b.y, r, 0, Math.PI * 2);
    if (b === targetBall) {
      ctx.strokeStyle = '#ff007f';
      ctx.lineWidth = 6;
    } else if (b.isGiant) {
      ctx.strokeStyle = '#ffd000';
      ctx.lineWidth = 6;
    } else {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
      ctx.lineWidth = 2.5;
    }
    ctx.stroke();

    if (balls.length <= 28 && r > 12) {
      ctx.font = '700 15px Segoe UI, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
      ctx.shadowColor = '#000';
      ctx.shadowBlur = 6;
      ctx.fillText(b.player, b.x, b.y + r + 16);
    }

    ctx.restore();
  });

  // 9. Particles
  particles.forEach(p => {
    ctx.save();
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  // 10. Floating Elimination Callouts
  floatingTexts.forEach(ft => {
    ctx.save();
    ctx.globalAlpha = Math.max(0, ft.life);
    ctx.font = '900 32px Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = ft.color;
    ctx.shadowColor = '#000';
    ctx.shadowBlur = 10;
    ctx.fillText(ft.text, ft.x, ft.y);
    ctx.restore();
  });

  ctx.restore(); // End Screen Shake

  // 11. Confetti
  cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  confetti.forEach(c => {
    cCtx.save();
    cCtx.translate(c.x, c.y);
    cCtx.rotate(c.rot);
    cCtx.fillStyle = c.color;
    cCtx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
    cCtx.restore();
  });
}

// ================= METEOR / SHOOTING STAR SYSTEM =================
let meteors = [];

function spawnMeteor() {
  const colors = ['#00f2fe', '#ff007f', '#ffd000', '#9d4edd', '#00ff88'];
  meteors.push({
    x: Math.random() * meteorCanvas.width,
    y: -20,
    vx: -2 + Math.random() * 4,
    vy: 3 + Math.random() * 5,
    length: 40 + Math.random() * 80,
    color: colors[Math.floor(Math.random() * colors.length)],
    alpha: 0.6 + Math.random() * 0.4,
    life: 1.0,
    decay: 0.008 + Math.random() * 0.012
  });
}

function updateAndDrawMeteors() {
  mCtx.clearRect(0, 0, meteorCanvas.width, meteorCanvas.height);

  // Spawn new meteors randomly
  if (Math.random() < 0.025) spawnMeteor();

  for (let i = meteors.length - 1; i >= 0; i--) {
    const m = meteors[i];
    m.x += m.vx;
    m.y += m.vy;
    m.life -= m.decay;

    if (m.life <= 0 || m.y > meteorCanvas.height + 50) {
      meteors.splice(i, 1);
      continue;
    }

    const tailX = m.x - (m.vx / Math.hypot(m.vx, m.vy)) * m.length;
    const tailY = m.y - (m.vy / Math.hypot(m.vx, m.vy)) * m.length;

    const grad = mCtx.createLinearGradient(tailX, tailY, m.x, m.y);
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(1, m.color);

    mCtx.save();
    mCtx.globalAlpha = m.alpha * m.life;
    mCtx.strokeStyle = grad;
    mCtx.lineWidth = 2;
    mCtx.beginPath();
    mCtx.moveTo(tailX, tailY);
    mCtx.lineTo(m.x, m.y);
    mCtx.stroke();

    // Glow at head
    mCtx.fillStyle = m.color;
    mCtx.shadowColor = m.color;
    mCtx.shadowBlur = 12;
    mCtx.beginPath();
    mCtx.arc(m.x, m.y, 2, 0, Math.PI * 2);
    mCtx.fill();
    mCtx.restore();
  }
}

// ================= FLOATING ORB SPAWNER =================
function initFloatingOrbs() {
  const container = document.getElementById('floating-orbs');
  if (!container) return;

  const orbColors = [
    'rgba(0, 242, 254, 0.3)',
    'rgba(255, 0, 127, 0.25)',
    'rgba(157, 78, 221, 0.3)',
    'rgba(255, 208, 0, 0.2)',
    'rgba(0, 255, 136, 0.25)'
  ];

  function createOrb() {
    const orb = document.createElement('div');
    orb.className = 'floating-orb';
    const size = 4 + Math.random() * 10;
    const color = orbColors[Math.floor(Math.random() * orbColors.length)];
    orb.style.width = size + 'px';
    orb.style.height = size + 'px';
    orb.style.left = Math.random() * 100 + '%';
    orb.style.backgroundColor = color;
    orb.style.boxShadow = `0 0 ${size * 2}px ${color}`;
    orb.style.animationDuration = (8 + Math.random() * 12) + 's';
    orb.style.animationDelay = Math.random() * 5 + 's';
    container.appendChild(orb);

    // Remove and respawn after animation
    orb.addEventListener('animationend', () => {
      orb.remove();
      createOrb();
    });
  }

  for (let i = 0; i < 20; i++) {
    setTimeout(() => createOrb(), Math.random() * 3000);
  }
}

// ================= ENHANCED SOUND EFFECTS =================
function playSound(type) {
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain);
  gain.connect(audioCtx.destination);

  if (type === 'bounce') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(260 + Math.random() * 140, now);
    osc.frequency.exponentialRampToValueAtTime(90, now + 0.05);
    gain.gain.setValueAtTime(0.025, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    osc.start(now);
    osc.stop(now + 0.05);
  } else if (type === 'tick') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, now);
    osc.frequency.exponentialRampToValueAtTime(440, now + 0.06);
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    osc.start(now);
    osc.stop(now + 0.06);
  } else if (type === 'lockon') {
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(680, now + 0.18);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.start(now);
    osc.stop(now + 0.22);
  } else if (type === 'blackhole') {
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(185, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + 1.3);
    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.3);
    osc.start(now);
    osc.stop(now + 1.3);
  } else if (type === 'eliminate') {
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(95, now + 0.35);
    gain.gain.setValueAtTime(0.26, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    osc.start(now);
    osc.stop(now + 0.35);
  } else if (type === 'chaos') {
    osc.type = 'square';
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.setValueAtTime(420, now + 0.1);
    osc.frequency.setValueAtTime(640, now + 0.2);
    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
    osc.start(now);
    osc.stop(now + 0.45);
  } else if (type === 'finaltwo') {
    [440, 554.37, 659.25].forEach((freq, idx) => {
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = 'sawtooth';
      o.connect(g);
      g.connect(audioCtx.destination);
      o.frequency.setValueAtTime(freq, now + idx * 0.08);
      g.gain.setValueAtTime(0.12, now + idx * 0.08);
      g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.32);
      o.start(now + idx * 0.08);
      o.stop(now + idx * 0.08 + 0.32);
    });
  } else if (type === 'win') {
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = 'triangle';
      o.connect(g);
      g.connect(audioCtx.destination);
      o.frequency.setValueAtTime(freq, now + idx * 0.12);
      g.gain.setValueAtTime(0.24, now + idx * 0.12);
      g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.12 + 0.55);
      o.start(now + idx * 0.12);
      o.stop(now + idx * 0.12 + 0.55);
    });
  } else if (type === 'countdown_beep') {
    osc.type = 'square';
    osc.frequency.setValueAtTime(1200, now);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    osc.start(now);
    osc.stop(now + 0.08);
  } else if (type === 'whoosh') {
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(800, now);
    osc.frequency.exponentialRampToValueAtTime(100, now + 0.3);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    osc.start(now);
    osc.stop(now + 0.3);
  } else if (type === 'powerup') {
    [330, 440, 554, 660].forEach((freq, idx) => {
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = 'sine';
      o.connect(g);
      g.connect(audioCtx.destination);
      o.frequency.setValueAtTime(freq, now + idx * 0.06);
      g.gain.setValueAtTime(0.1, now + idx * 0.06);
      g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.2);
      o.start(now + idx * 0.06);
      o.stop(now + idx * 0.06 + 0.2);
    });
  }
}

function gameLoop() {
  updatePhysics();
  draw();
  updateAndDrawMeteors();
  requestAnimationFrame(gameLoop);
}

startBtn.addEventListener('click', () => {
  startOverlay.classList.add('hidden');
  initAudio();
  initFloatingOrbs();
  updateLeaderboardsUI();
  startNewRound();
  gameLoop();
});
