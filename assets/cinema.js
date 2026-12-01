(()=>{
const root=document.documentElement;
const select=document.querySelector('#repo-sort');
if(select){
 const label=select.parentElement; const wrapper=document.createElement('div'); wrapper.className='cinema-select';
 const trigger=document.createElement('button'); trigger.type='button';trigger.className='sort-trigger';trigger.setAttribute('aria-expanded','false');trigger.setAttribute('aria-controls','sort-menu');trigger.setAttribute('aria-label','Ordenar por');
 const menu=document.createElement('div');menu.id='sort-menu';menu.className='sort-menu';menu.hidden=true;
 const icons=['↓','↑','↻','Aa'];const buttons=[];
 function sync(){trigger.textContent=select.selectedOptions[0].textContent;const arrow=document.createElement('span');arrow.className='sort-chevron';arrow.textContent='⌄';trigger.append(arrow);buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(select.selectedIndex===i)));}
 function close(focus=false){menu.hidden=true;trigger.setAttribute('aria-expanded','false');if(focus)trigger.focus();}
 function open(){menu.hidden=false;trigger.setAttribute('aria-expanded','true');buttons[select.selectedIndex].focus();}
 Array.from(select.options).forEach((opt,i)=>{const b=document.createElement('button');b.type='button';b.className='sort-option';const icon=document.createElement('span');icon.className='sort-icon';icon.textContent=icons[i];icon.setAttribute('aria-hidden','true');const title=document.createElement('span');title.textContent=opt.textContent;const check=document.createElement('span');check.className='sort-check';check.textContent='✓';check.setAttribute('aria-hidden','true');b.append(icon,title,check);b.addEventListener('click',()=>{select.value=opt.value;select.dispatchEvent(new Event('change',{bubbles:true}));sync();close(true)});buttons.push(b);menu.append(b)});
 // Replace wrapping label with a group so buttons are not nested inside a label.
 const group=document.createElement('div');group.className='sort-group';const caption=document.createElement('span');caption.textContent='Ordenar por';group.append(caption,wrapper);label.replaceWith(group);wrapper.append(select,trigger,menu);select.hidden=true;select.tabIndex=-1;sync();
 trigger.addEventListener('click',()=>menu.hidden?open():close());trigger.addEventListener('keydown',e=>{if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();open()}});
 menu.addEventListener('keydown',e=>{let i=buttons.indexOf(document.activeElement);if(e.key==='Escape'){e.preventDefault();close(true)}else if(['ArrowDown','ArrowUp','Home','End'].includes(e.key)){e.preventDefault();buttons[e.key==='Home'?0:e.key==='End'?buttons.length-1:(i+(e.key==='ArrowDown'?1:-1)+buttons.length)%buttons.length].focus()}});
 document.addEventListener('pointerdown',e=>{if(!wrapper.contains(e.target))close()});wrapper.addEventListener('focusout',e=>{if(!wrapper.contains(e.relatedTarget))close()});select.addEventListener('change',sync);
}
const theme=document.querySelector('#theme');const sky=document.createElement('div');sky.className='theme-sky';sky.setAttribute('aria-hidden','true');sky.innerHTML='<i></i><b></b>';document.body.append(sky);let timer;
// Capture before app.js changes the theme, so transitions are enabled in time.
theme?.addEventListener('click',()=>{clearTimeout(timer);if(root.classList.contains('motion-off')||matchMedia('(prefers-reduced-motion: reduce)').matches)return;root.classList.add('theme-changing');sky.classList.remove('dawn','dusk');void sky.offsetWidth;sky.classList.add(root.dataset.theme==='light'?'dusk':'dawn');timer=setTimeout(()=>{root.classList.remove('theme-changing');sky.classList.remove('dawn','dusk')},3200)},true);
})();
