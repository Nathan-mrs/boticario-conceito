/* Conceito não oficial, estudo de UI/UX. GSAP + ScrollTrigger + Lenis, sem framework. */
(async () => {
const $ = id => document.getElementById(id);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const MOBILE = '(max-width:819.98px)';
const REDUCE = '(prefers-reduced-motion: reduce)';
const PERFUME = 'assets/web/perfume.webp';

/* =====================================================================
   CONTEÚDO E INTERAÇÕES (funcionam mesmo sem as bibliotecas de animação)
   ===================================================================== */
const kits = [
  {t:'Presentes de Natal',n:'Kit Nativa Spa Ameixa Negra',d:'3 itens com caixa presenteável.',p:'R$ 169,90',o:'R$ 232,70',q:3,tint:'#e9bfc9'},
  {t:'Leve 3 por R$ 99',n:'Combo Cuide-se Bem Deleite',d:'Loção hidratante 200ml, 3 unidades.',p:'R$ 99,00',o:'R$ 170,70',q:3,tint:'#f9cfd9'},
  {t:'Presentes de Natal',n:'Kit Malbec Cuidados',d:'Barba e pós-barba para ele.',p:'R$ 49,90',o:'R$ 84,80',q:2,tint:'#bfd2dc'},
  {t:'Mais desejado',n:'Kit Celebre Feminino',d:'Dupla de hidratação e fragrância.',p:'R$ 119,90',o:'R$ 174,80',q:2,tint:'#f6cdae'},
  {t:'Menor preço do mês',n:'Body Spray Floratta Red',d:'100ml de frescor floral.',p:'R$ 38,90',o:'R$ 52,90',q:1,tint:'#eeb9c1'},
  {t:'Lançamento',n:'Kit Cuide-se Bem Deleite (4 itens)',d:'Linha da vaquinha em caixa especial.',p:'R$ 139,90',o:'R$ 184,60',q:3,tint:'#f6d3dc'}
];
// Só a primeira imagem do card é descrita; as repetidas são decorativas (alt vazio)
const productImg = (kit, i) =>
  `<img class="product${i % 2 ? ' sm' : ''}" src="${PERFUME}" width="281" height="755" loading="lazy" alt="${i ? '' : `Frasco de perfume ilustrando o ${kit.n}`}">`;
$('track').innerHTML = kits.map(k => `
  <article class="card"><div class="art" style="--tint:${k.tint}">${Array.from({length: k.q}, (_, i) => productImg(k, i)).join('')}</div>
  <span class="tag">${k.t}</span><h3>${k.n}</h3><p class="desc">${k.d}</p>
  <div class="price"><b>${k.p}</b><s>${k.o}</s></div><button type="button" class="add" data-add aria-label="Adicionar à sacola: ${k.n}">Adicionar à sacola</button></article>`).join('');

/* Vitrine: x/y/floor posicionam o nicho na parede horizontal; mx/my/mh/mfloor, na vertical (px das imagens) */
const shelf = [
  {n:'Malbec Gold',img:'perfume',r:281/755,bh:81,k:'Amadeirado, 100 ml',d:'Madeira e especiarias em um frasco que guarda a luz no fundo do vidro.',notes:'Carvalho, especiarias e âmbar',p:'R$ 249,90'},
  {n:'Glamour',img:'frasco-glamour',r:471/900,bh:78,k:'Floral, 75 ml',d:'Rosado e luminoso, com a presença discreta de quem não precisa anunciar a chegada.',notes:'Rosa, peônia e almíscar',p:'R$ 154,90'},
  {n:'Coffee Man',img:'frasco-coffee',r:543/649,bh:62,k:'Oriental amadeirado, 100 ml',d:'O calor do café recém-passado, com um fundo de madeira escura.',notes:'Café, cardamomo e cedro',p:'R$ 189,90'},
  {n:'Botica 214',img:'frasco-botica',r:342/655,bh:76,k:'Arabian Oasis, 90 ml',d:'Noite no deserto: âmbar quente, açafrão e um toque de lavanda.',notes:'Açafrão, lavanda e âmbar',p:'R$ 329,90'},
  {n:'Acqua Fresca',img:'frasco-acqua',r:363/900,bh:80,k:'Cítrico floral, 100 ml',d:'Limão cortado na hora e flores brancas. Leve como roupa de linho.',notes:'Limão, flor de laranjeira e madeira clara',p:'R$ 119,90'},
  {n:'Caixa de presente',img:'caixa-presente',r:1060/900,bh:60,k:'Para qualquer perfume da parede',d:'Caixa verde com laço dourado. Escolha a fragrância e a gente embala.',notes:'Acompanha cartão em branco',p:'R$ 24,90'}
];
const wallSpots = [[602,142,3],[1114,142,3],[1626,142,4.5],[602,612,4],[1114,612,3],[1626,612,3]];
const wallSpotsTall = [[182,301,410,3],[626,301,410,3],[182,770,391,3],[626,770,391,3],[182,1220,405,4.5],[626,1220,405,4.5]];
const pct = (v, total) => (v / total * 100).toFixed(3) + '%';
$('niches').innerHTML = shelf.map((p, i) => {
  const [x, y, f] = wallSpots[i], [mx, my, mh, mf] = wallSpotsTall[i];
  return `<button type="button" class="niche" data-i="${i}" aria-label="Ver ${p.n}, ${p.p}" style="--x:${pct(x,2600)};--y:${pct(y,1125)};--nw:${pct(372,2600)};--nh:${pct(408,1125)};--floor:${f}%;--mx:${pct(mx,1180)};--my:${pct(my,1960)};--mw:${pct(373,1180)};--mh:${pct(mh,1960)};--mfloor:${mf}%;--bh:${p.bh}%;--sw:${(p.bh * p.r).toFixed(1)}%"><span></span><img src="assets/web/${p.img}.webp" width="${Math.round(900 * p.r)}" height="900" loading="lazy" alt=""></button>`;
}).join('');

/* Localizador de presente */
const picks = {
  mae:{leve:['Floratta','#d98aa0','Floral e delicado, para o dia a dia.'],intenso:['Lily','#b48a6a','Sofisticado, com notas de lírio.'],cuidado:['Nativa Spa','#7a1530','Kit de hidratação com caixa de presente.']},
  pai:{leve:['Arbo','#1d6b56','Amadeirado fresco e leve.'],intenso:['Malbec','#4a0f1f','Intenso, marcante, um clássico.'],cuidado:['Malbec Cuidados','#0f2c3a','Kit de barba completo.']},
  par:{leve:['Floratta Red','#c2263f','Floral frutado e romântico.'],intenso:['Egeo','#3b2a6b','Doce, divertido e envolvente.'],cuidado:['Cuide-se Bem','#f2b8c6','Combo de loções com cheirinho gostoso.']},
  amigo:{leve:['Body Splash','#e0a030','Agrada todo mundo e cabe no orçamento.'],intenso:['Body Spray','#5a3a2a','Fragrância marcante em tamanho prático.'],cuidado:['Sabonetes Cuide-se Bem','#f6c9d4','Caixa presenteável, preço de amigo secreto.']}
};
const choice = {who: 'mae', style: 'leve', budget: 150};
let popTimer;
function renderPick(animate = true) {
  const [name, color, desc] = picks[choice.who][choice.style];
  const price = Math.max(29.9, Math.round(choice.budget * .82) - .1);
  const apply = () => {
    $('result').style.setProperty('--liq', color);
    $('resName').textContent = name;
    $('resDesc').textContent = desc;
    $('resPrice').textContent = 'R$ ' + price.toFixed(2).replace('.', ',');
    $('resAdd').setAttribute('aria-label', `Adicionar à sacola: ${name}`);
    $('result').classList.remove('pop');
  };
  clearTimeout(popTimer);
  if (!animate) return apply();
  $('result').classList.add('pop');
  popTimer = setTimeout(apply, 180);
}
['who', 'style'].forEach(group => $(group).addEventListener('click', e => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  $$('.chip', $(group)).forEach(c => { c.classList.toggle('on', c === chip); c.setAttribute('aria-pressed', c === chip); });
  choice[group] = chip.dataset.v;
  renderPick();
}));
$('budget').addEventListener('input', e => {
  choice.budget = +e.target.value;
  const label = 'até R$ ' + choice.budget;
  $('budgetVal').textContent = label;
  e.target.setAttribute('aria-valuetext', label);
  renderPick();
});
renderPick(false);

/* Sacola, cupons e avisos */
let bag = 0, toastTimer;
function toast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('on'), 1800);
}
async function copyCoupon(btn) {
  const code = btn.dataset.copy;
  try {
    await navigator.clipboard.writeText(code);
    btn.textContent = 'Copiado!';
    setTimeout(() => btn.textContent = 'Copiar', 1400);
    toast(`Cupom ${code} copiado`);
  } catch { toast(`Não foi possível copiar. Use o código ${code}`); }
}
document.addEventListener('click', e => {
  const add = e.target.closest('[data-add]');
  if (add) {
    bag++;
    $('bagCount').textContent = bag;
    $('bagCount').classList.add('on');
    $('bagBtn').setAttribute('aria-label', `Sacola, ${bag} ${bag === 1 ? 'item' : 'itens'}`);
    if (add.classList.contains('add')) {
      add.classList.add('ok');
      add.textContent = 'Adicionado ✓';
      setTimeout(() => { add.classList.remove('ok'); add.textContent = 'Adicionar à sacola'; }, 1500);
    }
    toast('Adicionado à sacola');
  }
  const menu = e.target.closest('#menuBtn');
  const open = !!menu && menu.getAttribute('aria-expanded') !== 'true';
  if (menu || !e.target.closest('#navLinks') || e.target.closest('a')) {
    $('nav').classList.toggle('menu-open', open);
    $('menuBtn').setAttribute('aria-expanded', open);
    $('menuBtn').setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  }
  const copy = e.target.closest('[data-copy]');
  if (copy) copyCoupon(copy);
  if (e.target.closest('[data-demo]')) toast('Recurso ilustrativo neste conceito');
});
$('news').addEventListener('submit', e => { e.preventDefault(); e.target.reset(); toast('Demonstração: nenhum dado foi enviado'); });

