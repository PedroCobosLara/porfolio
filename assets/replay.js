(()=>{
const root=document.documentElement,mq=matchMedia('(prefers-reduced-motion: reduce)');
const off=()=>mq.matches||root.classList.contains('motion-off');
const hero=document.querySelector('.hero');
if(hero&&'IntersectionObserver' in window)new IntersectionObserver(([e])=>hero.classList.toggle('replay-away',!e.isIntersecting),{threshold:0}).observe(hero);
const curtain=document.createElement('div');curtain.className='page-curtain';curtain.setAttribute('aria-hidden','true');const title=document.createElement('span');curtain.append(title);document.body.append(curtain);
const key='portfolio-page-transition';let busy=false;
try{const target=sessionStorage.getItem(key);sessionStorage.removeItem(key);if(target===location.pathname&&!off()){title.textContent=location.pathname.endsWith('proyectos.html')?'Proyectos':'Portfolio';curtain.classList.add('arriving');setTimeout(()=>curtain.classList.remove('arriving'),900)}}catch{}
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||a.target||a.hasAttribute('download')||off())return;const url=new URL(a.href,location.href);if(url.origin!==location.origin||url.pathname===location.pathname||!/(?:index|proyectos)\.html$/.test(url.pathname))return;e.preventDefault();if(busy)return;busy=true;title.textContent=url.pathname.endsWith('proyectos.html')?'Proyectos':'Portfolio';curtain.classList.remove('arriving');curtain.classList.add('leaving');try{sessionStorage.setItem(key,url.pathname)}catch{}setTimeout(()=>location.assign(url.href),660)});
addEventListener('pageshow',e=>{if(e.persisted){busy=false;curtain.classList.remove('leaving','arriving')}});
})();
