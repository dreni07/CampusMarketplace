const stage = document.querySelector('.stage');
const slides = [...document.querySelectorAll('.slide')];
const bar = document.querySelector('.bar');
const nav = bar.querySelector('nav');
const parts = [...new Set(slides.map((slide) => slide.dataset.part))];
const video = document.querySelector('video');
const frame = document.querySelector('iframe');
const isPrint = location.search.includes('print');
let current = 0;
let step = 0;

// ---------- small helpers ----------
const lastStep = (slide) => Math.max(0, ...[...slide.querySelectorAll('[data-s]')].map((el) => Number(el.dataset.s)));

// a phone held upright gets its own layout: 780 wide, as tall as the screen (see .mobile in deck.css)
const root = document.documentElement;
let fittedWidth = 0;

const fit = () => {
  // clientWidth, because Android's innerWidth grows with wide content
  const width = root.clientWidth;
  const height = innerHeight;
  // the on-screen keyboard also resizes the page, so ignore that
  if (width === fittedWidth && document.activeElement?.matches('input, iframe')) return;
  fittedWidth = width;
  const isMobile = width <= 900 && width < height;
  const changed = root.classList.toggle('mobile', isMobile) !== (stage.dataset.mobile === 'true');
  stage.dataset.mobile = isMobile;
  if (changed && slides[current].matches('.on')) showStep();

  if (isMobile) {
    const mobileScale = width / 780;
    stage.style.height = `${height / mobileScale}px`;
    stage.style.transform = `scale(${mobileScale})`;
    return;
  }
  stage.style.height = '';
  const scale = Math.min(width / 1920, height / 1080);
  stage.style.transform = `scale(${scale}) translate(-50%, -50%)`;
};

