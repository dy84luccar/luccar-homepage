/* ===== 사이트 설정: 여기만 고치면 전체 페이지에 반영됩니다 ===== */
const SITE = {
  name: 'LUCCAR',
  tel: '1666-7590',
  telLink: 'tel:16667590',
  address: '전북특별자치도 군산시 백릉로 9',
  addressEn: '9 Baengneung-ro, Gunsan-si, Jeonbuk State, Republic of Korea',
  hours: '10:00 ~ 20:00',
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
  {img:'images/slide-01-ambient-led.jpg',      tag:'LED',       title:'실내 앰비언트 라이트로 분위기를 바꿉니다', text:'도어·대시보드 라인까지 자연스럽게 이어지는 실내 LED 시공.', tone:'#2b3440'},
  {img:'images/slide-02-interior-custom.jpg',  tag:'실내 커스텀', title:'가죽과 조명, 실내를 새 차처럼',         text:'실내 가죽 작업과 LED를 함께 시공합니다.', tone:'#3a2b2b'},
  {img:'images/slide-06-digital-cluster.jpg',  tag:'코딩',       title:'숨어 있는 순정 기능을 깨웁니다',         text:'디지털 계기판과 차종별 옵션 코딩.', tone:'#25323a'},
  {img:'images/slide-04-climate-led.jpg',      tag:'전장수리',    title:'공조 패널 LED까지 정확하게',             text:'버튼·패널 LED 수리와 튜닝, 전기 계통 진단.', tone:'#1f2a30'},
  {img:'images/slide-05-rear-seat-leather.jpg',tag:'실내 랩핑',   title:'시트와 천장, 꼼꼼한 가죽 마감',           text:'천장·시트 가죽 랩핑으로 실내 고급감을 높입니다.', tone:'#2f2a3a'},
  {img:'images/gallery-05-pcb-led-repair.jpg', tag:'가맹문의', title:'LUCCAR와 함께할 가맹 파트너를 찾습니다', text:'자동차 전장·LED·실내 커스텀 전문점 창업, 가맹 상담은 대표번호로 편하게 문의해 주세요.', tone:'#25323a', cta:'☎ 가맹 상담 1666-7590', href:'tel:16667590'}
];

/* 갤러리: cat 이 필터 버튼이 됩니다 (사진이 있는 분야만 표시) */
const GALLERY = [
  {img:'images/slide-01-ambient-led.jpg',        cat:'LED',      title:'도어 앰비언트 라이트'},
  {img:'images/gallery-03-ambient-green.jpg',    cat:'LED',      title:'센터페시아 앰비언트'},
  {img:'images/slide-02-interior-custom.jpg',    cat:'LED',      title:'콘솔 LED와 실내 커스텀'},
  {img:'images/gallery-04-climate-panel.jpg',    cat:'전장수리', title:'공조 패널 LED'},
  {img:'images/gallery-05-pcb-led-repair.jpg',   cat:'전장수리', title:'패널 기판 LED 수리'},
  {img:'images/slide-06-digital-cluster.jpg',    cat:'코딩',     title:'디지털 계기판'},
  {img:'images/gallery-06-dashboard-work.jpg',   cat:'실내 랩핑', title:'실내 분해 작업 중'},
  {img:'images/gallery-07-headliner-install.jpg',cat:'실내 랩핑', title:'천장 가죽 시공'},
  {img:'images/gallery-01-headliner-leather.jpg',cat:'실내 랩핑', title:'천장·시트 가죽 마감'},
  {img:'images/slide-05-rear-seat-leather.jpg',  cat:'실내 랩핑', title:'뒷좌석 가죽 시트'},
  {img:'images/gallery-02-trunk-view-interior.jpg',cat:'실내 랩핑', title:'완성된 실내'}
];
const CATS = ['전체', ...new Set(GALLERY.map(g => g.cat))];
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
  <a class="logo" href="index.html" aria-label="LUCCAR 홈"><img src="images/logo.png" alt="LUCCAR - The Best Mechanic Always Ahead, SINCE 2010" width="275" height="96"></a>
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
  <div>대표번호 <a href="${SITE.telLink}">${esc(SITE.tel)}</a>${SITE.address ? '<br>' + esc(SITE.address) + '<br>' + esc(SITE.addressEn) : ''}${SITE.hours ? '<br>영업시간 ' + esc(SITE.hours) : ''}<br>© ${new Date().getFullYear()} luccar.kr</div></div>`;

/* 주소·영업시간 채우기 */
document.querySelectorAll('[data-site]').forEach(el => { const v = SITE[el.dataset.site]; if (v) { el.textContent = v; el.classList.remove('blank'); } });

/* 슬라이드쇼 */
const hero = document.getElementById('hero');
if (hero) {
  hero.insertAdjacentHTML('afterbegin', SLIDES.map((s, i) => `<div class="slide${i ? '' : ' on'}" aria-hidden="${i ? 'true' : 'false'}">
    ${s.img ? `<img src="${esc(s.img)}" alt="${esc(s.title)}"${i ? ' loading="lazy"' : ''}>` : `<div class="ph" style="background:radial-gradient(circle at 70% 40%, ${s.tone}, #0d0f11 70%)">${car(s.tone)}</div>`}
    <div class="cap"><div class="wrap"><span class="tag">${esc(s.tag)}</span>${i ? '<h2>' : '<h1>'}${esc(s.title)}${i ? '</h2>' : '</h1>'}<p>${esc(s.text)}</p>${s.cta ? `<a class="btn red" style="margin-top:18px" href="${esc(s.href)}">${esc(s.cta)}</a>` : ''}</div></div></div>`).join(''));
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
