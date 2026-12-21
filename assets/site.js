const $=id=>document.getElementById(id);
const A='Archivo,sans-serif',W='"Work Sans",sans-serif',G='Georgia,"Times New Roman",serif';
const T={
 lawn:{name:'Fairway Lawn Co.',url:'yourlawncompany.com',alt:'A landscaper trimming grass beside a row of evergreens',pos:'83% 50%',
  h:'Your lawn, handled every week.',p:'Mowing, cleanups and snow removal. Same crew, same day.',btn:'Get a free quote',
  s:[['Weekly mowing','Edged, trimmed and blown clean.'],['Seasonal cleanups','Leaves and beds, spring and fall.'],['Snow removal','Driveways and walks.']],
  ping:['New quote request','Weekly mowing, corner lot in Waterford'],
  v:{bg:'#FAFAF3',fg:'#25332A',brand:'#1E4A30',act:'#F2C230',on:'#1B2A20',r:'6px',logo:`800 17px ${A}`,head:`800 27px/1.05 ${A}`,mp:'84% 22%',shade:'linear-gradient(90deg,#12301DE8 5%,#12301D99 42%,#12301D00 68%)'}},
 paint:{name:'Brushfield Painting',url:'yourpaintingcompany.com',alt:'A painter rolling grey paint onto a wall',pos:'46% 50%',
  h:'Clean lines. No mess left behind.',p:'Interior and exterior painting, with a written price before we start.',btn:'Book an estimate',
  s:[['Interiors','Walls, ceilings and trim.'],['Exteriors','Siding, decks and fences.'],['Drywall repair','Patched, sanded and matched.']],
  ping:['New estimate request','Two bedrooms and a hallway, Troy'],
  v:{bg:'#FFFFFF',fg:'#2B3036',brand:'#23292F',act:'#E9971F',on:'#1D1400',r:'0',logo:`700 16px ${A}`,head:`600 26px/1.1 ${A}`,mp:'50% 60%',tx:'53cqw',shade:'linear-gradient(270deg,#1B2025E8 5%,#1B2025A6 44%,#1B202500 72%)'}},
 barber:{name:'Corner Chair',url:'yourbarbershop.com',alt:'A smiling barber cutting a customer’s hair',pos:'20% 50%',
  h:'In shaggy. Out sharp.',p:'Cuts, fades and hot-towel shaves. Walk-ins welcome.',btn:'Book a chair',
  s:[['Haircut','Scissors or clippers.'],['Fade','Low, mid or high.'],['Beard and shave','Hot towel included.']],
  ping:['New booking','Skin fade, Saturday at 10:30'],
  v:{bg:'#15181B',fg:'#ECE6DA',brand:'#F4EEE2',act:'#C8402F',on:'#FFFFFF',r:'999px',logo:`800 18px ${A}`,head:`900 28px/1 ${A}`,mp:'20% 20%',tx:'53cqw',shade:'linear-gradient(270deg,#0D0F11F2 8%,#0D0F11B8 42%,#0D0F1100 70%)'}},
 flower:{name:'Posy & Stem',url:'yourflowershop.com',alt:'A florist on the phone taking down an order',pos:'62% 50%',
  h:'Fresh flowers, made this morning.',p:'Bouquets, weddings and local delivery.',btn:'Order flowers',
  s:[['Bouquets','Made to order each day.'],['Weddings','From one table to fifty.'],['Delivery','Around town, Monday to Saturday.']],
  ping:['New order','Birthday bouquet, delivery Friday'],
  v:{bg:'#FFF8F5',fg:'#463438',brand:'#33513F',act:'#B8375A',on:'#FFFFFF',r:'999px',logo:`700 18px ${G}`,head:`400 28px/1.12 ${G}`,ls:'-.01em',mp:'55% 15%',shade:'linear-gradient(90deg,#26382EEB 5%,#26382EA6 40%,#26382E00 66%)'}}
};
let timer;
const vars=v=>Object.entries(v).map(([k,x])=>`--${k}:${x}`).join(';').replace(/"/g,"'");
function show(k,first){
  const t=T[k],ph=$('photo'),phone=$('phone');
  document.querySelectorAll('.tabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===k));
  if(!first){ph.src=`assets/${k}.webp`;ph.alt=t.alt}
  ph.style.setProperty('--pos',t.pos);
  phone.innerHTML=`<div class="m" style="${vars(t.v)}"><header>${t.name}<i></i></header><img src="assets/${k}-sm.webp" alt=""><div><h3>${t.h}</h3><p>${t.p}</p><ul>${t.s.map(s=>`<li>${s[0]}</li>`).join('')}</ul></div><button type="button">${t.btn}</button></div>`;
  phone.classList.remove('swap');if(!first){void phone.offsetWidth;phone.classList.add('swap')}
  $('ping').classList.remove('on');clearTimeout(timer);
  $('url').textContent=t.url;
  $('site').innerHTML=`<div class="w" style="${vars(t.v)}"><nav><b>${t.name}</b><span><u>Services</u><u>About</u><u>Reviews</u><em>(248) 555-0142</em></span></nav><div class="h"><img src="assets/${k}.webp" alt=""><div class="t"><h3>${t.h}</h3><p>${t.p}</p><em>${t.btn}</em></div></div><ul>${t.s.map(s=>`<li><b>${s[0]}</b>${s[1]}</li>`).join('')}</ul></div>`;
  phone.querySelector('button').onclick=()=>{
    $('ping').innerHTML=`<b>${t.ping[0]}</b><span>${t.ping[1]}. You’d get this right away.</span>`;
    $('ping').classList.add('on');clearTimeout(timer);timer=setTimeout(()=>$('ping').classList.remove('on'),5000);
  };
}
document.querySelectorAll('.tabs button').forEach(b=>b.addEventListener('click',()=>show(b.dataset.t)));
show('lawn',true);
addEventListener('load',()=>setTimeout(()=>['paint','barber','flower'].forEach(k=>{new Image().src=`assets/${k}.webp`;new Image().src=`assets/${k}-sm.webp`}),1200));

$('yr').textContent=new Date().getFullYear();
$('f').addEventListener('submit',e=>{
  e.preventDefault();
  const v=id=>$(id).value.trim(),msg=$('formMsg');
  const miss=['n','b','e'].find(id=>!v(id)||!$(id).checkValidity());
  if(miss){msg.textContent=miss==='e'&&v('e')?'That email address doesn’t look right. Check it and try again.':'Add your name, business name and email so we can send your design.';$(miss).focus();return}
  const body=`Name: ${v('n')}\nBusiness: ${v('b')}\nEmail: ${v('e')}\nWebsite: ${v('w')||'None'}\nType: ${v('k')}\n\n${v('m')}`;
  location.href='mailto:buildwithslateco@gmail.com?subject='+encodeURIComponent('Free design request: '+v('b'))+'&body='+encodeURIComponent(body);
  msg.textContent='Your email app should open with your request filled in. Press send there to finish. If it doesn’t open, email buildwithslateco@gmail.com.';
});
