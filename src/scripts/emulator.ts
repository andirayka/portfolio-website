/**
 * Phone emulator controller — vanilla TS, no framework.
 * Modes: home | interact | xray | autotest. The phone never tilts.
 */

type Mode = 'home' | 'interact' | 'xray' | 'autotest';

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) =>
  r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) =>
  [...r.querySelectorAll<T>(s)];

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const phoneFrame = $('#phone-frame')!;
const island = $('#island')!;
const islandText = $('#island-text')!;
const statusBarEl = $('#statusbar')!;
const autotestPanel = $('#autotest-panel')!;
const autotestSteps = $('#autotest-steps')!;
const autotestCount = $('#autotest-count')!;
const touchRing = $('#touch-ring')!;
const lockscreen = $('#lockscreen') as HTMLButtonElement;

const NAMES: Record<string, string> = {
  home: 'Launcher',
  hyperscal: 'Field App',
  abba: 'Dispatch',
  songstats: 'Analytics',
  mabaat: 'Booking',
};

let activeScreen = 'hyperscal';
let mode: Mode = 'interact';
let manualLock = false;
let toastTimer = 0;
let testToken = 0;

function toast(msg: string, sticky = false) {
  islandText.textContent = msg;
  island.classList.add('is-toast');
  statusBarEl.classList.add('island-expanded');
  window.clearTimeout(toastTimer);
  if (!sticky) {
    toastTimer = window.setTimeout(() => {
      island.classList.remove('is-toast');
      statusBarEl.classList.remove('island-expanded');
      islandText.textContent = NAMES[activeScreen] ?? 'Selected work';
    }, 2400);
  }
}

/* ---------- Live clock ---------- */
function tickClock() {
  const now = new Date();
  const time = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }).replace(/\s?[AP]M/i, '');
  const clock = $('#clock'); if (clock) clock.textContent = time;
  const lockTime = $('#lock-time'); if (lockTime) lockTime.textContent = time;
  const lockDate = $('#lock-date');
  if (lockDate) lockDate.textContent = now.toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long' });
}
tickClock();
window.setInterval(tickClock, 30000);

/* ---------- Screen switching ---------- */
function showScreen(id: string) {
  activeScreen = id;
  $$('.app-screen').forEach((s) => {
    const on = s.getAttribute('data-screen') === id;
    s.classList.toggle('is-active', on);
    s.setAttribute('aria-hidden', String(!on));
  });
  $$('.xray-notes').forEach((n) =>
    n.classList.toggle('is-on', n.getAttribute('data-xray-for') === id),
  );
  islandText.textContent = NAMES[id] ?? id[0].toUpperCase() + id.slice(1);
  $$('.chapter').forEach((c) => c.classList.toggle('is-active', c.getAttribute('data-app') === id));
}

function setPressed(m: Mode) {
  $$<HTMLButtonElement>('.dock button').forEach((b) =>
    b.setAttribute('aria-pressed', String(b.dataset.mode === m)),
  );
}

/* ---------- Hyperscal ---------- */
interface QueueItem { asset: string; finding: string; note: string; status: 'queued' | 'syncing' | 'synced' }
const queue: QueueItem[] = [];
const hsConn = $('#hs-conn') as HTMLButtonElement;
const hsConnLabel = $('#hs-conn-label')!;
const hsForm = $('#hs-form') as HTMLFormElement;
const hsNote = $('#hs-note') as HTMLInputElement;
const hsFinding = $('#hs-finding') as HTMLSelectElement;
const hsError = $('#hs-error')!;
const hsQueueList = $('#hs-queue-list')!;
const hsQueueCount = $('#hs-queue-count')!;

const isOnline = () => hsConn.getAttribute('aria-checked') === 'true';

function renderQueue() {
  const pending = queue.filter((q) => q.status !== 'synced').length;
  hsQueueCount.textContent = pending ? `${pending} queued` : 'All synced';
  hsQueueList.innerHTML = queue.length
    ? queue.map((q) => {
        const tag = q.status === 'synced' ? '<span class="tag tag-ok">Synced ✓</span>'
          : q.status === 'syncing' ? '<span class="tag">Syncing…</span>'
          : '<span class="tag tag-warn">Queued</span>';
        return `<li><span class="queue-item-text"><strong>${q.asset}</strong> · ${q.finding} — ${q.note}</span>${tag}</li>`;
      }).join('')
    : '<li class="queue-empty">Nothing queued yet.</li>';
}

