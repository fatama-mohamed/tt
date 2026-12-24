/* ================= T&T — app ================= */
const FLAVOURS = [
  {key:'espresso', ar:'إسبريسو',      en:'ESPRESSO',       band:'#3A2A20', tile:'#EFE3D6', img:'img/front-1.png', price:210},
  {key:'turkish',  ar:'تركي',         en:'TURKISH',        band:'#A8522A', tile:'#FFE7A6', img:'img/front-2.png', price:190},
  {key:'hazelnut', ar:'بندق',         en:'HAZELNUT',       band:'#8B5E34', tile:'#F3E4D3', img:'img/front-3.png', price:240},
  {key:'caramel',  ar:'كراميل',       en:'CARAMEL',        band:'#C2772F', tile:'#FFE0CB', img:'img/front-4.png', price:240},
  {key:'mocha',    ar:'موكا',         en:'MOCHA',          band:'#5A3A2E', tile:'#E7D6C9', img:'img/front-5.png', price:250},
  {key:'vanilla',  ar:'فرنش فانيلا',  en:'FRENCH VANILLA', band:'#C8A24A', tile:'#F4DCEA', img:'img/front-6.png', price:230}
];

/* ---------- the cup, as layered SVG ---------- */
function cupSVG(){
  return `
<svg class="cup__svg" viewBox="0 0 360 600" role="img" aria-label="كوباية قهوة بتتبني طبقة طبقة">
  <defs>
    <linearGradient id="gGlass" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0"   stop-color="#ffffff" stop-opacity=".62"/>
      <stop offset=".16" stop-color="#ffffff" stop-opacity=".14"/>
      <stop offset=".55" stop-color="#ffffff" stop-opacity=".04"/>
      <stop offset=".86" stop-color="#ffffff" stop-opacity=".16"/>
      <stop offset="1"   stop-color="#ffffff" stop-opacity=".52"/>
    </linearGradient>
    <linearGradient id="gEsp" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#5A2C0C"/><stop offset="1" stop-color="#200F06"/>
    </linearGradient>
    <linearGradient id="gMilk" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#E0B888"/><stop offset="1" stop-color="#BC8A56"/>
    </linearGradient>
    <linearGradient id="gFoam" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFFBF2"/><stop offset="1" stop-color="#EAD3AF"/>
    </linearGradient>
    <linearGradient id="gCream" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#F0DFC4"/>
    </linearGradient>
    <linearGradient id="gLid" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff" stop-opacity=".42"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity=".10"/>
    </linearGradient>
    <linearGradient id="gStraw" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#C9B79A"/><stop offset=".4" stop-color="#F2E6D2"/><stop offset="1" stop-color="#B9A588"/>
    </linearGradient>
    <clipPath id="clipCup">
      <path d="M104,160 L256,160 L243,506 Q241,528 220,528 L140,528 Q119,528 117,506 Z"/>
    </clipPath>
  </defs>

  <!-- floor shadow -->
  <ellipse cx="182" cy="566" rx="98" ry="13" fill="#17130F" opacity=".10"/>

  <!-- glass -->
  <g class="cup-base">
    <path d="M94,152 L266,152 L251,512 Q249,540 220,540 L140,540 Q111,540 109,512 Z"
          fill="url(#gGlass)" stroke="rgba(23,19,15,.16)" stroke-width="2"/>
    <path d="M108,170 L112,498" stroke="#ffffff" stroke-opacity=".7" stroke-width="7" stroke-linecap="round"/>
    <path d="M252,170 L248,498" stroke="#ffffff" stroke-opacity=".45" stroke-width="5" stroke-linecap="round"/>
  </g>

  <!-- espresso -->
  <g clip-path="url(#clipCup)" class="cup-layer" data-step="2">
    <rect x="100" y="378" width="160" height="158" fill="url(#gEsp)"/>
    <rect x="100" y="378" width="160" height="7" fill="#7A3E12" opacity=".6"/>
    <ellipse cx="180" cy="380" rx="78" ry="7" fill="#8A4A18" opacity=".4"/>
  </g>

  <!-- steamed milk -->
  <g clip-path="url(#clipCup)" class="cup-layer" data-step="3">
    <rect x="100" y="252" width="160" height="128" fill="url(#gMilk)"/>
    <ellipse cx="180" cy="254" rx="78" ry="8" fill="#EBC79B" opacity=".9"/>
    <path d="M120,300 C150,288 176,310 208,296 C226,288 236,296 242,292" stroke="#A9743F" stroke-opacity=".24" stroke-width="7" fill="none"/>
  </g>

  <!-- milk foam -->
  <g clip-path="url(#clipCup)" class="cup-layer" data-step="4">
    <rect x="100" y="178" width="160" height="76" fill="url(#gFoam)"/>
    <ellipse cx="180" cy="180" rx="78" ry="8" fill="#FFFDF7"/>
  </g>

  <!-- flavour shot -->
  <g clip-path="url(#clipCup)" class="cup-layer" data-step="5">
    <path d="M124,306 C148,282 168,324 192,302 C206,288 220,300 232,292"
          stroke="#B4701F" stroke-opacity=".62" stroke-width="10" fill="none" stroke-linecap="round"/>
    <path d="M136,262 C156,280 174,252 196,268" stroke="#B4701F" stroke-opacity=".35" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="214" cy="322" r="7" fill="#B4701F" opacity=".45"/>
    <circle cx="150" cy="330" r="5" fill="#B4701F" opacity=".38"/>
  </g>

  <!-- whipped cream -->
  <g class="cup-layer" data-step="6">
    <ellipse cx="180" cy="158" rx="78" ry="13" fill="#17130F" opacity=".10"/>
    <ellipse cx="180" cy="140" rx="78" ry="36" fill="url(#gCream)"/>
    <ellipse cx="140" cy="128" rx="36" ry="25" fill="url(#gCream)"/>
    <ellipse cx="218" cy="130" rx="33" ry="23" fill="url(#gCream)"/>
    <ellipse cx="180" cy="114" rx="31" ry="23" fill="url(#gCream)"/>
    <ellipse cx="158" cy="100" rx="23" ry="17" fill="url(#gCream)"/>
    <ellipse cx="198" cy="104" rx="19" ry="14" fill="url(#gCream)"/>
    <ellipse cx="166" cy="96" rx="12" ry="8" fill="#ffffff" opacity=".85"/>
  </g>

  <!-- caramel drizzle -->
  <g class="cup-layer" data-step="7">
    <path d="M118,132 C146,152 168,112 194,134 C212,150 232,122 246,132"
          stroke="#B4701F" stroke-width="5.5" fill="none" stroke-linecap="round" opacity=".95"/>
    <path d="M136,106 C160,126 186,98 208,114" stroke="#B4701F" stroke-width="4.5" fill="none" stroke-linecap="round" opacity=".9"/>
    <circle cx="150" cy="146" r="3.6" fill="#B4701F" opacity=".9"/>
    <circle cx="212" cy="144" r="3" fill="#B4701F" opacity=".85"/>
    <circle cx="180" cy="88" r="3" fill="#B4701F" opacity=".8"/>
  </g>

  <!-- dome lid + straw -->
  <g class="cup-layer" data-step="8">
    <path d="M92,152 C96,90 130,62 180,62 C230,62 264,90 268,152 Z" fill="#ffffff" fill-opacity=".22" stroke="rgba(23,19,15,.22)" stroke-width="2"/>
    <path d="M114,116 C128,88 150,74 178,72" stroke="#ffffff" stroke-opacity=".9" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M238,120 C230,92 212,74 190,68" stroke="#ffffff" stroke-opacity=".55" stroke-width="4" fill="none" stroke-linecap="round"/>
    <g transform="rotate(13 204 70)">
      <rect x="196" y="18" width="17" height="96" rx="8" fill="url(#gStraw)" stroke="rgba(23,19,15,.12)"/>
      <rect x="200" y="18" width="4" height="96" rx="2" fill="#ffffff" opacity=".55"/>
    </g>
    <ellipse cx="180" cy="152" rx="88" ry="17" fill="none" stroke="rgba(23,19,15,.18)" stroke-width="2"/>
    <path d="M112,146 A88,17 0 0 0 200,163" stroke="#ffffff" stroke-opacity=".7" stroke-width="3" fill="none"/>
  </g>
</svg>`;
}

