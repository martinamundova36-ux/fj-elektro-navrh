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
    'main h1, main .sectionhead, main .section > h2, main article, main .servicecard, main .subphoto, main .photogrid > *, main .contactgrid > div, main .inquiry > *, main .about > div, main form'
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
    const grid = element.parentElement.closest('.servicegrid, .projects, .photogrid');
    if (grid) element.style.setProperty('--motion-delay', `${Array.from(grid.children).indexOf(element) % 4 * 65}ms`);
    element.classList.add('motion-pending');
    observer.observe(element);
  }

  motionPreference.addEventListener('change', event => {
    if (!event.matches) return;
    observer.disconnect();
    for (const element of effects) element.classList.remove('motion-pending', 'motion-enter');
  });
}

const header = document.querySelector('header');
const updateHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

menu.addEventListener('click', event => {
  if (!event.target.closest('a')) return;
  menu.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
});

const galleryPhotos = Array.from(document.querySelectorAll(
  'main .project img, main .photogrid img, main .subphoto img, main .gallery-slide img'
));
if (galleryPhotos.length && 'showModal' in HTMLDialogElement.prototype) {
  const viewer = document.createElement('dialog');
  viewer.className = 'photo-viewer';
  viewer.setAttribute('aria-label', 'Galéria fotografií');
  viewer.innerHTML = `
    <div class="viewer-body">
      <button type="button" class="viewer-close" aria-label="Zavrieť galériu" autofocus>×</button>
      <img alt="">
      <div class="viewer-controls">
        <button type="button" data-prev aria-label="Predchádzajúca fotografia">‹</button>
        <span aria-live="polite"></span>
        <button type="button" data-next aria-label="Nasledujúca fotografia">›</button>
      </div>
    </div>`;
  document.body.append(viewer);

  const fullPhoto = viewer.querySelector('img');
  const counter = viewer.querySelector('.viewer-controls span');
  const previous = viewer.querySelector('[data-prev]');
  const next = viewer.querySelector('[data-next]');
  previous.hidden = next.hidden = galleryPhotos.length < 2;
  let activePhoto = 0;

  function displayPhoto(index) {
    activePhoto = (index + galleryPhotos.length) % galleryPhotos.length;
    const source = galleryPhotos[activePhoto];
    fullPhoto.src = source.currentSrc || source.src;
    fullPhoto.alt = source.alt;
    counter.textContent = `${activePhoto + 1} / ${galleryPhotos.length}`;
  }

  galleryPhotos.forEach((photo, index) => {
    if (photo.closest('a, button')) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'photo-trigger';
    button.setAttribute('aria-label', photo.alt ? `Zväčšiť fotografiu. ${photo.alt}` : 'Zväčšiť fotografiu');
    photo.before(button);
    button.append(photo);
    button.addEventListener('click', () => {
      displayPhoto(index);
      viewer.showModal();
    });
  });
  previous.addEventListener('click', () => displayPhoto(activePhoto - 1));
  next.addEventListener('click', () => displayPhoto(activePhoto + 1));
  viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') displayPhoto(activePhoto - 1);
    if (event.key === 'ArrowRight') displayPhoto(activePhoto + 1);
  });
}