function submitInspection(noteOverride?: string) {
  const note = (noteOverride ?? hsNote.value).trim();
  if (!note) {
    hsError.hidden = false;
    hsNote.focus();
    return false;
  }
  hsError.hidden = true;
  const item: QueueItem = {
    asset: 'Tower T-114',
    finding: hsFinding.value,
    note,
    status: isOnline() ? 'synced' : 'queued',
  };
  queue.unshift(item);
  renderQueue();
  if (isOnline()) toast('Synced · inspection uploaded');
  else toast(`Offline · ${queue.filter((q) => q.status === 'queued').length} queued`);
  if (!noteOverride) hsNote.value = '';
  return true;
}

function setOnline(next: boolean) {
  hsConn.setAttribute('aria-checked', String(next));
  hsConnLabel.textContent = next ? 'Online' : 'Offline';
  if (!next) { toast('Offline · changes queue locally'); return; }
  const pending = queue.filter((q) => q.status === 'queued');
  if (!pending.length) { toast('Online · queue empty'); return; }
  pending.forEach((item, i) => {
    window.setTimeout(() => {
      item.status = 'syncing'; renderQueue();
      window.setTimeout(() => {
        item.status = 'synced'; renderQueue();
        if (i === pending.length - 1) toast(`Queue flushed · ${pending.length} synced`);
      }, reduced ? 0 : 320);
    }, reduced ? 0 : i * 420);
  });
}

hsConn.addEventListener('click', () => setOnline(!isOnline()));
hsForm.addEventListener('submit', (e) => { e.preventDefault(); submitInspection(); });

/* ---------- ABBA ---------- */
const abbaManualBtn = $('#abba-manual-btn') as HTMLButtonElement;
const abbaAutoBtn = $('#abba-auto-btn') as HTMLButtonElement;
function setAbbaMode(auto: boolean) {
  abbaManualBtn.setAttribute('aria-pressed', String(!auto));
  abbaAutoBtn.setAttribute('aria-pressed', String(auto));
  ($('#abba-manual-panel') as HTMLElement).hidden = auto;
  ($('#abba-auto-panel') as HTMLElement).hidden = !auto;
  $('#pin-aina')?.classList.toggle('is-nearest', auto);
  toast(auto ? 'Auto-assigned in 20s' : 'Manual · conflict to resolve');
}
abbaManualBtn.addEventListener('click', () => setAbbaMode(false));
abbaAutoBtn.addEventListener('click', () => setAbbaMode(true));

/* ---------- Songstats ---------- */
const ssBeforeBtn = $('#ss-before-btn') as HTMLButtonElement;
const ssAfterBtn = $('#ss-after-btn') as HTMLButtonElement;
function setSsMode(after: boolean) {
  ssBeforeBtn.setAttribute('aria-pressed', String(!after));
  ssAfterBtn.setAttribute('aria-pressed', String(after));
  ($('#ss-stats-before') as HTMLElement).hidden = after;
  ($('#ss-stats-after') as HTMLElement).hidden = !after;
  $('.spark')?.classList.toggle('is-after', after);
  toast(after ? 'Optimized · −~2s load' : 'Legacy · redundant requests');
}
ssBeforeBtn.addEventListener('click', () => setSsMode(false));
ssAfterBtn.addEventListener('click', () => setSsMode(true));

/* ---------- Mabaat ---------- */
const mbListBtn = $('#mb-list-btn') as HTMLButtonElement;
const mbMapBtn = $('#mb-map-btn') as HTMLButtonElement;
const mbColdBtn = $('#mb-cold-btn') as HTMLButtonElement;
const mbCachedBtn = $('#mb-cached-btn') as HTMLButtonElement;
const mbStatus = $('#mb-status')!;
const mbSkeletons = $('#mb-skeletons')!;
const mbProperties = $('#mb-properties') as HTMLElement;

function setMbView(map: boolean) {
  mbListBtn.setAttribute('aria-pressed', String(!map));
  mbMapBtn.setAttribute('aria-pressed', String(map));
  ($('#mb-list-view') as HTMLElement).hidden = map;
  ($('#mb-map-view') as HTMLElement).hidden = !map;
}
mbListBtn.addEventListener('click', () => setMbView(false));
mbMapBtn.addEventListener('click', () => setMbView(true));

