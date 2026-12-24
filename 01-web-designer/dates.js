// Fills the arrive and leave fields with next weekend, or the dates carried in the link.
{
const a=document.getElementById('in'),b=document.getElementById('out'),g=document.getElementById('guests');
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const add=(s,n)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+n);return iso(d)};
const today=iso(new Date()),q=new URLSearchParams(location.search);
const friday=add(today,((5-new Date().getDay()+7)%7)||7);
a.min=today;a.value=q.get('in')>=today?q.get('in'):friday;
b.value=q.get('out')>a.value?q.get('out'):add(a.value,2);
if(q.get('guests'))g.value=q.get('guests');
else g.value='2';
if(!g.value)g.value='2';
const fix=()=>{if(!a.value)return;b.min=add(a.value,1);if(!b.value||b.value<=a.value)b.value=add(a.value,2)};
a.addEventListener('change',fix);fix();
}