/* ---------- tin ---------- */
function tinHTML(f){
  return `<div class="tin" style="--img:url(${f.img})">
    <div class="tin__body"><div class="tin__face"></div><div class="tin__shade"></div></div>
    <div class="tin__lid"></div><div class="tin__base"></div>
  </div>`;
}

/* ---------- inject cups ---------- */
document.getElementById('cupMain').innerHTML = cupSVG();
document.querySelectorAll('[data-cup-mini]').forEach(el=>{
  el.innerHTML = cupSVG();
  el.querySelectorAll('.cup-layer').forEach(l=>l.classList.add('is-on'));
});

/* ---------- flavour tiles ---------- */
const tiles = document.getElementById('tiles');
tiles.innerHTML = FLAVOURS.map(f=>`
  <article class="tile" style="--tile:${f.tile}">
    <div class="tile__top">
      <div>
        <h3 class="tile__name">${f.ar}</h3>
        <div class="tile__en" dir="ltr">${f.en}</div>
      </div>
      <div class="tile__add" aria-hidden="true">+</div>
    </div>
    <div class="tile__pack">${tinHTML(f)}</div>
    <div class="tile__foot">
      <div class="tile__price">${f.price} <span>ج.م</span></div>
      <div class="tile__en" style="margin:0">٢٥٠ جم</div>
    </div>
  </article>`).join('');