function replayMabaat(cached: boolean) {
  mbColdBtn.setAttribute('aria-pressed', String(!cached));
  mbCachedBtn.setAttribute('aria-pressed', String(cached));
  $$('.property-list li', mbProperties).forEach((li) => li.classList.remove('tag'));
  // Restart the staggered entrance.
  mbProperties.querySelectorAll('li').forEach((li) => {
    (li as HTMLElement).style.animation = 'none';
    void (li as HTMLElement).offsetWidth;
    (li as HTMLElement).style.animation = '';
    const tag = li.querySelector('.tag');
    if (tag) tag.textContent = cached ? 'Cached' : 'Fresh';
  });
  if (cached) {
    mbSkeletons.hidden = true;
    mbProperties.hidden = false;
    mbStatus.textContent = 'RTK Cache Hit · 0ms · above-the-fold first';
    mbStatus.classList.remove('is-cold');
    toast('RTK Cache Hit · 0ms');
  } else {
    mbProperties.hidden = true;
    mbSkeletons.hidden = false;
    mbStatus.textContent = 'Cold fetch · fetching properties…';
    mbStatus.classList.add('is-cold');
    window.setTimeout(() => {
      mbSkeletons.hidden = true;
      mbProperties.hidden = false;
      mbStatus.textContent = 'Cold fetch painted · secondary content last';
      toast('Cold fetch · progressive paint');
    }, reduced ? 0 : 950);
  }
}
mbColdBtn.addEventListener('click', () => replayMabaat(false));
mbCachedBtn.addEventListener('click', () => replayMabaat(true));
$('#mb-replay')!.addEventListener('click', () =>
  replayMabaat(mbCachedBtn.getAttribute('aria-pressed') === 'true'));

/* ---------- Signature demo actions (terracotta button + chapter triggers) ---------- */
function signatureAction() {
  if (!lockscreen.hidden) { wake(); return; }
  switch (activeScreen) {
    case 'hyperscal': submitInspection(); hsNote.focus({ preventScroll: true }); break;
    case 'abba': setAbbaMode(abbaAutoBtn.getAttribute('aria-pressed') !== 'true'); break;
    case 'songstats': setSsMode(ssAfterBtn.getAttribute('aria-pressed') !== 'true'); break;
    case 'mabaat': replayMabaat(true); break;
    case 'home': showScreen('hyperscal'); break;
    default: toast('Shipped · see dossier'); break;
  }
}
$('#btn-action')!.addEventListener('click', signatureAction);

function runChapterDemo(app: string) {
  switch (app) {
    case 'hyperscal':
      if (isOnline()) setOnline(false);
      submitInspection('Hairline crack at base — photo attached');
      break;
    case 'abba': setAbbaMode(true); break;
    case 'songstats': setSsMode(true); break;
    case 'mabaat': setMbView(false); replayMabaat(true); break;
  }
}

/* ---------- Lock / power ---------- */
function wake() {
  lockscreen.hidden = true;
  toast('Awake · pick up where you left off');
}
function toggleLock() {
  if (lockscreen.hidden) {
    lockscreen.hidden = false;
    toast('Locked · tap to wake', true);
  } else wake();
}
$('#btn-power')!.addEventListener('click', toggleLock);
lockscreen.addEventListener('click', wake);

/* ---------- Auto-Test (Maestro-style playback) ---------- */
interface TestStep { label: string; x: number; y: number; run?: () => void }
const TESTS: Record<string, TestStep[]> = {
  hyperscal: [
    { label: 'Open Field App', x: 50, y: 18 },
    { label: 'Go offline', x: 82, y: 24, run: () => { if (isOnline()) setOnline(false); } },
    { label: 'Submit inspection to queue', x: 50, y: 62, run: () => submitInspection('Auto-Test · Maestro check') },
    { label: 'Go online · verify queue flushed', x: 82, y: 24, run: () => setOnline(true) },
  ],
  abba: [
    { label: 'Open Dispatch', x: 50, y: 18 },
    { label: 'Switch to Auto-Dispatch', x: 74, y: 26, run: () => setAbbaMode(true) },
    { label: 'Verify nearest cleaner highlighted', x: 40, y: 48 },
    { label: 'Confirm slot blocked · 0 overlaps', x: 50, y: 74 },
  ],
  songstats: [
    { label: 'Open Analytics', x: 50, y: 18 },
    { label: 'Switch to After · Optimized', x: 74, y: 26, run: () => setSsMode(true) },
    { label: 'Verify requests deduped', x: 50, y: 58 },
    { label: 'Confirm −~2s page load', x: 50, y: 76 },
  ],
  mabaat: [
    { label: 'Open Booking', x: 50, y: 18 },
    { label: 'Replay cached load', x: 76, y: 26, run: () => replayMabaat(true) },
    { label: 'Verify instant above-fold paint', x: 50, y: 52 },
    { label: 'Confirm RTK cache hit · 0ms', x: 50, y: 78 },
  ],
  home: [
    { label: 'Open Launcher', x: 50, y: 20 },
    { label: 'Select an app', x: 28, y: 38, run: () => showScreen('hyperscal') },
    { label: 'Verify screen renders', x: 50, y: 55 },
    { label: 'Return to Launcher', x: 50, y: 88, run: () => showScreen('home') },
  ],
};

