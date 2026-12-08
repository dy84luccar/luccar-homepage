/* ===== 사이트 설정: 여기만 고치면 전체 페이지에 반영됩니다 ===== */
const SITE = {
  name: 'LUCCAR',
  tel: '1666-7590',
  telLink: 'tel:16667590',
  address: '',      // 예: 서울시 OO구 OO로 00
  hours: '',        // 예: 평일 09:00~19:00 / 토 09:00~15:00 / 일요일 휴무
  sns: [
    {cls:'f-blog',  name:'네이버 블로그', sub:'시공 후기·작업기',   url:'https://blog.naver.com/luccarkr', icon:'blog'},
    {cls:'f-cafe',  name:'네이버 카페',   sub:'고객 커뮤니티',      url:'https://cafe.naver.com/luccar',   icon:'cafe'},
    {cls:'f-insta', name:'인스타그램',     sub:'@luccar.kr',         url:'https://www.instagram.com/luccar.kr', icon:'insta'},
    {cls:'f-fb',    name:'페이스북',       sub:'luccarceo',          url:'https://www.facebook.com/luccarceo',  icon:'fb'},
    {cls:'f-th',    name:'스레드',         sub:'@luccar.kr',         url:'https://www.threads.com/@luccar.kr',  icon:'th'}
  ]
};

/* 메인 슬라이드: images 폴더에 사진을 넣고 img 경로를 적으면 됩니다. 비워두면 임시 그림이 나옵니다. */
const SLIDES = [
  {img:'', tag:'전장수리', title:'차량 전기·전장 문제, 원인부터 정확하게', text:'배선, 센서, 시동·충전 계통까지 진단하고 수리합니다.', tone:'#2b3440'},
  {img:'', tag:'코딩',     title:'숨어 있는 순정 기능을 깨웁니다',       text:'차종별 옵션 코딩과 기능 활성화.', tone:'#3a2b2b'},
  {img:'', tag:'블랙박스·네비', title:'깔끔한 매립, 확실한 상시전원',    text:'블랙박스, 네비게이션, 후방카메라 장착.', tone:'#25323a'},
  {img:'', tag:'썬팅',     title:'여름은 시원하게, 실내는 프라이빗하게', text:'열차단 필름 전면·측후면 시공.', tone:'#1f2a30'},
  {img:'', tag:'LED·랩핑', title:'내 차만의 분위기를 완성합니다',        text:'실내외 LED 튜닝과 부분·전체 랩핑.', tone:'#2f2a3a'}
];

/* 갤러리: cat 은 아래 CATS 중 하나 */
const CATS = ['전체','전장수리','코딩','블랙박스·네비','썬팅','LED','랩핑'];
const GALLERY = [
  {img:'', cat:'전장수리', title:'배선 점검 및 수리'},
  {img:'', cat:'코딩', title:'옵션 코딩'},
  {img:'', cat:'블랙박스·네비', title:'블랙박스 매립 장착'},
  {img:'', cat:'블랙박스·네비', title:'네비게이션 교체'},
  {img:'', cat:'썬팅', title:'전면 열차단 썬팅'},
  {img:'', cat:'썬팅', title:'측후면 썬팅'},
  {img:'', cat:'LED', title:'실내 앰비언트 LED'},
  {img:'', cat:'LED', title:'헤드램프 LED'},
  {img:'', cat:'랩핑', title:'루프 블랙 랩핑'},
  {img:'', cat:'랩핑', title:'전체 컬러 랩핑'},
  {img:'', cat:'전장수리', title:'시동·충전 계통 진단'},
  {img:'', cat:'코딩', title:'계기판 기능 활성화'}
];
/* ================================================================ */

