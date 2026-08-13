/* OUTLAW LIFTING — shared catalog + cart-drawer mock.
   Static storefront skeleton: a real cart, persisted to localStorage,
   ready to wire to Shopify/Stripe later. No backend yet.
   Three product types: supplements, apparel (sizes), and digital training programs. */

const CATALOG = [
  /* ---- SUPPLEMENTS ---- (Caden's named line) */
  { slug:'wanted', name:'WANTED', cat:'Pre-Workout', price:44.99, img:'/assets/products/wanted.jpg',
    tag:'BESTSELLER', rating:5, best:true,
    blurb:'High-stim pre-workout. Pumps and energy that don’t ask permission.',
    flavors:['Blood Orange Bandit','Blue Raspberry Rebellion','Outlaw Punch'] },
  { slug:'workhorse', name:'WORKHORSE', cat:'Protein', price:54.99, img:'/assets/products/workhorse.jpg',
    tag:'BESTSELLER', rating:5, best:true,
    blurb:'25g grass-fed whey isolate. Zero fillers, zero fairy dust.',
    flavors:['Outlaw Chocolate','Vanilla Stagecoach','Strawberry Shootout'] },
  { slug:'forged', name:'FORGED', cat:'Creatine', price:29.99, img:'/assets/products/forged.jpg',
    tag:'', rating:5, best:true,
    blurb:'5g micronized creatine monohydrate. Strength earned, not given.',
    flavors:['Unflavored'] },
  { slug:'uprising', name:'UPRISING', cat:'Pump', price:39.99, img:'/assets/products/uprising.jpg',
    tag:'STIM-FREE', rating:5, best:true,
    blurb:'Stim-free pump formula. Train late, sleep easy, ride hard.',
    flavors:['Wild Berry','Sour Sheriff'] },
  { slug:'midnight', name:'MIDNIGHT', cat:'Sleep', price:34.99, img:'/assets/products/midnight.jpg',
    tag:'', rating:5, best:true,
    blurb:'Sleep & recovery formula. Recover in the dark, dominate in the light.',
    flavors:['Berry','Unflavored'] },
  { slug:'badlands', name:'BADLANDS', cat:'Hydration', price:32.99, img:'/assets/products/badlands.jpg',
    tag:'', rating:5, best:false,
    blurb:'Electrolyte stick packs. Hydration for the long haul.',
    flavors:['Desert Lime','Cherry Bandit'] },
  { slug:'pursuit', name:'PURSUIT', cat:'Fat Burner', price:39.99, img:'/assets/products/pursuit.jpg',
    tag:'', rating:4, best:false,
    blurb:'Thermogenic fat burner. The scale is hunting you — stay ahead.',
    flavors:['Mango Manhunt','Citrus Heat'] },

  /* ---- APPAREL ---- (variant options are sizes) */
  { slug:'longhorn-tee', name:'LONGHORN TEE', cat:'Apparel', price:32.00, img:'/assets/apparel/tee-longhorn.jpg',
    tag:'', rating:5, best:false, optLabel:'Size',
    blurb:'Heavyweight black cotton tee with the white longhorn mark. Wear the brand.',
    flavors:['S','M','L','XL','2XL'] },
  { slug:'outlaw-red-tee', name:'OUTLAW RED TEE', cat:'Apparel', price:32.00, img:'/assets/apparel/tee-red.jpg',
    tag:'NEW', rating:5, best:false, optLabel:'Size',
    blurb:'Outlaw-red tee, white longhorn on the chest. Loud on purpose.',
    flavors:['S','M','L','XL','2XL'] },
  { slug:'desperado-hoodie', name:'DESPERADO HOODIE', cat:'Apparel', price:64.00, img:'/assets/apparel/hoodie.jpg',
    tag:'BESTSELLER', rating:5, best:false, optLabel:'Size',
    blurb:'Premium fleece pullover hoodie. Built for cold mornings and heavy sets.',
    flavors:['S','M','L','XL','2XL'] },
  { slug:'standoff-stringer', name:'STANDOFF STRINGER', cat:'Apparel', price:34.00, img:'/assets/apparel/tank.jpg',
    tag:'', rating:4, best:false, optLabel:'Size',
    blurb:'Classic gym stringer tank. Cut for the pump, made to move.',
    flavors:['S','M','L','XL','2XL'] },
  { slug:'wanted-joggers', name:'WANTED JOGGERS', cat:'Apparel', price:58.00, img:'/assets/apparel/joggers.jpg',
    tag:'', rating:5, best:false, optLabel:'Size',
    blurb:'Tapered jogger sweatpants. Tagged outlaw, comfortable enough to live in.',
    flavors:['S','M','L','XL','2XL'] },
  { slug:'outlaw-trucker-hat', name:'OUTLAW TRUCKER HAT', cat:'Apparel', price:30.00, img:'/assets/apparel/hat.jpg',
    tag:'', rating:5, best:false, optLabel:'Size',
    blurb:'Black & red trucker snapback with embroidered longhorn. One size, all attitude.',
    flavors:['One Size'] },
];