/* =====================================================================
   PARTÍCULAS DOURADAS (pó de especiarias no Oriental, brilhos no Natal)
   ===================================================================== */
class GoldDust {
  constructor(canvas, {count, size, speed, origin = null}) {
    Object.assign(this, {canvas, count, size, speed, origin, level: 1, running: false, ctx: canvas.getContext('2d')});
    this.tick = this.tick.bind(this);
    // sprite pré-renderizado: bem mais barato que shadowBlur a cada quadro
    this.sprite = document.createElement('canvas');
    this.sprite.width = this.sprite.height = 32;
    const s = this.sprite.getContext('2d'), g = s.createRadialGradient(16, 16, 0, 16, 16, 16);
    g.addColorStop(0, 'rgba(255,244,214,1)'); g.addColorStop(.18, 'rgba(244,208,134,.95)');
    g.addColorStop(.45, 'rgba(214,160,74,.28)'); g.addColorStop(1, 'rgba(201,164,106,0)');
    s.fillStyle = g; s.fillRect(0, 0, 32, 32);
  }
  resize() {
    const dpr = Math.min(devicePixelRatio || 1, 1.5), {clientWidth: w, clientHeight: h} = this.canvas;
    if (w === this.w && h === this.h) return;
    this.w = w; this.h = h;
    this.canvas.width = this.w * dpr; this.canvas.height = this.h * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  // Com origin, as partículas nascem num ponto (a caixa); sem origin, sobem pela tela toda
  spawn(p = {}, first = false) {
    const [a, b] = this.size, o = this.origin;
    p.r = a + Math.random() ** 2 * (b - a);
    p.x = o ? this.w * (o.x + (Math.random() - .5) * o.spread) : Math.random() * this.w;
    p.y = o ? this.h * (o.y + (Math.random() - .5) * .08) : first ? Math.random() * this.h : this.h + 10;
    p.vy = -this.speed * (.5 + Math.random());
    p.vx = o ? (Math.random() - .5) * this.speed * 1.6 : 0;
    p.phase = Math.random() * 6.28;
    p.ttl = o ? 2.5 + Math.random() * 3.5 : Infinity;
    p.life = o && first ? Math.random() * p.ttl : 0;
    return p;
  }
  start() {
    if (this.running) return;
    this.running = true;
    this.resize();
    this.parts = Array.from({length: this.count}, () => this.spawn({}, true));
    gsap.ticker.add(this.tick);
  }
  // keep congela o último quadro, para o canvas sumir em fade sem custo de desenho
  stop(keep = false) {
    if (!this.running) return;
    this.running = false;
    gsap.ticker.remove(this.tick);
    if (!keep) this.ctx.clearRect(0, 0, this.w, this.h);
  }
  tick(time, dtMs) {
    const dt = Math.min(dtMs, 50) / 1000, c = this.ctx;
    c.clearRect(0, 0, this.w, this.h);
    for (const p of this.parts) {
      p.life += dt;
      p.y += p.vy * dt;
      p.x += (p.vx + Math.sin(time * .6 + p.phase) * 9) * dt;
      if (this.gone(p)) this.spawn(p);
      const fade = this.origin ? Math.sin(Math.PI * clamp(p.life / p.ttl)) : 1;
      this.draw(c, p, time, fade * this.level);
    }
    c.globalAlpha = 1;
  }
  gone(p) { return p.y < -12 || p.life > p.ttl; }
  draw(c, p, time, alpha) {
    c.globalAlpha = (.45 + .55 * Math.sin(time * 1.7 + p.phase) ** 2) * alpha;
    const d = p.r * 5;
    c.drawImage(this.sprite, p.x - d / 2, p.y - d / 2, d, d);
  }
}

/* Desenha um sprite uma única vez, fora da tela */
function makeSprite(size, paint) {
  const s = document.createElement('canvas');
  s.width = s.height = size;
  paint(s.getContext('2d'), size);
  return s;
}
const radial = (ctx, size, stops) => {
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  stops.forEach(([at, color]) => g.addColorStop(at, color));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
};

/* Floral: pétalas que caem girando */
class Petals extends GoldDust {
  constructor(canvas, opts) {
    super(canvas, opts);
    this.sprites = [['#ffd9e2', '#ee9db4'], ['#ffc3d2', '#d9738f'], ['#fff0f2', '#f3b6c6']].map(([light, deep]) => makeSprite(96, (g, n) => {
      const fill = g.createLinearGradient(n * .3, n * .1, n * .6, n * .95);
      fill.addColorStop(0, light); fill.addColorStop(1, deep);
      g.fillStyle = fill;
      g.beginPath();
      g.moveTo(n * .5, n * .95);
      g.bezierCurveTo(n * .08, n * .72, n * .06, n * .22, n * .36, n * .08);
      g.quadraticCurveTo(n * .47, n * .05, n * .53, n * .14);
      g.quadraticCurveTo(n * .66, n * .04, n * .76, n * .16);
      g.bezierCurveTo(n * .98, n * .42, n * .84, n * .78, n * .5, n * .95);
      g.fill();
      g.strokeStyle = 'rgba(255,255,255,.28)'; g.lineWidth = 1.4;
      g.beginPath(); g.moveTo(n * .5, n * .9); g.quadraticCurveTo(n * .44, n * .5, n * .52, n * .2); g.stroke();
    }));
  }
  spawn(p = {}, first = false) {
    super.spawn(p, first);
    if (!first) p.y = -60;
    // Sobre a coluna de texto, só pétalas pequenas e discretas
    p.quiet = this.w > 819 && p.x < this.w * .46;
    if (p.quiet) p.r = Math.min(p.r, 4);
    p.vy = this.speed * (.5 + p.r / this.size[1]);
    p.spin = (Math.random() - .5) * 1.1;
    p.img = this.sprites[Math.floor(Math.random() * this.sprites.length)];
    return p;
  }
  gone(p) { return p.y > this.h + 60; }
  draw(c, p, time, alpha) {
    const d = p.r * 5;
    c.save();
    c.globalAlpha = (p.quiet ? .4 : .5 + .45 * p.r / this.size[1]) * alpha;
    c.translate(p.x, p.y);
    c.rotate(p.phase + time * p.spin);
    c.scale(1, .35 + .65 * Math.abs(Math.cos(time * .7 + p.phase))); // a pétala vira de lado no ar
    c.drawImage(p.img, -d / 2, -d / 2, d, d);
    c.restore();
  }
}

/* Amadeirado: brasas e fumaça */
class Embers extends GoldDust {
  constructor(canvas, opts) {
    super(canvas, opts);
    this.sprite = makeSprite(32, (g, n) => radial(g, n, [[0, 'rgba(255,232,190,1)'], [.2, 'rgba(255,150,62,.95)'], [.5, 'rgba(222,84,24,.28)'], [1, 'rgba(200,60,10,0)']]));
    this.smoke = makeSprite(256, (g, n) => radial(g, n, [[0, 'rgba(255,214,176,.5)'], [.45, 'rgba(226,170,126,.2)'], [1, 'rgba(200,140,100,0)']]));
  }
  start() {
    if (this.running) return;
    super.start();
    this.parts.slice(0, 9).forEach((p, i) => { p.smoke = 260 + i * 34; p.x = this.w * (.5 + i * .055); });
  }
  gone(p) { return p.y < (p.smoke ? -p.smoke / 2 : -12); }
  draw(c, p, time, alpha) {
    if (!p.smoke) return super.draw(c, p, time, alpha);
    const rise = clamp(1 - p.y / this.h), d = p.smoke * (.7 + rise);
    c.globalAlpha = .34 * Math.sin(Math.PI * clamp(rise, .04, .96)) * alpha;
    c.drawImage(this.smoke, p.x - d / 2 + Math.sin(time * .35 + p.phase) * 60, p.y - d * .7, d, d * 1.4);
  }
}

/* Cítrico: gotas de luz que sobem como gás de limonada */
class Drops extends GoldDust {
  constructor(canvas, opts) {
    super(canvas, opts);
    this.sprite = makeSprite(96, (g, n) => {
      radial(g, n, [[0, 'rgba(255,255,220,.08)'], [.62, 'rgba(250,244,170,.16)'], [.84, 'rgba(255,252,206,.62)'], [.92, 'rgba(255,250,190,.12)'], [1, 'rgba(255,250,190,0)']]);
      g.fillStyle = 'rgba(255,255,255,.9)';
      g.beginPath(); g.ellipse(n * .34, n * .31, n * .085, n * .05, -.8, 0, 6.29); g.fill();
    });
  }
  spawn(p = {}, first = false) {
    super.spawn(p, first);
    p.vy *= .6 + p.r / this.size[1]; // as maiores sobem mais rápido
    return p;
  }
  gone(p) { return p.y < -40; }
  draw(c, p, time, alpha) {
    const d = p.r * 5;
    c.globalAlpha = .75 * alpha;
    c.drawImage(this.sprite, p.x - d / 2, p.y - d / 2, d, d);
  }
}

/* =====================================================================
   VÍDEOS
   ===================================================================== */
const heroVideo = $('heroVideo');
function loadHero(mobile, withVideo) {
  const d = heroVideo.dataset;
  heroVideo.poster = mobile ? d.posterMobile : d.poster;
  const src = withVideo ? (mobile ? d.srcMobile : d.src) : null;
  if (src === heroVideo.getAttribute('src')) return;
  src ? heroVideo.src = src : heroVideo.removeAttribute('src');
  heroVideo.load();
}

const famMedia = $$('.fam-media');

/* CDN fora do ar: usa as cópias locais de assets/vendor */
for (const [lib, file] of [['gsap', 'gsap'], ['ScrollTrigger', 'ScrollTrigger'], ['Lenis', 'lenis']]) {
  if (!window[lib]) await new Promise(done => {
    const s = document.createElement('script');
    s.src = `assets/vendor/${file}.min.js`;
    s.onload = s.onerror = done;
    document.head.append(s);
  });
}

/* Sem nenhuma das duas fontes: mantém a página utilizável, sem animação */
if (!window.gsap || !window.ScrollTrigger) {
  loadHero(matchMedia(MOBILE).matches, false);
  $('trackView').style.overflowX = 'auto';
  return;
}

/* =====================================================================
   ANIMAÇÕES DE ROLAGEM
   ===================================================================== */
gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ease: 'none'});
ScrollTrigger.config({ignoreMobileResize: true});