function cancelTest() {
  testToken++;
  touchRing.classList.remove('is-visible');
  touchRing.hidden = true;
}

async function runAutoTest() {
  const token = ++testToken;
  const steps = TESTS[activeScreen] ?? TESTS.home;
  autotestPanel.hidden = false;
  autotestCount.textContent = `· ${activeScreen === 'home' ? 'Launcher' : (NAMES[activeScreen] ?? activeScreen)}`;
  autotestSteps.innerHTML = steps.map((s) => `<li>${s.label}</li>`).join('');
  const items = $$('li', autotestSteps);
  touchRing.hidden = false;

  const screenBody = $('#screen-body')!;
  for (let i = 0; i < steps.length; i++) {
    if (token !== testToken) return;
    const step = steps[i];
    items[i].classList.add('is-running');
    const rect = screenBody.getBoundingClientRect();
    const x = (step.x / 100) * rect.width;
    const y = (step.y / 100) * rect.height;
    touchRing.style.transform = `translate(${x - 18}px, ${y - 18}px)`;
    touchRing.classList.remove('is-visible');
    void touchRing.offsetWidth;
    touchRing.classList.add('is-visible');
    step.run?.();
    await new Promise((r) => window.setTimeout(r, reduced ? 0 : 720));
    if (token !== testToken) return;
    items[i].classList.remove('is-running');
    items[i].classList.add('is-done');
  }
  if (token !== testToken) return;
  autotestCount.textContent = `· ${steps.length}/${steps.length} passed`;
  touchRing.classList.remove('is-visible');
  window.setTimeout(() => { if (token === testToken) toast(`Maestro ${steps.length}/${steps.length} Passed`); }, reduced ? 0 : 1350);
  window.setTimeout(() => { if (token === testToken) autotestPanel.hidden = true; }, reduced ? 0 : 3300);
}

/* ---------- Dock modes ---------- */
function setMode(next: Mode) {
  mode = next;
  document.body.dataset.mode = next;
  setPressed(next);
  if (next !== 'autotest') { cancelTest(); autotestPanel.hidden = true; }
  if (next === 'home') { manualLock = true; showScreen('home'); toast('Launcher · tap an app'); }
  if (next === 'interact') {
    manualLock = false;
    if (activeScreen === 'home') showScreen('hyperscal');
    toast(NAMES[activeScreen] ?? 'Interact');
  }
  if (next === 'xray') toast('X-Ray · architecture callouts');
  if (next === 'autotest') {
    if (!lockscreen.hidden) wake();
    void runAutoTest();
  }
}
$$<HTMLButtonElement>('.dock button').forEach((b) =>
  b.addEventListener('click', () => setMode(b.dataset.mode as Mode)),
);

/* ---------- Open-app buttons (launcher, ledger, dossiers) ---------- */
function openApp(id: string, opts: { manual?: boolean; scrollToPhone?: boolean } = {}) {
  cancelTest();
  if (mode === 'home' || mode === 'autotest') setMode('interact');
  manualLock = opts.manual ?? manualLock;
  showScreen(id);
  if (!lockscreen.hidden) wake();
  if (opts.scrollToPhone && window.innerWidth < 1024) {
    $('#phone')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
  }
}

const mobileScroll = () => window.innerWidth < 1024;

$$<HTMLButtonElement>('[data-open-app]').forEach((btn) =>
  btn.addEventListener('click', () => {
    const id = btn.dataset.openApp!;
    openApp(id, { manual: true, scrollToPhone: btn.closest('.app-screen') === null });
  }),
);

/* Chapter triggers drive the emulator, then run the demo. */
$$<HTMLButtonElement>('[data-trigger-app]').forEach((btn) =>
  btn.addEventListener('click', () => {
    manualLock = false;
    openApp(btn.dataset.triggerApp!, { manual: false, scrollToPhone: mobileScroll() });
    window.setTimeout(() => runChapterDemo(btn.dataset.triggerApp!), reduced ? 0 : 380);
  }),
);

/* ---------- Scroll sync (desktop ≥1024px, respects manual focus) ---------- */
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      if (manualLock || window.innerWidth < 1024) return;
      for (const e of entries) {
        if (e.isIntersecting) {
          const app = (e.target as HTMLElement).dataset.app;
          if (app && app !== activeScreen) {
            cancelTest();
            if (mode === 'autotest') setMode('interact');
            showScreen(app);
          }
        }
      }
    },
    { rootMargin: '-42% 0px -42% 0px', threshold: 0 },
  );
  $$('.chapter[data-app]').forEach((c) => io.observe(c));
}

/* Init */
showScreen('hyperscal');
setPressed('interact');
renderQueue();