/* ---- TRAINING PROGRAMS ---- (digital products; grouped) */
const PROGRAMS = [
  { slug:'outlaw-method', name:'THE OUTLAW METHOD', group:'Flagship', price:79.00, img:'/assets/programs/outlaw-method.jpg',
    tagline:'Where every outlaw starts.',
    desc:'Strength, muscle, athleticism and conditioning in one complete system. The program everyone starts with.' },

  { slug:'black-iron', name:'BLACK IRON', group:'Strength', price:49.00, img:'/assets/programs/black-iron.jpg',
    tagline:'Built under pressure.',
    desc:'Raw strength. Bench, squat, deadlift and overhead press — peaked under the bar.' },
  { slug:'prog-forged', name:'FORGED', group:'Strength', price:49.00, img:'/assets/programs/prog-forged.jpg',
    tagline:'Strength earned, not given.',
    desc:'Strength meets physique. Less powerlifting, more aesthetic, brute-force muscle.' },
  { slug:'three15', name:'315', group:'Strength', price:39.00, img:'/assets/programs/three15.jpg',
    tagline:'The only number that matters.',
    desc:'The ultimate bench specialization program. One goal: three plates.' },
  { slug:'thousand-club', name:'THE 1000 CLUB', group:'Strength', price:49.00, img:'/assets/programs/thousand-club.jpg',
    tagline:'Earn your seat.',
    desc:'Bench + squat + deadlift. The goal is a 1,000-pound total. Membership is earned in the gym.' },

  { slug:'outcast', name:'OUTCAST', group:'Physique', price:49.00, img:'/assets/programs/outcast.jpg',
    tagline:'Never fit in. Never meant to.',
    desc:'The aesthetic program. Big shoulders, big chest, the V-taper.' },
  { slug:'rebel', name:'REBEL', group:'Physique', price:49.00, img:'/assets/programs/rebel.jpg',
    tagline:'Pure muscle. Maximum intensity.',
    desc:'Pure bodybuilding. High intensity, maximum hypertrophy.' },
  { slug:'prog-uprising', name:'UPRISING', group:'Physique', price:54.00, img:'/assets/programs/prog-uprising.jpg',
    tagline:'The next level.',
    desc:'Advanced physique program — the step up after Outcast.' },

  { slug:'unchained', name:'UNCHAINED', group:'Hybrid', price:54.00, img:'/assets/programs/unchained.jpg',
    tagline:'No limits. No permission.',
    desc:'Strength, running and athleticism in one hybrid system.' },
  { slug:'prog-renegade', name:'RENEGADE', group:'Hybrid', price:54.00, img:'/assets/programs/prog-renegade.jpg',
    tagline:'Lift. Run. Jump. Move.',
    desc:'The hybrid athlete program. Train to do everything well.' },

  { slug:'hunted', name:'HUNTED', group:'Fat Loss', price:44.00, img:'/assets/programs/hunted.jpg',
    tagline:'The scale is hunting you.',
    desc:'Get lean. Every week the scale and the mirror are on your trail — stay ahead.' },
  { slug:'cutthroat', name:'CUTTHROAT', group:'Fat Loss', price:44.00, img:'/assets/programs/cutthroat.jpg',
    tagline:'Aggressive cut. No mercy.',
    desc:'The aggressive summer shred. Strip fat fast, hold your strength.' },

  { slug:'built-different', name:'BUILT DIFFERENT', group:'Beginner', price:39.00, img:'/assets/programs/built-different.jpg',
    tagline:'Your transformation starts here.',
    desc:'The beginner transformation program. Build the base the right way.' },
  { slug:'first-rep', name:'FIRST REP', group:'Beginner', price:39.00, img:'/assets/programs/first-rep.jpg',
    tagline:'Everyone starts somewhere.',
    desc:'The complete-beginner on-ramp. From your first rep to your first PR.' },
];

const MEMBERSHIP = { slug:'blacklist', name:'THE BLACKLIST', price:29.00, img:'/assets/programs/blacklist.jpg',
  tagline:'Welcome to the Blacklist.',
  desc:'Monthly membership: every program, the private Discord, weekly form checks and challenges.' };

const money = n => '$' + n.toFixed(2);
const findProduct = slug => CATALOG.find(p => p.slug === slug);
const findProgram = slug => slug==='blacklist' ? MEMBERSHIP : PROGRAMS.find(p => p.slug === slug);

/* ---- cart state ---- */
const CART_KEY = 'outlaw_cart_v2';
const getCart = () => { try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch(e){ return []; } };
const setCart = c => { localStorage.setItem(CART_KEY, JSON.stringify(c)); renderCart(); updateCount(); };

