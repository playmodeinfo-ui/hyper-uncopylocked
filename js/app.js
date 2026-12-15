(function(){
const H=window.HU,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const page=document.body.dataset.page||"";
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/* ---- cart (localStorage) ---- */
const Cart={
  get(){try{return JSON.parse(localStorage.getItem("hu_cart"))||[]}catch(e){return[]}},
  set(c){try{localStorage.setItem("hu_cart",JSON.stringify(c))}catch(e){}this.badge()},
  count(){return this.get().reduce((a,i)=>a+i.qty,0)},
  add(id){const c=this.get(),i=c.find(x=>x.id===id);i?i.qty++:c.push({id,qty:1});this.set(c);const p=H.products.find(x=>x.id===id);toast("Added to cart: "+p.name)},
  qty(id,d){let c=this.get();const i=c.find(x=>x.id===id);if(!i)return;i.qty+=d;c=c.filter(x=>x.qty>0);this.set(c)},
  rm(id){this.set(this.get().filter(x=>x.id!==id))},
  total(){return this.get().reduce((a,i)=>{const p=H.products.find(x=>x.id===i.id);return a+(p?p.price*i.qty:0)},0)},
  badge(){const b=$("#cc");if(!b)return;b.textContent=this.count();b.classList.add("bump");setTimeout(()=>b.classList.remove("bump"),300)}
};
function toast(t){const w=$("#toasts"),d=document.createElement("div");d.className="toast";d.textContent=t;w.appendChild(d);setTimeout(()=>d.remove(),3100)}
function goTicket(){window.open(H.ticketUrl,"_blank","noopener")}
/* ---- shell ---- */
const links=[["index","Home","/"],["store","Store","/store"],["about","About Us","/about"],["community","Community","/community"]];
document.body.insertAdjacentHTML("afterbegin",`
<div id="loader"><div style="text-align:center"><img src="assets/logo.svg" alt="Hyper Uncopylocked logo"><div>LOADING</div><i></i></div></div>
<canvas id="fx"></canvas><div id="cur"></div><div id="cur2"></div><div id="toasts" role="status"></div>
<nav class="top" id="nav"><a class="logo" href="index.html"><img src="assets/logo.svg" alt="">HYPER UNCOPYLOCKED</a>
<ul>${links.map(l=>`<li><a href="${l[0]}.html" class="${page===l[0]?"on":""}">${l[1]}</a></li>`).join("")}<li><a href="cart.html" class="${page==="cart"?"on":""}">Cart</a></li></ul>
<a class="cartbtn" href="cart.html" aria-label="Shopping cart">🛒<b id="cc">0</b></a>
<a class="btn sm alt dbtn" href="${esc(H.discordInvite)}" target="_blank" rel="noopener">DISCORD</a>
<button class="burger" aria-label="Menu" id="bg">☰</button></nav>`);
document.body.insertAdjacentHTML("beforeend",`
<footer><div class="wrap"><div class="big grad">HYPER UNCOPYLOCKED</div><p class="small">Unlock More. Explore More. Create More.</p>
<div class="cols"><ul><li><a href="index.html">Home</a></li><li><a href="store.html">Store</a></li><li><a href="about.html">About Us</a></li><li><a href="community.html">Community</a></li></ul>
<ul><li><a href="${esc(H.discordInvite)}" target="_blank" rel="noopener">Discord</a></li><li><a href="terms.html">Terms of Service</a></li><li><a href="privacy.html">Privacy Policy</a></li></ul></div>
<p class="small">© ${new Date().getFullYear()} HYPER UNCOPYLOCKED. All rights reserved. Not affiliated with Roblox Corporation.</p></div></footer>`);
$("#bg").onclick=()=>$("#nav").classList.toggle("open");
Cart.badge();
window.addEventListener("load",()=>setTimeout(()=>$("#loader").classList.add("done"),500));
setTimeout(()=>$("#loader").classList.add("done"),2500);
/* page transitions */
document.addEventListener("click",e=>{const a=e.target.closest("a[href]");if(!a||a.target||e.metaKey||e.ctrlKey)return;const u=a.getAttribute("href");if(/^(https?:|#|mailto:)/.test(u))return;e.preventDefault();document.body.classList.add("leaving");setTimeout(()=>location.href=u,230)});
window.addEventListener("pageshow",e=>{if(e.persisted)document.body.classList.remove("leaving")});
/* ---- discord links ---- */
$$("[data-discord]").forEach(a=>{a.href=H.discordInvite;a.target="_blank";a.rel="noopener"});
$$("[data-ticket]").forEach(a=>{a.href=H.ticketUrl;a.target="_blank";a.rel="noopener"});
/* ---- stats ---- */
const sg=$("#stats");if(sg)sg.innerHTML=H.stats.map(s=>`<div class="glass stat rv"><b class="grad">${s.value==null?"—":esc(s.value)}</b><span>${esc(s.label)}</span>${s.value==null?'<div class="small">Set in js/config.js</div>':""}</div>`).join("");
/* ---- store ---- */
function card(p){const badges=Object.entries(p.info).map(([k,v])=>`<span class="badge ${v==="Yes"?"ok":v==="No"&&k!=="Leaked"?"no":""}">${esc(k)}: ${esc(v)}</span>`).join("");
return `<article class="pcard rv"><div class="pin"><img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy"><div class="bd"><h3>${esc(p.name)}</h3><div class="price">${p.price} ${esc(p.currency)}</div><div class="badges">${badges}</div>
<div class="row"><button class="btn sm ghost" data-add="${p.id}">ADD TO CART</button><button class="btn sm" data-buy="${p.id}">BUY NOW</button></div></div></div></article>`}
const pg=$("#products");
if(pg){let cat="All",q="";const draw=()=>{const l=H.products.filter(p=>(cat==="All"||p.category===cat)&&p.name.toLowerCase().includes(q));pg.innerHTML=l.length?l.map(card).join(""):'<div class="empty">No products match your search.</div>';revealInit()};
$("#cats").innerHTML=H.categories.map(c=>`<button class="chip ${c==="All"?"on":""}">${esc(c)}</button>`).join("");
$("#cats").onclick=e=>{const b=e.target.closest(".chip");if(!b)return;cat=b.textContent;$$(".chip").forEach(x=>x.classList.toggle("on",x===b));draw()};
$("#q").oninput=e=>{q=e.target.value.toLowerCase().trim();draw()};draw()}
document.addEventListener("click",e=>{const a=e.target.closest("[data-add]"),b=e.target.closest("[data-buy]");
if(a)Cart.add(a.dataset.add);
if(b){location.href="cart.html?buy=1"}});
/* ---- cart page ---- */
const cl=$("#cartlist");
if(cl){const draw=()=>{const c=Cart.get().filter(i=>H.products.some(p=>p.id===i.id));
if(!c.length){cl.innerHTML='<div class="glass empty"><h2>Your cart is empty</h2><p>Find your next game in the store.</p><div class="row" style="justify-content:center"><a class="btn" href="store.html">EXPLORE STORE</a></div></div>';$("#sum").hidden=true;$("#tk").hidden=true;return}
$("#sum").hidden=false;$("#tk").hidden=false;
cl.innerHTML=c.map(i=>{const p=H.products.find(x=>x.id===i.id);return `<div class="glass crow"><img src="${esc(p.image)}" alt="${esc(p.name)}"><div><h3>${esc(p.name)}</h3><div class="price">${p.price} ${esc(p.currency)}</div></div><div class="qty"><button data-m="${p.id}" aria-label="Decrease">−</button><b>${i.qty}</b><button data-p="${p.id}" aria-label="Increase">+</button></div><button class="rm" data-r="${p.id}">Remove</button></div>`}).join("");
$("#tot").textContent=Cart.total()+" "+H.products[0].currency};
cl.onclick=e=>{const t=e.target;if(t.dataset.m)Cart.qty(t.dataset.m,-1);if(t.dataset.p)Cart.qty(t.dataset.p,1);if(t.dataset.r)Cart.rm(t.dataset.r);draw()};draw();
if(location.search.includes("buy=1")&&Cart.count()===0){}
$("#tk").scrollIntoView&&location.search.includes("buy=1")&&setTimeout(()=>$("#tk").scrollIntoView({behavior:"smooth"}),600)}
/* ---- team ---- */
const tm=$("#team");if(tm)tm.innerHTML=H.team.map(m=>`<div class="glass prof rv" style="--pc:${esc(m.color||"#39ff88")}"><div class="av">${m.avatar?`<img src="${esc(m.avatar)}" alt="${esc(m.name)}">`:esc(m.name[0].toUpperCase())}</div><h3>${esc(m.name)}</h3><div class="role">${esc(m.role)}</div><p class="small" style="margin-top:10px">${esc(m.bio)}</p></div>`).join("");
/* ---- reveal ---- */
function revealInit(){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});$$(".rv:not(.in)").forEach(x=>io.observe(x))}
revealInit();
/* ---- cursor ---- */
if(matchMedia("(hover:hover) and (pointer:fine)").matches){document.body.classList.add("cur");const c=$("#cur"),c2=$("#cur2");let x=0,y=0,x2=0,y2=0;
addEventListener("mousemove",e=>{x=e.clientX;y=e.clientY;c.style.transform=`translate(${x}px,${y}px)`;c2.classList.toggle("h",!!e.target.closest("a,button,.chip"))});
(function l(){x2+=(x-x2)*.15;y2+=(y-y2)*.15;c2.style.transform=`translate(${x2}px,${y2}px)`;requestAnimationFrame(l)})()}
/* ---- 3D tilt for hero cube ---- */
const sc=$(".scene");if(sc)sc.addEventListener("mousemove",e=>{const r=sc.getBoundingClientRect();const rx=((e.clientY-r.top)/r.height-.5)*-30,ry=((e.clientX-r.left)/r.width-.5)*40;sc.style.transform=`rotateX(${rx}deg) rotateY(${ry}deg)`});
/* ---- particles ---- */
const cv=$("#fx"),g=cv.getContext("2d");let W,Hh,ps=[];const cols=["#39ff88","#22d3ee","#a855f7","#3b82f6"];
function rs(){W=cv.width=innerWidth;Hh=cv.height=innerHeight;ps=Array.from({length:Math.min(70,Math.floor(W/18))},()=>({x:Math.random()*W,y:Math.random()*Hh,r:Math.random()*2+.6,vx:(Math.random()-.5)*.3,vy:-Math.random()*.5-.1,c:cols[Math.random()*4|0]}))}
rs();addEventListener("resize",rs);
if(!matchMedia("(prefers-reduced-motion:reduce)").matches)(function f(){g.clearRect(0,0,W,Hh);ps.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.y<-5){p.y=Hh+5;p.x=Math.random()*W}g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.fillStyle=p.c;g.shadowBlur=12;g.shadowColor=p.c;g.fill()});requestAnimationFrame(f)})();
})();
