// Phone menu. Without this file the links are simply shown under the logo.
(()=>{const b=document.querySelector('.menu'),n=document.getElementById('nav');if(!b)return;
document.documentElement.classList.add('js');
const set=o=>{n.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.textContent=o?'Close':'Menu'};
b.onclick=()=>set(b.getAttribute('aria-expanded')!=='true');
n.onclick=e=>{if(e.target.closest('a'))set(false)};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&n.classList.contains('open')){set(false);b.focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('.bar'))set(false)})})();