function addToCart(slug, flavor, qty){
  qty = qty || 1;
  const p = findProduct(slug); if(!p) return;
  const cart = getCart();
  const key = slug + '|' + (flavor||'');
  const ex = cart.find(i => i.key === key);
  if(ex) ex.qty += qty;
  else cart.push({ key, slug, name:p.name, flavor:flavor||p.flavors[0], price:p.price, img:p.img, qty });
  setCart(cart); openDrawer(); toast(p.name + ' added');
}
function addProgram(slug){
  const p = findProgram(slug); if(!p) return;
  const cart = getCart();
  const variant = slug==='blacklist' ? 'Monthly membership' : 'Digital program';
  const key = slug + '|prog';
  const ex = cart.find(i => i.key === key);
  if(ex) ex.qty += 1;
  else cart.push({ key, slug, name:p.name, flavor:variant, price:p.price, img:p.img, qty:1 });
  setCart(cart); openDrawer(); toast(p.name + ' added');
}
function removeItem(key){ setCart(getCart().filter(i => i.key !== key)); }
function cartTotal(){ return getCart().reduce((s,i)=>s + i.price*i.qty, 0); }
function cartCount(){ return getCart().reduce((s,i)=>s + i.qty, 0); }

function updateCount(){
  document.querySelectorAll('.cart-count').forEach(el => {
    const n = cartCount(); el.textContent = n; el.style.display = n ? 'inline-flex' : 'none';
  });
}

/* ---- drawer ---- */
function openDrawer(){ document.getElementById('drawer')?.classList.add('open'); document.getElementById('drawer-bg')?.classList.add('open'); }
function closeDrawer(){ document.getElementById('drawer')?.classList.remove('open'); document.getElementById('drawer-bg')?.classList.remove('open'); }

function renderCart(){
  const body = document.getElementById('drawer-body'); if(!body) return;
  const cart = getCart();
  if(!cart.length){ body.innerHTML = '<div class="drawer-empty">Your saddlebag is empty.<br>Go round up some gains.</div>'; }
  else {
    body.innerHTML = cart.map(i => `
      <div class="ci">
        <img src="${i.img}" alt="${i.name}">
        <div>
          <div class="ci-n">${i.name}</div>
          <div class="ci-m">${i.flavor} · Qty ${i.qty}</div>
          <button onclick="removeItem('${i.key}')" style="background:none;border:0;color:#76767e;font-size:.74rem;cursor:pointer;padding:4px 0;text-transform:uppercase;letter-spacing:.08em">Remove</button>
        </div>
        <div class="ci-p">${money(i.price*i.qty)}</div>
      </div>`).join('');
  }
  const tot = document.getElementById('drawer-total'); if(tot) tot.textContent = money(cartTotal());
}

/* ---- toast ---- */
let toastTimer;
function toast(msg){
  let t = document.getElementById('toast');
  if(!t){ t = document.createElement('div'); t.id='toast'; t.className='toast'; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(()=>t.classList.remove('show'), 1900);
}

/* ---- product card renderer (shop + home) ---- */
function cardHTML(p){
  const stars = '★'.repeat(p.rating) + '☆'.repeat(5-p.rating);
  const tag = p.tag ? `<span class="tag">${p.tag}</span>` : '';
  return `
  <article class="card">
    <a class="thumb" href="/product/?p=${p.slug}">${tag}<img src="${p.img}" alt="${p.name} ${p.cat}"></a>
    <div class="body">
      <span class="cat">${p.cat}</span>
      <a class="name" href="/product/?p=${p.slug}">${p.name}</a>
      <p class="desc">${p.blurb}</p>
      <div class="stars">${stars}</div>
      <div class="row">
        <span class="price">${money(p.price)}</span>
        <button class="btn sm" onclick="addToCart('${p.slug}','${p.flavors[0]}',1)">Add</button>
      </div>
    </div>
  </article>`;
}
function renderGrid(elId, list){
  const el = document.getElementById(elId); if(!el) return;
  el.innerHTML = list.map(cardHTML).join('');
}

/* ---- program card renderer ---- */
function programCardHTML(p){
  return `
  <article class="card prog-card">
    <div class="thumb"><span class="tag">${p.group}</span><img src="${p.img}" alt="${p.name} program"></div>
    <div class="body">
      <div class="name" style="font-size:1.35rem">${p.name}</div>
      <p class="prog-tag">${p.tagline}</p>
      <p class="desc">${p.desc}</p>
      <div class="row">
        <span class="price">${money(p.price)}</span>
        <button class="btn sm" onclick="addProgram('${p.slug}')">Add</button>
      </div>
    </div>
  </article>`;
}
function renderPrograms(elId, list){
  const el = document.getElementById(elId); if(!el) return;
  el.innerHTML = list.map(programCardHTML).join('');
}

/* ---- mobile nav ---- */
function toggleNav(){ document.getElementById('nav-links')?.classList.toggle('open'); }

/* ---- email capture mock ---- */
function joinList(e){
  e.preventDefault();
  const input = e.target.querySelector('input');
  if(input && input.value){ toast('You’re in the gang'); input.value=''; }
  return false;
}

document.addEventListener('DOMContentLoaded', () => { renderCart(); updateCount(); });