{
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const car = c => `<svg viewBox="0 0 600 220" aria-hidden="true"><ellipse cx="300" cy="200" rx="260" ry="10" fill="#000" opacity=".35"/><path d="M40 160 Q40 120 90 112 L170 104 Q220 56 300 52 L380 54 Q440 60 490 104 L540 114 Q570 122 570 150 L570 168 L40 168Z" fill="${c}" stroke="#fff" stroke-opacity=".25" stroke-width="2"/><path d="M190 104 Q232 68 300 66 L372 68 Q420 74 460 104Z" fill="#fff" opacity=".12"/><path d="M60 140 L100 136" stroke="#ffd9a8" stroke-width="6" stroke-linecap="round"/><path d="M540 136 L560 138" stroke="#e23a2b" stroke-width="6" stroke-linecap="round"/><g fill="#0d0f11" stroke="#888" stroke-width="3"><circle cx="150" cy="168" r="34"/><circle cx="460" cy="168" r="34"/></g><g fill="#555"><circle cx="150" cy="168" r="14"/><circle cx="460" cy="168" r="14"/></g></svg>`;
const icons = {
  blog:'<svg viewBox="0 0 32 32" fill="#fff"><rect x="3" y="5" width="26" height="22" rx="4" fill="none" stroke="#fff" stroke-width="2.4"/><path d="M10 11h3.2l5.6 7.6V11H22v10h-3.2l-5.6-7.6V21H10z"/></svg>',
  cafe:'<svg viewBox="0 0 32 32" fill="none" stroke="#fff" stroke-width="2.4"><path d="M6 11h16v8a7 7 0 0 1-7 7h-2a7 7 0 0 1-7-7z"/><path d="M22 13h2a3 3 0 0 1 0 6h-2"/><path d="M11 4v3M16 4v3"/></svg>',
  insta:'<svg viewBox="0 0 32 32" fill="none" stroke="#fff" stroke-width="2.4"><rect x="5" y="5" width="22" height="22" rx="6"/><circle cx="16" cy="16" r="5"/><circle cx="22.5" cy="9.5" r="1.2" fill="#fff"/></svg>',
  fb:'<svg viewBox="0 0 32 32" fill="#fff"><path d="M18 28V17h3.6l.6-4.2H18v-2.6c0-1.2.4-2.1 2.1-2.1h2.2V4.4A30 30 0 0 0 19 4.2c-3.2 0-5.3 1.9-5.3 5.5v3.1H10V17h3.7v11z"/></svg>',
  th:'<svg viewBox="0 0 32 32" fill="none" stroke="#fff" stroke-width="2.4"><path d="M21.5 14.5c-.6-3.6-3-5.5-6.2-5.5-4 0-6.3 3-6.3 7s2.3 7 6.5 7c3.4 0 6-2 6-4.8 0-2.6-2.2-3.9-5.2-3.9-2.4 0-3.8 1.1-3.8 2.6s1.3 2.4 3 2.4c3.2 0 4.6-2.6 4.6-6.6"/></svg>'
};

/* 헤더 */
const page = document.body.dataset.page || '';
const links = [['index.html','홈','home'],['about.html','회사 소개','about'],['gallery.html','작업 갤러리','gallery'],['location.html','오시는 길','location'],['contact.html','연락처','contact']];
const head = document.getElementById('top');
if (head) head.innerHTML = `<div class="wrap">
  <a class="logo" href="index.html">LUC<b>CAR</b></a>
  <button class="menu" id="menuBtn" aria-expanded="false" aria-controls="nav">메뉴</button>
  <nav class="nav" id="nav">${links.map(([h,t,k]) => `<a href="${h}"${k===page?' aria-current="page"':''}>${t}</a>`).join('')}</nav>
  <a class="call" href="${SITE.telLink}">☎ ${esc(SITE.tel)}</a></div>`;
const mb = document.getElementById('menuBtn');
if (mb) mb.addEventListener('click', () => { const n = document.getElementById('nav'); const o = n.classList.toggle('open'); mb.setAttribute('aria-expanded', o); });

/* 패밀리사이트 배너 */
const fam = document.getElementById('family');
if (fam) fam.innerHTML = SITE.sns.map(s => `<a class="${s.cls}" href="${esc(s.url)}" target="_blank" rel="noopener">${icons[s.icon]}<span><strong>${esc(s.name)}</strong><small>${esc(s.sub)}</small></span></a>`).join('');

/* 푸터 */
const foot = document.getElementById('foot');
if (foot) foot.innerHTML = `<div class="wrap"><div><strong style="color:#fff">LUCCAR 루카</strong><br>자동차 전장수리 · 코딩 · 네비게이션 · 블랙박스 · 썬팅 · LED · 랩핑</div>
  <div>대표번호 <a href="${SITE.telLink}">${esc(SITE.tel)}</a>${SITE.address ? '<br>' + esc(SITE.address) : ''}<br>© ${new Date().getFullYear()} luccar.kr</div></div>`;

/* 주소·영업시간 채우기 */
document.querySelectorAll('[data-site]').forEach(el => { const v = SITE[el.dataset.site]; if (v) { el.textContent = v; el.classList.remove('blank'); } });

/* 슬라이드쇼 */
const hero = document.getElementById('hero');
if (hero) {
  hero.insertAdjacentHTML('afterbegin', SLIDES.map((s, i) => `<div class="slide${i ? '' : ' on'}" aria-hidden="${i ? 'true' : 'false'}">
    ${s.img ? `<img src="${esc(s.img)}" alt="${esc(s.title)}"${i ? ' loading="lazy"' : ''}>` : `<div class="ph" style="background:radial-gradient(circle at 70% 40%, ${s.tone}, #0d0f11 70%)">${car(s.tone)}</div>`}
    <div class="cap"><div class="wrap"><span class="tag">${esc(s.tag)}</span>${i ? '<h2>' : '<h1>'}${esc(s.title)}${i ? '</h2>' : '</h1>'}<p>${esc(s.text)}</p></div></div></div>`).join(''));
  const slides = hero.querySelectorAll('.slide');
  const dots = document.getElementById('dots');
  dots.innerHTML = SLIDES.map((s, i) => `<button aria-label="${i + 1}번째 사진: ${esc(s.tag)}"${i ? '' : ' class="on"'}></button>`).join('');
  const db = dots.querySelectorAll('button');
  let cur = 0, timer = null;
  const go = n => {
    cur = (n + slides.length) % slides.length;
    slides.forEach((s, i) => { s.classList.toggle('on', i === cur); s.setAttribute('aria-hidden', i !== cur); });
    db.forEach((d, i) => d.classList.toggle('on', i === cur));
  };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const play = () => { if (!reduce) { clearInterval(timer); timer = setInterval(() => go(cur + 1), 5000); } };
  const stop = () => clearInterval(timer);
  db.forEach((d, i) => d.addEventListener('click', () => { go(i); play(); }));
  document.getElementById('prev').addEventListener('click', () => { go(cur - 1); play(); });
  document.getElementById('next').addEventListener('click', () => { go(cur + 1); play(); });
  hero.addEventListener('mouseenter', stop); hero.addEventListener('mouseleave', play);
  document.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') { go(cur - 1); play(); } if (e.key === 'ArrowRight') { go(cur + 1); play(); } });
  let x0 = null;
  hero.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, {passive: true});
  hero.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) { go(cur + (dx < 0 ? 1 : -1)); play(); } x0 = null; });
  play();
}

/* 갤러리 */
const gal = document.getElementById('gallery');
if (gal) {
  const fl = document.getElementById('filters');
  const tones = ['#2b3440','#3a2b2b','#25323a','#1f2a30','#2f2a3a','#33302a'];
  const render = cat => {
    gal.innerHTML = GALLERY.filter(g => cat === '전체' || g.cat === cat).map((g, i) => `<figure>${g.img ? `<img src="${esc(g.img)}" alt="${esc(g.title)}" loading="lazy">` : `<div class="ph" style="background:radial-gradient(circle at 50% 40%, ${tones[i % 6]}, #0d0f11 80%)">${car(tones[i % 6])}</div>`}<figcaption>${esc(g.cat)} · ${esc(g.title)}</figcaption></figure>`).join('');
  };
  fl.innerHTML = CATS.map((c, i) => `<button${i ? '' : ' class="on"'} aria-pressed="${!i}">${c}</button>`).join('');
  fl.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
    fl.querySelectorAll('button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
    render(b.textContent);
  }));
  render('전체');
}
}