/* ---------- standalone tins (numbers card + CTA) ---------- */
document.querySelectorAll('[data-tin]').forEach(el=>{
  const f = FLAVOURS.find(x=>x.key===el.dataset.tin) || FLAVOURS[0];
  el.innerHTML = tinHTML(f);
  el.classList.remove('tin--flat');
});

/* ---------- marquee ---------- */
const PROMISES = ['تحميص على دفعات صغيرة','من غير وسيط','توصيل في ٤٨ ساعة','دفع عند الاستلام','استبدال مجاني','تحميص بتاريخ اليوم'];
document.getElementById('marquee').innerHTML =
  (PROMISES.concat(PROMISES).concat(PROMISES).concat(PROMISES))
  .map(p=>`<span class="marquee__item">${p}</span>`).join('');

/* ---------- mini menus in the three phones ---------- */
const MINI_ROWS = [
  {f:FLAVOURS[0], p:210},
  {f:FLAVOURS[2], p:240},
  {f:FLAVOURS[5], p:230}
];
document.querySelectorAll('[data-mini-menu]').forEach(el=>{
  el.innerHTML = `<div class="mini">
    <div class="mini__top"><span>T<span style="color:#C2410C">&amp;</span>T</span><span dir="ltr">MENU</span></div>
    ${MINI_ROWS.map(r=>`
      <div class="mini__row" style="--band:${r.f.band}">
        <div class="mini__thumb" style="--img:url(${r.f.img})"></div>
        <div class="mini__txt">
          <div class="mini__nm">${r.f.ar}</div>
          <div class="mini__pr">${r.p} ج.م</div>
        </div>
      </div>`).join('')}
    <div class="mini__cta">اطلب دلوقتي</div></div>`;
});

/* ---------- stamps ---------- */
const stamps = document.getElementById('stamps');
stamps.innerHTML = Array.from({length:10},(_,i)=>{
  if(i===9) return '<div class="stamp is-gift">علبة<br>علينا</div>';
  return `<div class="stamp${i<7?' is-on':''}"></div>`;
}).join('');