let lenis = null;
const scrollTo = y => lenis ? lenis.scrollTo(y) : window.scrollTo(0, y);

/* Âncoras */
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || a.classList.contains('skip')) return;
  const target = document.querySelector(a.getAttribute('href'));
  if (!target) return;
  e.preventDefault();
  history.replaceState(null, '', a.getAttribute('href'));
  let y = target.getBoundingClientRect().top + scrollY;
  // Na vitrine, desce até a parede acesa: o trajeto mostra as luzes se acendendo
  const toWall = target.id === 'vitrine' && !matchMedia(REDUCE).matches;
  if (toWall) y += (target.offsetHeight - innerHeight) * .8;
  if (toWall && lenis) lenis.scrollTo(y, {duration: 3.2, easing: t => 1 - Math.pow(1 - t, 2.4)});
  else scrollTo(y);
});

gsap.matchMedia().add({mobile: MOBILE, desktop: '(min-width:820px)', reduce: REDUCE}, ctx => {
  const {mobile, reduce} = ctx.conditions;
  const cleanups = [];
  const listen = (el, type, fn, opts) => { el.addEventListener(type, fn, opts); cleanups.push(() => el.removeEventListener(type, fn, opts)); };
  const scrub = trigger => ({trigger, start: 'top top', end: 'bottom bottom', scrub: .4, invalidateOnRefresh: true});

  /* Rolagem suave */
  if (!reduce && window.Lenis) {
    lenis = new Lenis({lerp: .11});
    lenis.on('scroll', ScrollTrigger.update);
    const raf = t => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    cleanups.push(() => { gsap.ticker.remove(raf); lenis.destroy(); lenis = null; });
  }

  /* ---- 1. Hero ---- */
  loadHero(mobile, !reduce);
  if (!reduce) {
    gsap.timeline({scrollTrigger: scrub('#hero')})
      .to('#heroCopy', {autoAlpha: 0, y: -60, ease: 'power1.in', duration: .2}, .08)
      .fromTo('#heroFinal span', {autoAlpha: 0, y: 50}, {autoAlpha: 1, y: 0, ease: 'power2.out', duration: .16, stagger: .14}, .4)
      .to('#heroShade', {opacity: 1, duration: .2}, .8);

    // O vídeo persegue a rolagem com lerp e só pede um novo quadro quando o anterior terminou
    let target = 0, current = 0;
    const follow = s => target = s.progress;
    ScrollTrigger.create({trigger: '#hero', start: 'top top', end: 'bottom bottom', onUpdate: follow, onRefresh: follow});
    const seek = () => {
      current += (target - current) * .16;
      if (Math.abs(target - current) < .001) current = target;
      if (!heroVideo.duration || heroVideo.seeking) return;
      const t = current * (heroVideo.duration - .05);
      if (Math.abs(heroVideo.currentTime - t) > 1 / 60) heroVideo.currentTime = t;
    };
    gsap.ticker.add(seek);
    cleanups.push(() => gsap.ticker.remove(seek));

    // iOS só libera o seek depois de um play() iniciado pelo usuário
    listen(document, 'touchstart', () => heroVideo.play().then(() => heroVideo.pause()).catch(() => {}), {once: true, passive: true});
  }

  /* ---- 2. Vitrine ---- */
  const scene = $('vitrine'), stage = scene.querySelector('.sticky'), wall = $('wall'), panel = $('panel');
  const niches = $$('.niche'), tall = matchMedia('(max-aspect-ratio:85/100)');
  const motes = new GoldDust($('wallDust'), {count: mobile ? 12 : 24, size: [.8, 2.6], speed: 9});
  let wallST = null, current = -1, anchor = 0, settled = false, settleTimer;

  if (!reduce) {
    // A câmera recua no escuro e as luzes se acendem uma a uma, depois baixam para a penumbra
    const tl = gsap.timeline({scrollTrigger: scrub('#vitrine')})
      .fromTo('#wallCam', {scale: 1.55}, {scale: 1, ease: 'power2.out', duration: .6}, 0)
      .fromTo('#wallNight', {opacity: .8}, {opacity: 0, duration: .35}, 0)
      .fromTo('#wallHint', {autoAlpha: 0}, {autoAlpha: 1, duration: .08}, .6)
      .to({}, {duration: .3}, .7);
    [0, 4, 2, 3, 1, 5].forEach((n, i) => {
      tl.fromTo(niches[n], {'--intro': 0}, {'--intro': 1, duration: .05}, .08 + i * .075)
        .to(niches[n], {'--intro': .6, duration: .12}, .16 + i * .075);
    });
    wallST = tl.scrollTrigger;
  }

  // Aproxima a câmera de um nicho sem nunca mostrar além da borda da parede
  function frameNiche(i) {
    const el = niches[i], W = stage.clientWidth, H = stage.clientHeight, t = tall.matches;
    // Na parede vertical o nicho ocupa o espaço entre a navbar e o painel
    const free = panel.offsetTop - 84;
    const zoom = t ? Math.min(W * .9 / el.offsetWidth, free / el.offsetHeight) : H * .76 / el.offsetHeight;
    const baseX = (W - wall.offsetWidth) / 2, baseY = (H - wall.offsetHeight) / 2;
    const cx = el.offsetLeft + el.offsetWidth / 2, cy = el.offsetTop + el.offsetHeight / 2;
    const x = clamp(W * (t ? .5 : .34) - cx * zoom, W - wall.offsetWidth * zoom, 0);
    const y = clamp((t ? 74 + free / 2 : H * .54) - cy * zoom, H - wall.offsetHeight * zoom, 0);
    return {x: x - baseX, y: y - baseY, scale: zoom};
  }
  function fillPanel(p) {
    $('pName').textContent = p.n; $('pKind').textContent = p.k; $('pDesc').textContent = p.d;
    $('pNotes').textContent = p.notes; $('pPrice').textContent = p.p;
    $('pAdd').setAttribute('aria-label', 'Adicionar à sacola: ' + p.n);
  }
  function openNiche(i) {
    const first = current < 0, p = shelf[i];
    current = i;
    if (first) {
      // Se a entrada ainda não terminou, leva a página até o ponto em que a parede está inteira
      anchor = scrollY;
      if (wallST) {
        const range = wallST.end - wallST.start;
        if (wallST.progress < .68 || wallST.progress > .97) { anchor = wallST.start + range * .8; scrollTo(anchor); }
      }
      settled = false;
      clearTimeout(settleTimer);
      settleTimer = setTimeout(() => { settled = true; }, 1500);
    }
    niches.forEach((n, k) => { n.classList.toggle('on', k === i); n.inert = true; });
    wall.classList.add('open');
    scene.classList.add('is-open');
    panel.inert = false;
    panel.setAttribute('aria-hidden', 'false');
    if (first || reduce) fillPanel(p);
    gsap.to(wall, {...frameNiche(i), duration: reduce ? 0 : 1.25, ease: 'power3.inOut', overwrite: true});
    if (!first && !reduce) gsap.timeline()
      .to('#pBody', {autoAlpha: 0, x: -16, duration: .25, ease: 'power1.in', overwrite: true})
      .call(() => fillPanel(shelf[current]))
      .fromTo('#pBody', {autoAlpha: 0, x: 24}, {autoAlpha: 1, x: 0, duration: .55, ease: 'power3.out'}, '+=.25');
    if (first) {
      gsap.set('#pBody', {autoAlpha: 1, x: 0});
      $('pName').focus({preventScroll: true});
      if (!reduce) motes.start();
    }
    $('wallTorch').classList.remove('on');
  }
  function closeNiche(refocus = true) {
    if (current < 0) return;
    const last = niches[current];
    current = -1;
    clearTimeout(settleTimer);
    niches.forEach(n => { n.classList.remove('on'); n.inert = false; });
    wall.classList.remove('open');
    scene.classList.remove('is-open');
    if (refocus) last.focus({preventScroll: true});
    panel.inert = true;
    panel.setAttribute('aria-hidden', 'true');
    gsap.to(wall, {x: 0, y: 0, scale: 1, duration: reduce ? 0 : 1, ease: 'power3.inOut', overwrite: true});
    motes.stop();
  }
  const step = d => openNiche((current + d + shelf.length) % shelf.length);
  niches.forEach((n, i) => listen(n, 'click', e => { e.stopPropagation(); if (current < 0) openNiche(i); }));
  listen($('pPrev'), 'click', () => step(-1));
  listen($('pNext'), 'click', () => step(1));
  listen($('pClose'), 'click', () => closeNiche());
  listen($('wallCam'), 'click', () => closeNiche());
  listen(document, 'keydown', e => {
    if (current < 0) return;
    if (e.key === 'Escape') closeNiche();
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  });
  // Rolar a página devolve a câmera: ninguém fica preso no produto
  listen(window, 'scroll', () => { if (current >= 0 && settled && Math.abs(scrollY - anchor) > 70) closeNiche(false); }, {passive: true});
  listen(window, 'resize', () => { if (current >= 0) gsap.set(wall, frameNiche(current)); });

  // O frasco voa até a sacola
  listen($('pAdd'), 'click', () => {
    if (reduce || current < 0) return;
    const img = niches[current].querySelector('img'), a = img.getBoundingClientRect(), b = $('bagBtn').getBoundingClientRect();
    const fly = img.cloneNode();
    fly.className = 'fly';
    Object.assign(fly.style, {left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px'});
    document.body.append(fly);
    const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2;
    gsap.timeline({onComplete: () => fly.remove()})
      .to(fly, {x: dx, duration: .85, ease: 'power2.in'}, 0)
      .to(fly, {y: dy, duration: .85, ease: 'power2.out'}, 0)
      .to(fly, {scale: .05, rotation: 14, duration: .85, ease: 'power2.in'}, 0)
      .to(fly, {opacity: 0, duration: .15}, .72);
  });

  // Lanterna: a luz do cursor revela o relevo da pedra
  if (!reduce && matchMedia('(hover:hover) and (pointer:fine)').matches) {
    const torch = $('wallTorch');
    const tx = gsap.quickTo(torch, 'x', {duration: .5, ease: 'power3'}), ty = gsap.quickTo(torch, 'y', {duration: .5, ease: 'power3'});
    listen(stage, 'pointermove', e => {
      const r = stage.getBoundingClientRect();
      tx(e.clientX - r.left); ty(e.clientY - r.top);
      torch.classList.toggle('on', current < 0);
    });
    listen(stage, 'pointerleave', () => torch.classList.remove('on'));
  }
  cleanups.push(() => {
    closeNiche(false);
    gsap.killTweensOf(wall);
    gsap.set(wall, {clearProps: 'transform'});
    motes.stop();
  });

  /* ---- 3. Famílias ---- */
  const fams = $$('.fam'), dots = [...$('famDots').children], airs = $$('.fam-dust');
  const air = [
    new Petals(airs[0], {count: mobile ? 14 : 26, size: [2.4, 9], speed: 46}),
    new Embers(airs[1], {count: mobile ? 34 : 58, size: [1, 3.4], speed: 34}),
    new Drops(airs[2], {count: mobile ? 20 : 38, size: [1.2, 7], speed: 40}),
    new GoldDust(airs[3], {count: mobile ? 22 : 42, size: [1.2, 4.2], speed: 16})
  ];
  let active = -1, visible = false;
  function syncAir() {
    const live = !reduce && visible && !document.hidden;
    air.forEach((a, i) => live && i === active ? a.start() : a.stop(live));
  }
  function setFamily(s) {
    const i = Math.min(3, Math.floor(s.progress * 4));
    if (i === active) return;
    active = i;
    [fams, dots, famMedia, airs].forEach(list => list.forEach((el, n) => el.classList.toggle('on', n === i)));
    $('famSticky').dataset.fam = i;
    syncAir();
  }
  ScrollTrigger.create({trigger: '#families', start: 'top top', end: 'bottom bottom', onUpdate: setFamily, onRefresh: setFamily});
  ScrollTrigger.create({trigger: '#families', start: 'top bottom', end: 'bottom top', onToggle: s => { visible = s.isActive; syncAir(); }});
  listen(document, 'visibilitychange', syncAir);
  // Decodifica os frascos antes de a seção aparecer, para a primeira passada não engasgar
  const lazy = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    famMedia.forEach(media => { const img = media.querySelector('img'); img.loading = 'eager'; img.decode().catch(() => {}); });
    lazy.disconnect();
  }, {rootMargin: '200% 0px'});
  lazy.observe($('families'));
  if (!reduce) {
    // Cada frasco gira de leve enquanto a sua família está na tela
    const tl = gsap.timeline({scrollTrigger: scrub('#families')});
    famMedia.forEach((media, i) => tl.fromTo(media.querySelector('img'), {rotateY: -9, y: 18}, {rotateY: 9, y: -18, duration: .25}, i * .25));
  }
  cleanups.push(() => { lazy.disconnect();air.forEach(a => a.stop()); });

  /* ---- 4. Kits ---- */
  const view = $('trackView'), track = $('track');
  if (mobile || reduce) {
    const bar = () => gsap.set('#kitsBar', {scaleX: clamp(view.scrollLeft / (view.scrollWidth - view.clientWidth || 1), .06, 1)});
    listen(view, 'scroll', bar, {passive: true});
    bar();
  } else {
    const distance = () => Math.max(0, track.offsetWidth - innerWidth);
    const tl = gsap.timeline({scrollTrigger: scrub('#kits')})
      .fromTo(track, {x: 0}, {x: () => -distance(), duration: 1}, 0)
      .fromTo('#kitsBar', {scaleX: 0}, {scaleX: 1, duration: 1}, 0);
    // Navegação por teclado: rola a página até o card em foco
    listen(track, 'focusin', e => {
      if (!e.target.matches(':focus-visible')) return;
      const card = e.target.closest('.card'), s = tl.scrollTrigger;
      const x = clamp((card.offsetLeft - innerWidth * .3) / (distance() || 1));
      scrollTo(s.start + x * (s.end - s.start));
    });
  }

  /* ---- 5 e 7. Entradas suaves e contador ---- */
  gsap.set('.reveal', {autoAlpha: 0, y: reduce ? 0 : 50});
  ScrollTrigger.batch('.reveal', {
    start: 'top 85%', once: true,
    onEnter: els => {
      gsap.to(els, {autoAlpha: 1, y: 0, duration: reduce ? .4 : .9, ease: 'power3.out', stagger: reduce ? 0 : .09});
      const count = $('count');
      if (!reduce && els.some(el => el.contains(count))) {
        const n = {v: 0};
        gsap.to(n, {v: 9, duration: 1, ease: 'power1.out', onUpdate: () => count.textContent = Math.round(n.v) + 'x'});
      }
    }
  });

  /* ---- 6. Cupons ---- */
  if (!reduce) {
    gsap.timeline({scrollTrigger: scrub('#coupons')})
      .fromTo('#bigDate', {scale: 1.5, opacity: .2}, {scale: 1, opacity: 1, ease: 'power2.out', duration: .55}, 0)
      .fromTo('#c1', {x: () => -innerWidth * .6, rotation: -20, autoAlpha: 0}, {x: 0, rotation: 0, autoAlpha: 1, ease: 'power2.out', duration: .4}, .2)
      .fromTo('#c2', {x: () => innerWidth * .6, rotation: 20, autoAlpha: 0}, {x: 0, rotation: 0, autoAlpha: 1, ease: 'power2.out', duration: .4}, .28)
      .to({}, {duration: .2}, .8);
  }

  /* ---- 8. Caixa de Natal ---- */
  const gift = $('gift'), rise = () => -gift.offsetHeight * .86;
  if (reduce) {
    gsap.set('#lid', {rotateX: 112});
    gsap.set('.bow', {autoAlpha: 0});
    gsap.set('#giftPerfume', {y: rise});
  } else {
    const sparks = new GoldDust($('natalDust'), {count: mobile ? 26 : 46, size: [1.4, 5], speed: 46, origin: {x: .5, y: .62, spread: mobile ? .5 : .22}});
    sparks.level = 0;
    gsap.timeline({scrollTrigger: scrub('#natal')})
      .fromTo(gift, {rotateX: -16, rotateY: -42}, {rotateX: -16, rotateY: -32, duration: .6}, 0)
      .fromTo('#lid', {rotateX: 0}, {rotateX: 112, ease: 'power1.inOut', duration: .34}, .1)
      .set('.bow', {autoAlpha: 0}, .33) // tampa já passou de 90°: o laço está atrás dela
      .fromTo('#giftPerfume', {autoAlpha: 0}, {autoAlpha: 1, duration: .05}, .16)
      .fromTo('#giftPerfume', {y: 0, scale: .42}, {y: rise, scale: 1, ease: 'power2.out', duration: .44}, .3)
      .to(sparks, {level: 1, duration: .25}, .34)
      .fromTo('#natalCta', {autoAlpha: 0, y: 24}, {autoAlpha: 1, y: 0, ease: 'power2.out', duration: .12}, .72)
      .to({}, {duration: .1}, .9);
    ScrollTrigger.create({trigger: '#natal', start: 'top bottom', end: 'bottom top', onToggle: s => s.isActive ? sparks.start() : sparks.stop()});
    listen(window, 'resize', () => { if (sparks.running) sparks.resize(); });
    cleanups.push(() => sparks.stop());
  }
  listen(window, 'resize', () => { air.forEach(a => a.running && a.resize()); });

  /* ---- Navegação: o vidro clareia ou escurece conforme a seção ---- */
  const nav = $('nav');
  const over = id => { const r = $(id).getBoundingClientRect(); return r.top < 46 && r.bottom > 46; };
  const updateNav = () => nav.classList.toggle('dark', ['hero', 'vitrine', 'families', 'coupons', 'natal'].some(over) || document.querySelector('footer').getBoundingClientRect().top < 46);
  ScrollTrigger.create({start: 0, end: 'max', onUpdate: updateNav, onRefresh: updateNav});

  return () => cleanups.forEach(fn => fn());
});

document.fonts?.ready.then(() => ScrollTrigger.refresh());
})();
