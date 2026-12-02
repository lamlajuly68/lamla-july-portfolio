document.getElementById('f').addEventListener('submit',function(ev){
ev.preventDefault();var d=new FormData(ev.target);
var s=encodeURIComponent('Portfolio message from '+d.get('n'));
var b=encodeURIComponent(d.get('m')+'\n\nFrom: '+d.get('n')+' ('+d.get('e')+')');
location.href='mailto:lamlajuly68@gmail.com?subject='+s+'&body='+b;
});
(function(){
var box=document.querySelector('.stats');if(!box)return;
var els=[].slice.call(box.querySelectorAll('[data-count]'));
function label(el,v){el.textContent=v+(el.dataset.suffix||'')}
function run(el){var to=+el.dataset.count,id=el._id=(el._id||0)+1,t0=null,d=1500;
function f(t){if(el._id!==id)return;if(t0===null)t0=t;var p=Math.min((t-t0)/d,1);label(el,Math.round(to*(1-(1-p)*(1-p))));if(p<1)requestAnimationFrame(f)}
label(el,0);requestAnimationFrame(f)}
function reset(){els.forEach(function(el){el._id=(el._id||0)+1;label(el,0)})}
function play(){els.forEach(run)}
reset();
if('IntersectionObserver' in window){
new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){play()}else{reset()}})},{threshold:.35}).observe(box);
}else{
var shown=false;function chk(){var r=box.getBoundingClientRect();if(r.top<innerHeight*.9&&r.bottom>0){if(!shown){shown=true;play()}}else if(shown){shown=false;reset()}}
addEventListener('scroll',chk,{passive:true});chk();
}
})();
(function(){var t=document.getElementById('tg');
function setTheme(m,save){document.documentElement.setAttribute('data-theme',m);if(t){t.dataset.mode=m;t.setAttribute('aria-checked',m==='light'?'true':'false')}if(save){try{localStorage.setItem('theme',m)}catch(e){}}}
setTheme(document.documentElement.getAttribute('data-theme')==='light'?'light':'dark',false);
if(t)t.addEventListener('click',function(){setTheme(t.dataset.mode==='dark'?'light':'dark',true)});
var ids=['about','highlights','skills','projects','certificates','contact'],ls=document.querySelectorAll('nav a.l');
function spy(){var cur='';ids.forEach(function(i){var e=document.getElementById(i);if(e&&e.getBoundingClientRect().top<=120)cur=i});
ls.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+cur)})}
addEventListener('scroll',spy,{passive:true});spy();})();
(function(){var lb=document.getElementById('lb'),li=lb.querySelector('img');
function close(){lb.classList.remove('open');li.removeAttribute('src')}
document.querySelectorAll('.cert img.ct,.proj .thumb img,.gal figure img').forEach(function(im){
var w=document.createElement('div');w.className='vw';w.tabIndex=0;w.setAttribute('role','button');w.setAttribute('aria-label','View image: '+im.alt);
im.parentNode.insertBefore(w,im);w.appendChild(im);
var b=document.createElement('span');b.className='vb';b.textContent='Click to view';w.appendChild(b);
function open(){li.src=im.dataset.full||im.src;li.alt=im.alt;lb.classList.add('open')}
w.addEventListener('click',open);
w.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}});});
lb.addEventListener('click',close);
document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});})();
(function(){if(!('IntersectionObserver' in window))return;
var groups=['.hero>div:first-child','.hero .frame','section h2','section .lead','.two>div:first-child','.stack .card','.java','.tile','.skills .card','.gal figure','.projects .card','.certs .cert','.contact form','.contact .two>.card','footer'];
var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.intersectionRatio>=.12){en.target.classList.add('in')}else if(en.intersectionRatio===0){en.target.classList.remove('in')}})},{threshold:[0,.12],rootMargin:'0px 0px -6% 0px'});
groups.forEach(function(g){document.querySelectorAll(g).forEach(function(el,i){if(el.classList.contains('rv'))return;el.classList.add('rv');el.style.setProperty('--d',(i%4)*110+'ms');io.observe(el)})});})();
(function(){
function shut(){document.querySelectorAll('.tipw.open').forEach(function(w){w.classList.remove('open');w.querySelector('.tipb').setAttribute('aria-expanded','false')})}
document.querySelectorAll('.tipb').forEach(function(b){b.addEventListener('click',function(e){e.stopPropagation();var w=b.parentNode,o=!w.classList.contains('open');shut();if(o){w.classList.add('open');b.setAttribute('aria-expanded','true')}})});
document.addEventListener('click',shut);document.addEventListener('keydown',function(e){if(e.key==='Escape')shut()});})();
(function(){var a=document.getElementById('cv');if(!a)return;var sp=a.querySelector('span'),t;
a.addEventListener('click',function(e){if(a.getAttribute('href')!=='#')return;e.preventDefault();sp.textContent='CV coming soon';clearTimeout(t);t=setTimeout(function(){sp.textContent='Download CV'},2200)})})();
(function(){var box=document.querySelector('.tiles');if(!box)return;var els=[].slice.call(box.querySelectorAll('[data-count]'));
function lab(el,v){el.textContent=v+(el.dataset.suffix||'')}
function run(el){var to=+el.dataset.count,id=el._id=(el._id||0)+1,t0=null,d=1400;function f(t){if(el._id!==id)return;if(t0===null)t0=t;var p=Math.min((t-t0)/d,1);lab(el,Math.round(to*(1-(1-p)*(1-p))));if(p<1)requestAnimationFrame(f)}lab(el,0);requestAnimationFrame(f)}
function rs(){els.forEach(function(el){el._id=(el._id||0)+1;lab(el,0)})}
rs();
if('IntersectionObserver' in window){new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){els.forEach(run)}else{rs()}})},{threshold:.35}).observe(box)}else{els.forEach(function(el){lab(el,+el.dataset.count)})}})();
