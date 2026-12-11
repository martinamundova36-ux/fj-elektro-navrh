'use strict';
const menu=document.querySelector('#menu'), menuButton=document.querySelector('.menubtn');
menuButton.addEventListener('click',()=>{const open=menu.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){menu.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.focus();}});
const status=document.querySelector('.sharestatus');
function shareURL(){return location.protocol==='https:'?new URL('index.html',location.href).href:null;}
async function copy(){const url=shareURL();if(!url){status.textContent='Návrh je lokálny. Zdieľanie bude dostupné po schválení HTTPS adresy.';return;}try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(url);status.textContent='Odkaz skopírovaný.';}else{window.prompt('Skopírujte odkaz na web:',url);status.textContent='Odkaz pripravený na skopírovanie.';}}catch{window.prompt('Skopírujte odkaz na web:',url);}}
document.querySelector('[data-share]').addEventListener('click',async()=>{const url=shareURL();if(!url){await copy();return;}if(navigator.share){try{await navigator.share({title:'F&J elektro',text:'Elektroinštalácie a fotovoltika pre domy aj firmy',url});}catch(e){if(e.name!=='AbortError')await copy();}}else await copy();});
document.querySelector('[data-copy]').addEventListener('click',copy);
const select=document.querySelector('#service');if(select){const service=new URLSearchParams(location.search).get('sluzba');if([...select.options].some(o=>o.value===service))select.value=service;}
const demo=document.querySelector('#demo-send');if(demo)demo.addEventListener('click',()=>{document.querySelector('#demo-status').textContent='Ukážka dopytu: nič sa neodoslalo ani neuložilo.';});

const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

if (!motionPreference.matches && 'IntersectionObserver' in window) {
  const effects = document.querySelectorAll(
    'main h1, main .sectionhead, main .section > h2, main article, main .servicecard, main .subphoto, main .photogrid figure, main .inquiry > *, main .about > div, main form'
  );
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.replace('motion-pending', 'motion-enter');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.06 });

  for (const element of effects) {
    if (element.closest('.herocopy') || element.closest('.hero-gallery')) continue;
    if (element.parentElement.closest('article, .sectionhead, .about > div')) continue;
    element.classList.add('motion-pending');
    observer.observe(element);
  }

  motionPreference.addEventListener('change', event => {
    if (!event.matches) return;
    observer.disconnect();
    for (const element of effects) element.classList.remove('motion-pending', 'motion-enter');
  });
}
