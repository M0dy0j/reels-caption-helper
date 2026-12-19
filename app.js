// Caption ideas and hashtag sets for each mood. Edit these lists to add your own.
const MOODS = {
  rain: {
    label: 'مطر',
    ideas: [
      'المطر هان إله ريحة غير 🌧️',
      'صوت المطر على الشبابيك… وبس هيك',
      'كاسة شاي وشتوية، شو بدنا أحلى؟',
    ],
    tags: ['#مطر', '#شتاء', '#غزة', '#فلسطين', '#vibes', '#rain', '#reels'],
  },
  sea: {
    label: 'بحر',
    ideas: [
      'البحر بضل أوفى صاحب 🌊',
      'غروب وموج وهدوء',
      'كل همومي بتروح لما أقعد هان',
    ],
    tags: ['#بحر', '#غروب', '#غزة', '#فلسطين', '#sea', '#sunset', '#reels'],
  },
  food: {
    label: 'أكل',
    ideas: [
      'أكلة بتحكي عن البيت 🍲',
      'الطعم اللي ما بتنساه',
      'أكل بسيط بس بيسوى الدنيا',
    ],
    tags: ['#أكل', '#أكل_فلسطيني', '#مطبخ', '#فلسطين', '#food', '#foodie', '#reels'],
  },
  night: {
    label: 'ليل',
    ideas: [
      'الليل هان إله حكاية 🌙',
      'هدوء آخر الليل',
      'نجوم وسما صافية',
    ],
    tags: ['#ليل', '#سهرة', '#غزة', '#فلسطين', '#night', '#vibes', '#reels'],
  },
  quote: {
    label: 'اقتباس',
    ideas: [
      'جملة علقت معي اليوم 📖',
      'كلام بستاهل يتقرا مرتين',
      'شو رأيك بهالكلام؟',
    ],
    tags: ['#اقتباسات', '#كلام', '#أدب', '#شعر', '#quotes', '#vibes', '#reels'],
  },
};

const ALWAYS = ['#m7md_vibes'];
const MAX_CHARS = 2200;
const MAX_TAGS = 30;

let mood = 'rain';
let selected = new Set();

const $ = (id) => document.getElementById(id);

function chip(text, pressed, onClick, role) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'chip';
  b.textContent = text;
  if (role === 'radio') {
    b.setAttribute('role', 'radio');
    b.setAttribute('aria-checked', String(pressed));
  } else {
    b.setAttribute('aria-pressed', String(pressed));
  }
  b.addEventListener('click', onClick);
  return b;
}

function render() {
  const m = MOODS[mood];
  $('moods').replaceChildren(
    ...Object.entries(MOODS).map(([key, val]) =>
      chip(val.label, key === mood, () => pickMood(key), 'radio')));

  $('ideas').replaceChildren(...m.ideas.map((text) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'idea';
    b.textContent = text;
    b.addEventListener('click', () => { $('caption').value = text; update(); });
    return b;
  }));

  $('tags').replaceChildren(...[...m.tags, ...ALWAYS].map((t) =>
    chip(t, selected.has(t), () => {
      selected.has(t) ? selected.delete(t) : selected.add(t);
      render();
    })));
  update();
}

function pickMood(key) {
  mood = key;
  selected = new Set([...MOODS[key].tags.slice(0, 5), ...ALWAYS]);
  render();
}

function fullCaption() {
  const text = $('caption').value.trim();
  const tags = [...selected].join(' ');
  return tags ? `${text}\n.\n.\n${tags}` : text;
}

function update() {
  const full = fullCaption();
  $('charCount').textContent = full.length;
  $('tagCount').textContent = selected.size;
  const warn = $('warn');
  if (full.length > MAX_CHARS) {
    warn.textContent = 'الكابشن أطول من حد انستقرام، قصّره شوي.';
    warn.hidden = false;
  } else if (selected.size > MAX_TAGS) {
    warn.textContent = 'انستقرام بقبل 30 هاشتاق بالأكثر.';
    warn.hidden = false;
  } else {
    warn.hidden = true;
  }
}

$('caption').addEventListener('input', update);
$('copy').addEventListener('click', async () => {
  await navigator.clipboard.writeText(fullCaption());
  $('copied').hidden = false;
  setTimeout(() => { $('copied').hidden = true; }, 1500);
});

pickMood(mood);
