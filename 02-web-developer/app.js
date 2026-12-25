{
const $=i=>document.getElementById(i),usd=n=>'$'+Math.round(n).toLocaleString('en-US');
const fields=['q','type','beds','max','sort'];
let saved=new Set();try{saved=new Set(JSON.parse(localStorage.getItem('larkfield-saved')||'[]'))}catch{}
let onlySaved=false,open=null;

// The search lives in the address bar, so a filtered list can be shared or bookmarked.
const q=new URLSearchParams(location.search);
fields.forEach(f=>{if(q.has(f))$(f).value=q.get(f)});

const match=h=>{
  const words=$('q').value.toLowerCase().split(/\s+/).filter(Boolean),text=[h.name,h.area,h.type,h.text,...h.has].join(' ').toLowerCase();
  return words.every(w=>text.includes(w))&&(!$('type').value||h.type===$('type').value)&&h.beds>=+$('beds').value&&h.price<=+$('max').value&&(!onlySaved||saved.has(h.id));
};
const order={new:(a,b)=>a.days-b.days,low:(a,b)=>a.price-b.price,high:(a,b)=>b.price-a.price,big:(a,b)=>b.sqft-a.sqft};
const heart=id=>`<button class="save" data-save="${id}" aria-pressed="${saved.has(id)}" aria-label="Save ${homes.find(h=>h.id===id).name}"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 20.5S3.5 15.4 3.5 9.2A4.7 4.7 0 0 1 12 6.6a4.7 4.7 0 0 1 8.5 2.6c0 6.2-8.5 11.3-8.5 11.3z"/></svg></button>`;

function draw(){
  const list=homes.filter(match).sort(order[$('sort').value]);
  $('maxout').textContent=+$('max').value>=1200000?'Any price':'Up to '+usd($('max').value);
  $('count').textContent=`${list.length} home${list.length===1?'':'s'}${onlySaved?' saved':' for sale'}`;
  $('savedcount').textContent=`Saved homes (${saved.size})`;$('saved').setAttribute('aria-pressed',onlySaved);
  $('list').innerHTML=list.map(h=>`<li>${heart(h.id)}<button class="home" data-open="${h.id}"><span class="fr"><img src="img/${h.img}.jpg" alt="${h.alt}" loading="lazy"></span>${h.days<=5?'<span class="new">New this week</span>':''}<span class="row"><b>${usd(h.price)}</b><span>${h.area}</span></span><span class="nm">${h.name}</span><span class="ft">${h.beds} beds, ${h.baths} baths, ${h.sqft.toLocaleString('en-US')} sq ft</span></button></li>`).join('');
  $('none').hidden=!!list.length;
  const p=new URLSearchParams();fields.forEach(f=>{const d=$(f).dataset.d||'';if($(f).value!==d)p.set(f,$(f).value)});
  try{history.replaceState(null,'',(p.size?'?'+p:location.pathname)+location.hash)}catch{}
}
function monthly(){
  const loan=open.price*(1-$('down').value/100),r=$('rate').value/1200,n=360,m=r?loan*r/(1-(1+r)**-n):loan/n;
  $('downout').textContent=`${$('down').value}% (${usd(open.price*$('down').value/100)})`;$('rateout').textContent=$('rate').value+'%';$('pay').textContent=usd(m);
}
function show(id){
  open=homes.find(h=>h.id===id);if(!open)return;
  const pics=[{img:open.img,alt:open.alt},...open.more];$('dimg').src=`img/${open.img}.jpg`;$('dimg').alt=open.alt;
  $('thumbs').innerHTML=pics.map((p,i)=>`<button data-pic="${i}" aria-pressed="${!i}" aria-label="Show photo: ${p.alt}"><img src="img/${p.img}.jpg" alt=""></button>`).join('');$('dname').textContent=open.name;$('dprice').textContent=usd(open.price);
  $('dtext').textContent=open.text;$('dfacts').innerHTML=[[open.beds,'bedrooms'],[open.baths,'bathrooms'],[open.sqft.toLocaleString('en-US'),'square feet']].map(([a,b])=>`<div><dd>${a}</dd><dt>${b}</dt></div>`).join('');
  $('dhas').innerHTML=open.has.map(x=>`<li>${x}</li>`).join('');$('said').textContent='';
  monthly();if(!$('dlg').open)$('dlg').showModal();$('dlg').scrollTop=0;
}
fields.forEach(f=>$(f).addEventListener('input',draw));
$('filters').onsubmit=e=>e.preventDefault();
['down','rate'].forEach(f=>$(f).addEventListener('input',monthly));
$('saved').onclick=()=>{onlySaved=!onlySaved;draw()};
$('reset').onclick=()=>{fields.forEach(f=>$(f).value=$(f).dataset.d||'');onlySaved=false;draw();$('q').focus()};
document.addEventListener('click',e=>{
  const s=e.target.closest('[data-save]'),o=e.target.closest('[data-open]');
  if(s){const id=s.dataset.save;saved.has(id)?saved.delete(id):saved.add(id);try{localStorage.setItem('larkfield-saved',JSON.stringify([...saved]))}catch{}draw();document.querySelector(`[data-save="${id}"]`)?.focus()}
  else if(o)show(o.dataset.open);
});
$('thumbs').onclick=e=>{const b=e.target.closest('button');if(!b)return;const p=[{img:open.img,alt:open.alt},...open.more][b.dataset.pic];$('dimg').src=`img/${p.img}.jpg`;$('dimg').alt=p.alt;$('thumbs').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b))};
$('close').onclick=()=>$('dlg').close();$('dlg').onclick=e=>{if(e.target===$('dlg'))$('dlg').close()};
$('view').onclick=()=>$('said').textContent='This is a design sample, so nothing was sent. On a live site the agent gets your request.';
draw();
}
