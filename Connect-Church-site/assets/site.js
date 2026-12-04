{
// ---------- Content data (in WordPress these become Elementor widgets / post types) ----------
const CREED = [
 {k:'c', cls:'k-c', name:'Celebrate', short:'A worshipping church that connects heaven to earth.',
  long:'A worshipping, Spirit-filled community where we grow together and live for the glory of God. Celebrate is our Sunday gatherings, worship and life together as a church family.',
  items:['Sunday celebration services','Contemporary, passionate, Spirit-filled worship','Biblical preaching and teaching','Prayer and ministry','Fellowship and relationships','Welcoming new people into the church family'],
  links:[['Plan your visit','#visit'],['Watch online','#watch'],["What's on",'#whats-on']]},
 {k:'r', cls:'k-r', name:'Reach', short:'A missional church that connects with the lost, the hurting and the searching.',
  long:'Connect with people and share the good news of Jesus. Our main emphasis is relational evangelism: sharing our faith naturally with the people around us.',
  items:['Relational evangelism','Alpha, for anyone exploring faith','Outreach and evangelistic events','Seasonal events and community engagement','Personal invitations to church and groups'],
  links:[['Alpha','#alpha-course'],['Relational evangelism','#alpha'],['Outreach events','#whats-on']]},
 {k:'e1', cls:'k-e1', name:'Establish', short:'A family church where people find belonging, healing and discipleship.',
  long:'Help people become rooted in their faith, healed and connected in community, mainly through our Connect Groups.',
  items:['Connect Groups (ongoing)','Connect Course Groups (short-term)','Water baptism','Prayer Ministry Appointments (PMAs)','Healing, freedom and pastoral support'],
  links:[['Connect Groups','#groups'],['Connect Course Groups','#ccg'],['Water baptism','#baptism'],['Prayer Ministry Appointments','#pma']]},
 {k:'e2', cls:'k-e2', name:'Equip', short:'A discipling church that grows people into Christlike maturity.',
  long:"Build people in God's Word, empower them in the Spirit and develop them for service.",
  items:['The Connect Academy: CBS and SBS','Sunday teaching series','Connect Group teaching','Youth: Limitless and Ascend','Baptism in the Holy Spirit'],
  links:[['Connect Bible School (CBS)','#cbs'],['School of Biblical Studies (SBS)','#sbs'],['How we equip','#academy'],['Youth','#youth']]},
 {k:'d', cls:'k-d', name:'Deploy', short:'A sending church that releases people into ministry, mission and impact.',
  long:'Help people discover their calling, find their place on a team and serve with purpose.',
  items:['Discover your SHAPE','Get On Team: join a serving team','Worship, hospitality, welcome, youth, prayer, media and more'],
  links:[['Discover your SHAPE','#serve'],['Teams you could join','#teams']]}
];
const WEEK = [
 ['Tuesday','Prayer Day','Morning prayer on Zoom and evening prayer in person.','#prayer'],
 ['Wednesday','Connect Bible School','Evening Bible teaching on Zoom, in term time.','#cbs'],
 ['Thursday','Connect Groups','Small groups for fellowship, prayer and discipleship.','#groups'],
 ['Friday','Youth','Youth activities and fellowship.','#youth'],
 ['Sunday','Church Celebration','Refreshments from 10.30am, service at 11am.','#visit']
];
const VALUES = [['Faith',"Heaven's currency. We believe the impossible is normal in God's kingdom."],['Increase','We pursue growth and fruitfulness, spiritually and in number.'],['Generosity','God blesses us so we can bless others.'],['Honour','We see people the way God sees them.'],['Tender-hearted','Strength with compassion; quick to love and to forgive.'],['Excellence','Only our best is worthy of Him.'],['Revival','Awakened, alive and fully engaged with God.'],['Supernatural','Naturally supernatural is our normal.']];
const LEADERS = [['Ian Winter','Senior Pastor','ian'],['Sarah Winter','Pastor','sarah'],['David Ologbonori','Pastor','david'],['Elizabeth Ologbonori','Pastor','elizabeth'],['Doreen Maffa','Morecambe Campus Pastor',''],['Joshua McNamara','Youth Leader',''],['Trustees','Names to be confirmed','']];
const SHAPE = [['S','Spiritual gifts'],['H','Heart'],['A','Attitude'],['P','Personality'],['E','Experience']];
const TEAMS = ['Worship and music','Hospitality and refreshments','Welcome and stewarding','Sunday setup and practical support','Prayer ministry','Children and youth ministry','Connect Group leadership','Media and technical support','Outreach and other ministry'];
// Example listings: replace from the WordPress Events post type
const EVENTS = [
 {t:'THE CONNECT Conf',d:'Saturday 13 March 2027',x:'Our annual conference. More details coming soon.',c:'var(--red)'},
 {t:'Alpha',d:'Next course: dates to be announced',x:'Explore life, faith and meaning over a series of relaxed sessions.',c:'var(--r)',a:['Register interest','#contact','Alpha']},
 {t:'Limitless',d:'Annual festival and day events',x:'Youth festival and day events through the year.',c:'var(--d)',a:['Limitless website','https://www.limitlessfestival.co.uk/']}
];

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// ---------- Render ----------
$('#homeCreed').innerHTML = CREED.map(c=>`<a class="cs-row" href="#creed" data-pick="${c.k}"><span class="cs-l" aria-hidden="true">${c.name[0]}</span><span class="cs-n"><strong>${c.name}</strong><small>${esc(c.short)}</small></span><span class="cs-go" aria-hidden="true">→</span></a>`).join('');
const weekHTML = WEEK.map(w=>`<li><span class="day">${w[0]}</span><div><h4>${esc(w[1])}</h4><p>${esc(w[2])}</p></div><a class="more" href="${w[3]}">Details</a></li>`).join('');
$('#homeWeek').innerHTML = weekHTML; $('#fullWeek').innerHTML = weekHTML;
$('#values').innerHTML = VALUES.map(v=>`<div class="rule"><h4>${v[0]}</h4><p>${esc(v[1])}</p></div>`).join('');
$('#leaderGrid').innerHTML = LEADERS.map(l=>`<div>${l[2]?`<img src="assets/img/${l[2]}.jpg" alt="${esc(l[0])}" style="width:100%;aspect-ratio:12/13;object-fit:cover;border-radius:6px">`:`<div style="aspect-ratio:12/13;border-radius:6px;border:2px dashed #e7a0a6;background:#fff6f6;display:grid;place-items:center;font:900 40px Montserrat;color:#e7a0a6">${l[0]==='Trustees'?'T':l[0].split(' ').map(n=>n[0]).join('')}</div>`}<h4 style="margin:12px 0 2px">${esc(l[0])}</h4><p style="color:var(--mute);margin:0">${esc(l[1])}</p>${l[2]?'':'<span class="chip" style="margin-top:6px">Photo to come</span>'}</div>`).join('');
$('#shape').innerHTML = SHAPE.map(s=>`<div style="display:flex;align-items:center;gap:16px;padding:12px 16px;background:var(--soft);border-radius:8px"><b style="font:900 32px Montserrat;color:var(--d);width:30px">${s[0]}</b><span style="font:700 18px Montserrat">${s[1]}</span></div>`).join('');
$('#teams').innerHTML = TEAMS.map(t=>`<div class="rule" style="border-color:var(--d)"><h4 style="margin:0">${t}</h4></div>`).join('');
$('#events').innerHTML = EVENTS.map(e=>`<article class="card" style="padding:0;overflow:hidden"><div style="background:${e.c};color:#fff;padding:28px 24px;min-height:150px;display:flex;flex-direction:column;justify-content:flex-end"><span style="font:700 14px Nunito;opacity:.9">Flyer image</span><h3 style="color:#fff;margin:4px 0 0">${esc(e.t)}</h3></div><div style="padding:20px 24px;display:flex;flex-direction:column;flex:1"><p style="font-weight:800;margin-bottom:6px">${esc(e.d)}</p><p style="color:var(--mute)">${esc(e.x)}</p>${e.a?`<div class="btns" style="margin-top:auto"><a class="btn line" href="${e.a[1]}"${e.a[2]?` data-enquiry="${e.a[2]}"`:''}>${esc(e.a[0])}</a></div>`:''}</div></article>`).join('') + '<p style="grid-column:1/-1;margin:0;font-size:14px;color:var(--mute)">Example listings, to be replaced with the church\'s real events.</p>';

// ---------- Interactive CREED (vertical stack + detail card) ----------
let pick = 'c';
const creedPanel = $('#creedPanel');
function showCreed(k, focus){
 pick = k; const i = CREED.findIndex(x=>x.k===k), c = CREED[i];
 $('#creedStack').innerHTML = CREED.map(x=>`<button class="cs-row" role="tab" id="tab-${x.k}" aria-selected="${x.k===k}" tabindex="${x.k===k?0:-1}" data-tab="${x.k}"><span class="cs-l" aria-hidden="true">${x.name[0]}</span><span class="cs-n"><strong>${x.name}</strong><small>${esc(x.short)}</small></span></button>`).join('');
 const p = creedPanel; p.setAttribute('aria-labelledby','tab-'+k);
 p.innerHTML = `<span class="big" aria-hidden="true">${c.name[0]}</span><span class="cs-step">Step ${i+1} of 5</span><h3>${c.name}</h3><p>${esc(c.long)}</p><ul class="tick">${c.items.map(t=>`<li>${esc(t)}</li>`).join('')}</ul><div class="links">${c.links.map(l=>`<a href="${l[1]}">${esc(l[0])}</a>`).join('')}</div>`;
 // on narrow screens, show the detail right under the chosen letter
 if (matchMedia('(max-width:860px)').matches) $('#tab-'+k).after(p); else $('.cs-grid').appendChild(p);
 if (focus) $('#tab-'+k).focus();
}
showCreed('c');
$('#creedStack').addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(b&&b.dataset.tab!==pick)showCreed(b.dataset.tab,true)});
$('#creedStack').addEventListener('keydown',e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:4,ArrowLeft:4}[e.key];if(!d)return;e.preventDefault();showCreed(CREED[(CREED.findIndex(x=>x.k===pick)+d)%5].k,true)});
matchMedia('(max-width:860px)').addEventListener('change',()=>showCreed(pick));