// comments, strings and keywords get a color
const paintCode = (pre) => {
  const safe = pre.textContent.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
  pre.innerHTML = safe.replace(/(\/\/ [^\n]*)|('[^']*'|"[^"]*"|`[^`]*`)|\b(const|if|return|useState|new)\b/g, (all, comment, text) => `<span class="${comment ? 'c' : text ? 's' : 'k'}">${all}</span>`);
};

const countUp = (el) => {
  const end = Number(el.dataset.end);
  const begin = performance.now() + 250;
  const tick = (now) => {
    const progress = Math.min(1, Math.max(0, (now - begin) / 1100));
    el.textContent = Math.round(end * (1 - (1 - progress) ** 4));
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

// ---------- the ticket that opens ----------
const journey = document.querySelector('.journey');
const sections = [{ top: 243, height: 168, scroll: 0 }, { top: 416, height: 1186, scroll: 376 }, { top: 1609, height: 280, scroll: 1033 }];
const mobileSections = [{ top: 366, height: 232, scroll: 0 }, { top: 606, height: 2312, scroll: 566 }, { top: 2922, height: 566, scroll: 2700 }];

const placeTicket = (slide, at) => {
  const card = slide.querySelector('.ticket');
  const board = slide.querySelector('.board');
  const column = slide.querySelectorAll('.col')[Math.max(0, at - 3)];
  const sheet = slide.querySelector('.sheet');
  const place = { x: board.offsetLeft + column.offsetLeft + 18, y: board.offsetTop + column.offsetTop + 92, w: card.offsetWidth, h: card.offsetHeight };
  Object.entries(place).forEach(([name, value]) => sheet.style.setProperty(`--${name}`, `${value}px`));

  const open = at >= 1 && at <= 3;
  const isMobile = root.classList.contains('mobile');
  const section = (isMobile ? mobileSections : sections)[Math.min(Math.max(at, 1), 3) - 1];
  const spot = slide.querySelector('.spot');
  slide.classList.toggle('open', open);
  if (open) slide.scrollTop = 0;
  slide.querySelector('.paper').style.transform = open ? `translateY(${-section.scroll}px)` : `scale(${place.w / (isMobile ? 700 : 1240)})`;
  spot.style.top = `${section.top}px`;
  spot.style.height = `${section.height}px`;
  slide.querySelectorAll('.parts p').forEach((p, i) => { p.style.setProperty('--n', i); p.classList.toggle('now', i === at); });
};

// ---------- proofs that run the site's own code (validation.js and format.js) ----------
const emailInput = document.querySelector('#try-email');
const emailForm = document.querySelector('.live-form');
const miniToast = document.querySelector('.mini-toast');
let typingTimer;
let miniToastTimer;

const checkEmail = () => {
  const error = emailError(emailInput.value);
  emailForm.classList.toggle('bad', error !== '');
  emailForm.classList.toggle('good', error === '');
  document.querySelector('#try-msg').textContent = error || 'Looks good';
};

// types a wrong email, waits, then types a correct one
const typeEmails = ([email, ...others]) => {
  emailInput.value = '';
  emailForm.classList.remove('bad', 'good');
  document.querySelector('#try-msg').textContent = '';
  const typeLetter = () => {
    emailInput.value = email.slice(0, emailInput.value.length + 1);
    if (emailInput.value.length < email.length) { typingTimer = setTimeout(typeLetter, 55); return; }
    checkEmail();
    if (others.length) typingTimer = setTimeout(() => typeEmails(others), 2200);
  };
  typingTimer = setTimeout(typeLetter, 700);
};

const showMiniToast = () => {
  clearTimeout(miniToastTimer);
  miniToast.classList.add('up');
  miniToastTimer = setTimeout(() => miniToast.classList.remove('up'), 2800);
};

const fillProofs = () => {
  const sales = [22, 35, 15, 27, 20]; // pastSales of the demo account in users.js
  document.querySelector('.chips').innerHTML = sales.map((price) => `<span>${formatPrice(price)}</span>`).join('+');
  document.querySelector('.total b').textContent = formatPrice(sales.reduce((total, price) => total + price, 0));
  const calls = [
    ['timeAgo(hoursAgo(2))', timeAgo(hoursAgo(2))],
    ['timeAgo(hoursAgo(30))', timeAgo(hoursAgo(30))],
    ['formatPrice(1250)', formatPrice(1250)],
    ["initialsOf('Arta Krasniqi')", initialsOf('Arta Krasniqi')],
  ];
  document.querySelector('.calls').innerHTML = calls.map(([call, result]) => `<p>${call}<b>${result}</b></p>`).join('');
};

const showProof = (slide) => {
  slide.querySelectorAll('.proof li').forEach((li, i) => { li.classList.toggle('now', i === step); li.classList.toggle('past', i < step); });
  slide.querySelectorAll('.screen').forEach((screen) => { screen.inert = !screen.matches('.shown'); });
  const open = slide.querySelector('.screen.shown');
  if (open.contains(miniToast)) setTimeout(showMiniToast, 700);
  if (open.contains(emailInput)) typeEmails(['arta@gmail.com', 'arta.krasniqi@student.uni-pr.edu']);
};

emailInput.addEventListener('input', () => { clearTimeout(typingTimer); checkEmail(); });
document.querySelector('.try').addEventListener('click', showMiniToast);

// ---------- Lighthouse scores: phone, then desktop ----------
const countTo = (el, end) => {
  const from = Number(el.textContent);
  const begin = performance.now();
  el.dataset.goal = end;
  const tick = (now) => {
    if (el.dataset.goal !== String(end)) return;
    const progress = Math.min(1, (now - begin) / 1300);
    el.textContent = Math.round(from + (end - from) * (1 - (1 - progress) ** 3));
    if (progress < 1) requestAnimationFrame(tick);
  };
  if (isPrint) el.textContent = end; else requestAnimationFrame(tick);
};

const showScores = (slide) => {
  const { scores, speed } = step === 0 ? window.SCORES.mobile : window.SCORES.desktop;
  slide.querySelectorAll('.arc').forEach((arc, i) => { arc.style.strokeDashoffset = 100 - scores[i]; });
  slide.querySelectorAll('.ring b').forEach((b, i) => countTo(b, scores[i]));
  slide.querySelectorAll('.speed b').forEach((b, i) => { b.textContent = speed[i]; });
  slide.querySelectorAll('.switch button').forEach((button, i) => { button.classList.toggle('on', i === step); button.setAttribute('aria-pressed', i === step); });
};

const emptyScores = (slide) => {
  slide.querySelectorAll('.arc').forEach((arc) => { arc.style.strokeDashoffset = 100; });
  slide.querySelectorAll('.ring b').forEach((b) => { b.dataset.goal = ''; b.textContent = 0; });
};

document.querySelector('.measured').textContent = `Live home page, middle result of 3 runs, ${new Date(window.SCORES.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}`;
document.querySelectorAll('.switch button').forEach((button, i) => button.addEventListener('click', () => { step = i; showStep(); }));

// ---------- file structure: pick a page, see its three files ----------
const pageButtons = document.querySelectorAll('.picker button');

const pickPage = (page) => {
  pageButtons.forEach((button) => { button.classList.toggle('on', button.dataset.page === page); button.setAttribute('aria-pressed', button.dataset.page === page); });
  document.querySelectorAll('.files [data-ext]').forEach((el) => {
    el.textContent = `${page}.${el.dataset.ext}`;
    el.classList.remove('swap');
    el.getBoundingClientRect(); // so the animation starts again
    el.classList.add('swap');
  });
};

pageButtons.forEach((button) => button.addEventListener('click', () => pickPage(button.dataset.page)));

// ---------- moving through the slides ----------
const showStep = () => {
  const slide = slides[current];
  slide.dataset.step = step;
  slide.querySelectorAll('[data-s]').forEach((el) => el.classList.toggle('shown', Number(el.dataset.s) <= step));
  slide.querySelectorAll('[data-only]').forEach((el) => el.classList.toggle('shown', Number(el.dataset.only) === step));
  clearTimeout(typingTimer);
  if (slide.matches('.journey')) placeTicket(slide, step);
  if (slide.matches('.proofs')) showProof(slide);
  if (slide.matches('.scores')) showScores(slide);
  slide.querySelectorAll('.steps li').forEach((li, i) => { li.classList.toggle('now', i === step); li.classList.toggle('past', i < step); });
};

const show = (index, atEnd = false) => {
  current = Math.min(Math.max(index, 0), slides.length - 1);
  const slide = slides[current];
  step = atEnd ? lastStep(slide) : 0;
  slides.forEach((el) => { el.classList.toggle('on', el === slide); el.inert = el !== slide; });
  slide.scrollTop = 0;
  // back to zero first, so the rings fill up every time the slide opens
  if (slide.matches('.files')) pickPage('swaps');
  if (slide.matches('.scores')) { emptyScores(slide); slide.getBoundingClientRect(); }
  showStep();

  slide.querySelectorAll('[data-end]').forEach(countUp);
  bar.classList.toggle('light', slide.classList.contains('dark'));
  bar.classList.toggle('off', slide.contains(video));
  bar.querySelector('.count').textContent = `${current + 1} / ${slides.length}`;
  nav.querySelectorAll('a').forEach((a) => a.classList.toggle('on', a.textContent === slide.dataset.part));

  if (slide.contains(video)) { video.currentTime = 0; video.play().catch(() => { video.muted = true; video.play().catch(() => {}); }); } else video.pause();
  if (slide.contains(frame) && !frame.src) frame.src = frame.dataset.src;
  history.replaceState(null, '', `#${current + 1}`);
 
};

const next = () => {
  if (step < lastStep(slides[current])) { step += 1; showStep(); } else if (current < slides.length - 1) show(current + 1);
};

const back = () => {
  if (step > 0) { step -= 1; showStep(); } else if (current > 0) show(current - 1, true);
};

// ---------- keys and buttons ----------
const onKey = (event) => {
  const onButton = event.target.closest?.('button') && [' ', 'Enter'].includes(event.key);
  const isTyping = event.target.matches?.('input') && !['ArrowRight', 'ArrowLeft', 'PageDown', 'PageUp'].includes(event.key);
  if (event.metaKey || event.ctrlKey || onButton || isTyping) return;
  const actions = {
    ArrowRight: next, PageDown: next, ' ': next, ArrowLeft: back, PageUp: back,
    Home: () => show(0), End: () => show(slides.length - 1),
    f: () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.()),
  };
  const action = actions[event.key] || actions[event.key.toLowerCase()];
  if (action) { event.preventDefault(); action(); }
};

parts.forEach((part) => {
  const a = document.createElement('a');
  a.textContent = part;
  a.addEventListener('click', () => show(slides.findIndex((slide) => slide.dataset.part === part)));
  nav.append(a);
});
bar.querySelector('.next').addEventListener('click', next);
bar.querySelector('.prev').addEventListener('click', back);
document.addEventListener('keydown', onKey);
video.addEventListener('ended', () => { if (slides[current].contains(video)) next(); });
addEventListener('resize', fit);

// ---------- swiping on a phone ----------
let touchStart = null;
stage.addEventListener('touchstart', (event) => {
  const { clientX, clientY } = event.touches[0];
  touchStart = event.touches.length === 1 && !event.target.closest('input') ? { clientX, clientY } : null;
}, { passive: true });
stage.addEventListener('touchend', (event) => {
  if (!touchStart) return;
  const across = event.changedTouches[0].clientX - touchStart.clientX;
  const down = event.changedTouches[0].clientY - touchStart.clientY;
  touchStart = null;
  if (Math.abs(across) < 50 || Math.abs(across) < Math.abs(down) * 1.5) return;
  if (across < 0) next(); else back();
}, { passive: true });

// ---------- live demo ----------
const device = document.querySelector('.device');
const storeList = document.querySelector('.store ul');
const sizeButtons = document.querySelectorAll('[data-size]');
let lastStore = {};

sizeButtons.forEach((button) => button.addEventListener('click', () => {
  device.className = `device ${button.dataset.size}`;
  sizeButtons.forEach((other) => other.classList.toggle('on', other === button));
}));

document.querySelector('.reset').addEventListener('click', () => {
  localStorage.clear();
  frame.src = frame.dataset.src;
});

// Esc inside the site gives the keyboard back to the slides; a clicker's Page keys always work
frame.addEventListener('load', () => {
  try {
    frame.contentWindow.addEventListener('keydown', (event) => {
      if (event.key === 'PageDown') next();
      else if (event.key === 'PageUp') back();
      else if (event.key === 'Escape' && !frame.contentDocument.querySelector('dialog[open]')) { frame.blur(); window.focus(); }
    });
  } catch { /* opened as a file: the browser keeps the two pages apart */ }
});

const describe = (key, value) => {
  if (key === 'session') return `account ${value.userId}`;
  if (key === 'accounts') return value.map((account) => account.email).join(', ');
  if (key.startsWith('saved')) return `[${value.join(', ')}]`;
  if (Array.isArray(value)) return `${value.length} items${value[0] ? `, first: ${value[0].theirItem ? `${value[0].yourItem} for ${value[0].theirItem} (${value[0].status})` : `${value[0].title || value[0]}${value[0].status ? ` (${value[0].status})` : ''}`}` : ''}`;
  return JSON.stringify(value).slice(0, 90);
};

const showStore = () => {
  if (!slides[current].contains(frame)) return;
  const now = {};
  Object.keys(localStorage).sort().forEach((key) => { now[key] = localStorage.getItem(key); });
  if (JSON.stringify(now) === JSON.stringify(lastStore)) return;
  const changed = Object.keys(now).filter((key) => now[key] !== lastStore[key]);
  const isFirst = Object.keys(lastStore).length === 0;
  const important = ['session', 'accounts', 'swapOffers', 'myListings', 'saved'];
  const rank = (key) => { const i = important.findIndex((name) => key.startsWith(name)); return i < 0 ? 9 : i; };
  storeList.replaceChildren(...Object.keys(now).filter((key) => rank(key) < 9).sort((a, b) => rank(a) - rank(b)).map((key) => {
    const li = document.createElement('li');
    const name = document.createElement('b');
    name.textContent = key;
    li.append(name, describe(key, JSON.parse(now[key])));
    if (!isFirst && changed.includes(key)) { li.classList.add('new'); setTimeout(() => li.classList.remove('new'), 900); }
    return li;
  }));
  lastStore = now;
};
setInterval(showStore, 300);

// ---------- start ----------
fillProofs();
document.querySelectorAll('pre').forEach(paintCode);
slides.forEach((slide) => slide.querySelectorAll('.in').forEach((el, i) => el.style.setProperty('--i', i)));
document.querySelectorAll('[data-fact], [data-test]').forEach((el) => {
  el.textContent = el.dataset.fact ? window.FACTS[el.dataset.fact] : window.TESTS[el.dataset.test];
});
document.querySelectorAll('.stats b').forEach((b) => {
  const number = b.querySelector('span') || b;
  if (!b.querySelector('small') || b.querySelector('span')) number.dataset.end = number.textContent;
});

if (isPrint) {
  pickPage('swaps');
  document.documentElement.classList.add('print');
  // on paper nothing moves, so the open ticket gets its own page
  const opened = journey.cloneNode(true);
  opened.dataset.copy = '1';
  journey.before(opened);
  slides.splice(slides.indexOf(journey), 0, opened);
  // each proof gets its own page too
  document.querySelectorAll('.proofs, .scores, .files').forEach((slide) => {
    const copies = Array.from({ length: lastStep(slide) }, (_, i) => { const copy = slide.cloneNode(true); copy.dataset.copy = i; return copy; });
    slide.before(...copies);
    slides.splice(slides.indexOf(slide), 0, ...copies);
  });
  slides.forEach((slide, i) => { current = i; step = slide.dataset.copy ? Number(slide.dataset.copy) : lastStep(slide); showStep(); });
  clearTimeout(typingTimer);
  document.querySelectorAll('.live-form').forEach((form) => { form.classList.add('bad'); form.querySelector('input').value = 'arta@gmail.com'; form.querySelector('p').textContent = emailError('arta@gmail.com'); });
  document.querySelectorAll('.mini-toast').forEach((toast) => toast.classList.add('up'));
} else {
  fit();
  show(Number(location.hash.slice(1)) - 1 || 0);
}
