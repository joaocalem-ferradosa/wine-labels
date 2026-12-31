const KEY='ferradosa-cases',eur=n=>'€'+n.toFixed(2);
const read=()=>{try{const b=JSON.parse(localStorage.getItem(KEY))||{};return Object.fromEntries(Object.entries(b).filter(([i,n])=>WINES[i]&&!WINES[i].out&&n>0))}catch{return {}}};
const cases=n=>`${n} case${n===1?'':'s'}`,cost=(i,n)=>WINES[i].price*6*n;
const stepper=(i,n)=>`<div class="step-n" role="group" aria-label="Cases of ${WINES[i].name}"><button data-step="-1" data-id="${i}" aria-label="One case less">−</button><output>${n}</output><button data-step="1" data-id="${i}" aria-label="One case more">+</button></div>`;
const back=i=>`mailto:orders@ferradosa.com?subject=${encodeURIComponent(WINES[i].name+': tell me when it is back')}`;
const say=document.body.appendChild(Object.assign(document.createElement('p'),{className:'skip'}));say.setAttribute('role','status');
const sum=document.querySelector('.sum');
const change=(i,d)=>{const b=read(),n=Math.max(0,(b[i]||0)+d);b[i]=n;if(!n)delete b[i];localStorage.setItem(KEY,JSON.stringify(b));show();say.textContent=`${WINES[i].name}: ${n?cases(n)+' in your order':'removed from your order'}`};
const open=v=>{sum.classList.toggle('shown',v);const t=sum.querySelector('[data-view]');if(t){t.setAttribute('aria-expanded',v);t.textContent=v?'Close order':'View order'}};
function show(){const b=read(),ids=Object.keys(WINES).filter(i=>b[i]),n=ids.reduce((a,i)=>a+b[i],0),total=ids.reduce((a,i)=>a+cost(i,b[i]),0);
  document.querySelectorAll('[data-count]').forEach(e=>e.textContent=n?`Shop (${n})`:'Shop');
  document.querySelectorAll('[data-n]').forEach(o=>{const v=b[o.dataset.n]||0;o.textContent=v;o.closest('li').classList.toggle('has',v>0)});
  document.querySelectorAll('[data-buy]').forEach(e=>{const i=e.dataset.buy;e.innerHTML=WINES[i].out?`<span class="gone"><b>Sold out</b><a href="${back(i)}">Ask when it’s back</a></span>`:b[i]?`${stepper(i,b[i])}<a href="shop.html#order">See your order</a>`:`<button class="btn" data-step="1" data-id="${i}">Add a case</button>`});
  if(!sum)return;const was=n&&sum.classList.contains('shown');
  sum.innerHTML=n?`<div class="more"><div><h2>Your order</h2><ul>${ids.map(i=>`<li><span><i>${b[i]} × </i>${WINES[i].name}</span>${stepper(i,b[i])}<span>${eur(cost(i,b[i]))}</span></li>`).join('')}</ul><p class="then">${cases(n)}, ${n*6} bottles. Free delivery in mainland Portugal. Next, you give your address and pay on Stripe’s secure page.</p></div></div>
<div class="bar"><div class="total"><span>${cases(n)}<i>, ${n*6} bottles</i></span><b>${eur(total)}</b></div><p class="meta wide">Free delivery in mainland Portugal</p><button data-view aria-expanded="false">View order</button><button class="btn" data-pay>Checkout</button></div><p class="meta" role="status"></p>`
  :'<h2>Your order</h2><p class="wide">Choose your cases and the total appears here.</p><p>Free delivery in mainland Portugal.</p>';
  open(was)}
document.addEventListener('click',e=>{const s=e.target.closest('[data-step]'),v=e.target.closest('[data-view]'),p=e.target.closest('[data-pay]');
  if(s){const id=s.dataset.id,d=s.dataset.step,home=s.closest('.sum,[data-buy]');change(id,+d);if(!s.isConnected)(home.querySelector(`[data-id="${id}"][data-step="${d}"]`)||home.querySelector('[data-step],[data-view]')||document.querySelector(`.lines [data-id="${id}"]`))?.focus()}
  else if(v)open(!sum.classList.contains('shown'));
  else if(p)sum.querySelector('[role=status]').innerHTML='This is a preview, so checkout is not connected. To order now, go to <a href="https://orders.ferradosa.com/">orders.ferradosa.com</a>.';
  else if(sum&&!e.target.closest('.sum'))open(false)});
if(sum){let y=0;sum.addEventListener('touchstart',e=>{y=e.touches[0].clientY},{passive:true});
  sum.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientY-y;if(d<-50&&sum.querySelector('[data-view]'))open(true);if(d>50&&!sum.querySelector('.more')?.scrollTop)open(false)},{passive:true});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&sum.classList.contains('shown')){open(false);sum.querySelector('[data-view]')?.focus()}})}
addEventListener('storage',show);
document.querySelectorAll('form.ask').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();f.querySelector('[role=status]').textContent='This is a draft, so nothing was sent.'}));
const from=document.querySelector('[name=from]'),to=document.querySelector('[name=to]');
if(from){const day=(d,n)=>{d=new Date(d+'T12:00');d.setDate(d.getDate()+n);return d.toLocaleDateString('sv')},today=new Date().toLocaleDateString('sv');
  new URLSearchParams(location.search).forEach((v,k)=>{const i=document.querySelector(`form.ask [name="${CSS.escape(k)}"]`);if(i)i.value=v});
  const sync=()=>{to.min=day(from.value||today,1);if(from.value&&to.value&&to.value<to.min)to.value=to.min};
  from.min=today;from.addEventListener('change',sync);sync()}
show();
if(sum&&location.hash==='#order'&&Object.keys(read()).length)open(true);