// ---------- Routing (one page per hash; deep links scroll to a section) ----------
const titles = {c:'Celebrate',r:'Reach',e1:'Establish',e2:'Equip',d:'Deploy'};
const fitHref = {c:'#visit',r:'#alpha',e1:'#groups',e2:'#academy',d:'#serve'};
function route(){
 const id = decodeURIComponent(location.hash.slice(1)) || 'home';
 let el = document.getElementById(id); if(!el || !el.closest('main')) el = document.getElementById('home');
 const page = el.classList.contains('page') ? el : el.closest('.page');
 $$('.page').forEach(p=>p.classList.toggle('on',p===page));
 $$('.menu a').forEach(a=>a.toggleAttribute('aria-current',a.getAttribute('href')==='#'+page.id));
 document.title = (page.dataset.title==='Home'?'':page.dataset.title+' · ')+'Connect Church Preston';
 const k = page.dataset.creed;
 $('#fit').hidden = !k;
 if(k) $('#fitNav').innerHTML = CREED.map(c=>`<a class="${c.cls}${c.k===k?' on':''}" href="${fitHref[c.k]}"><b>${c.name[0]}</b>${c.name}</a>`).join('') + '<a href="#creed" style="--k:var(--ink)">The full journey</a>';
 $('#menu').classList.remove('show'); $('#burger').setAttribute('aria-expanded','false');
 if(el===page) window.scrollTo(0,0); else requestAnimationFrame(()=>el.scrollIntoView());
}
window.addEventListener('hashchange',route);