/* ---------- builder ---------- */
const builder   = document.querySelector('.builder');
const rows      = [...document.querySelectorAll('#ingList li')];
const layers    = [...document.querySelectorAll('#cupMain .cup-layer')];
const totalEl   = document.getElementById('total');
const hintEl    = document.getElementById('builderHint');
const PRICES    = rows.map(r=>parseInt(r.querySelector('.ing__price').textContent,10));
const GRAND     = PRICES.reduce((a,b)=>a+b,0);
const isMobile  = ()=> window.matchMedia('(max-width:700px)').matches;

let shown = 0, target = 0, ticking = false;

function renderTotal(){
  totalEl.textContent = Math.round(shown);
}
function tickTotal(){
  shown += (target - shown) * 0.26;
  if(Math.abs(target - shown) < 0.4){ shown = target; ticking = false; }
  renderTotal();
  if(ticking) requestAnimationFrame(tickTotal);
}
function setTotal(v){
  target = v;
  if(!ticking){ ticking = true; requestAnimationFrame(tickTotal); }
}

const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
const ar=n=>String(n).split('').map(d=>AR[+d]??d).join('');

let active = -1;
function setStep(n){
  if(n === active) return;
  active = n;
  rows.forEach((r,i)=> r.classList.toggle('is-on', i < n));
  layers.forEach(l=>{
    const s = +l.dataset.step;
    l.classList.toggle('is-on', s <= n);
  });
  setTotal(PRICES.slice(0,n).reduce((a,b)=>a+b,0));
  if(hintEl){
    if(n === 0){ hintEl.textContent = 'انزل لتبدأ'; hintEl.classList.remove('is-done'); }
    else if(n >= PRICES.length){ hintEl.textContent = 'كوبايتك جاهزة للطلب'; hintEl.classList.add('is-done'); }
    else { hintEl.textContent = ar(n) + ' من ٨ طبقات'; hintEl.classList.remove('is-done'); }
  }
}

function onScroll(){
  if(isMobile()){ setStep(PRICES.length); return; }
  const total = builder.offsetHeight - window.innerHeight;
  const p = Math.min(1, Math.max(0, -builder.getBoundingClientRect().top / total));
  setStep(Math.min(PRICES.length, Math.round(p * PRICES.length)));
}
window.addEventListener('scroll', onScroll, {passive:true});
window.addEventListener('resize', onScroll);
onScroll();

/* ---------- faq ---------- */
document.querySelectorAll('.qa').forEach(qa=>{
  const btn = qa.querySelector('.qa__q');
  const panel = qa.querySelector('.qa__a');
  btn.addEventListener('click', ()=>{
    const open = qa.classList.contains('is-open');
    document.querySelectorAll('.qa').forEach(o=>{
      o.classList.remove('is-open');
      o.querySelector('.qa__a').style.maxHeight = '0px';
    });
    if(!open){
      qa.classList.add('is-open');
      panel.style.maxHeight = panel.scrollHeight + 'px';
    }
  });
});

/* ---------- kitchen timers ---------- */
document.querySelectorAll('[data-timer]').forEach(el=>{
  let t = el.textContent.trim().split(':').reduce((a,b)=>a*60+ +b, 0);
  setInterval(()=>{
    t++;
    const m = String(Math.floor(t/60)).padStart(2,'0');
    const s = String(t%60).padStart(2,'0');
    el.textContent = `${m}:${s}`;
  }, 1000);
});

/* ---------- reveal ---------- */
const revealTargets = document.querySelectorAll('.sec__head, .tile, .card, .report, .kds, .qa, .num, .numbers__card, .phones, .cta__inner, .tiles__note');
revealTargets.forEach(el=>el.classList.add('rv'));
const io = new IntersectionObserver(entries=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
},{rootMargin:'-8% 0px -8% 0px', threshold:.08});
revealTargets.forEach(el=>io.observe(el));