// ---------- Clicks: CREED pick, enquiry preset, placeholders ----------
document.addEventListener('click',e=>{
 const a = e.target.closest('a,button'); if(!a) return;
 if(a.dataset.pick) showCreed(a.dataset.pick);
 if(a.dataset.enquiry){ const s=$('#en0'); [...s.options].forEach(o=>{if(o.text===a.dataset.enquiry)s.value=o.text}); if($('#contact').classList.contains('on')){e.preventDefault();$('#enquiryForm').scrollIntoView()} else {e.preventDefault();location.hash='enquiryForm'} }
 if(a.dataset.todo){ e.preventDefault(); toast('To come from the church: '+a.dataset.todo+'.'); }
 if(a.id==='playWelcome'){ $('#welcomeNote').hidden=false; }
 if(a.id==='burger'){ const m=$('#menu').classList.toggle('show'); a.setAttribute('aria-expanded',m); }
 if(a.matches('.menu button')){ const li=a.parentElement; const was=li.classList.contains('open'); $$('.menu li.open').forEach(x=>x.classList.remove('open')); if(!was) li.classList.add('open'); }
});
let tt; function toast(m){const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(tt);tt=setTimeout(()=>t.style.display='none',3200)}

// ---------- Forms (preview only: nothing is sent) ----------
$$('.js-form').forEach(f=>f.addEventListener('submit',e=>{
 e.preventDefault();
 const bad=[...f.querySelectorAll('[required]')].find(i=>!i.value.trim()||(i.type==='email'&&!/^\S+@\S+\.\S+$/.test(i.value)));
 if(bad){bad.focus();toast('Please fill in '+f.querySelector(`label[for="${bad.id}"]`).textContent.toLowerCase()+'.');return}
 f.querySelector('.sent').classList.add('show');
}));

route();
}
